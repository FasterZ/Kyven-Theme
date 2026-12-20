<?php

declare(strict_types=1);

namespace Tests\Unit\Services\Kyven\Licensing;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\Request as ClientRequest;
use Illuminate\Support\Facades\Http;
use Pterodactyl\Services\Kyven\Licensing\LicenseClient;
use Pterodactyl\Services\Kyven\Licensing\LicenseDenied;
use Pterodactyl\Services\Kyven\Licensing\LicenseProtocolException;
use Pterodactyl\Services\Kyven\Licensing\LicenseTransportException;
use Tests\TestCase;

final class LicenseClientTest extends TestCase
{
    private const KEY = 'KYVENTHEME-ABCD-EFGH-JKLM';
    private const INSTALLATION_ID = '11111111-1111-4111-8111-111111111111';
    private const OTHER_INSTALLATION_ID = '22222222-2222-4222-8222-222222222222';

    private string $secretKey;
    private string $publicKey;
    private string $cachePath;

    protected function setUp(): void
    {
        parent::setUp();
        $pair = sodium_crypto_sign_keypair();
        $this->secretKey = sodium_crypto_sign_secretkey($pair);
        $this->publicKey = sodium_crypto_sign_publickey($pair);
        $this->cachePath = storage_path('framework/testing/kyven-license-' . bin2hex(random_bytes(8)) . '/lease.json');
    }

    protected function tearDown(): void
    {
        if (is_file($this->cachePath)) {
            @unlink($this->cachePath);
        }
        $directory = dirname($this->cachePath);
        if (is_dir($directory)) {
            @rmdir($directory);
        }

        parent::tearDown();
    }

    public function test_activation_sends_the_documented_fields_and_stores_only_a_signed_lease(): void
    {
        $payload = $this->validPayload();
        Http::fake(fn () => Http::response($this->signedEnvelope($payload), 200));

        $result = $this->client()->activate();

        self::assertTrue($result['ok']);
        self::assertSame('active', $result['status']);
        self::assertFileExists($this->cachePath);
        self::assertStringNotContainsString(self::KEY, (string) file_get_contents($this->cachePath));
        Http::assertSent(function (ClientRequest $request): bool {
            $data = $request->data();

            return $request->method() === 'POST'
                && $request->url() === 'https://licenses.example.test/api/licenses/activate'
                && ($data['product_identifier'] ?? null) === 'kyven_theme'
                && ($data['license_key'] ?? null) === self::KEY
                && ($data['domain'] ?? null) === 'panel.example.test'
                && ($data['installation_id'] ?? null) === self::INSTALLATION_ID
                && ($data['panel_version'] ?? null) === '1.15.3'
                && ($data['product_version'] ?? null) === '1.5.2';
        });
    }

    public function test_a_signed_denial_never_falls_back_to_a_previous_cached_lease(): void
    {
        $this->writeCachedLease($this->validPayload());
        Http::fake(fn () => Http::response($this->signedEnvelope([
            'ok' => false,
            'reason' => 'suspended',
        ]), 403));

        try {
            $this->client()->verify();
            self::fail('A signed denial must not be replaced by the cached lease.');
        } catch (LicenseDenied $exception) {
            self::assertSame('suspended', $exception->reason);
        }
    }

    public function test_an_invalid_signature_never_falls_back_to_a_previous_cached_lease(): void
    {
        $this->writeCachedLease($this->validPayload());
        $envelope = $this->signedEnvelope($this->validPayload());
        $envelope['signature'] = 'not-a-valid-ed25519-signature';
        Http::fake(fn () => Http::response($envelope, 200));

        try {
            $this->client()->verify();
            self::fail('An invalid signature must fail closed instead of using cache.');
        } catch (LicenseProtocolException $exception) {
            self::assertSame('invalid_signature', $exception->reason);
        }
    }

    public function test_transport_failure_uses_the_last_signed_lease_without_extending_grace(): void
    {
        $payload = $this->validPayload([
            'issued_at' => $this->time(-7200),
            'lease_expires_at' => $this->time(-3600),
            'offline_grace_expires_at' => $this->time(1800),
        ]);
        $this->writeCachedLease($payload);
        Http::fake(function (): never {
            throw new ConnectionException('Mocked transport outage.');
        });

        $result = $this->client()->verify();
        $cachedEnvelope = json_decode((string) file_get_contents($this->cachePath), true);

        self::assertTrue($result['offline_mode']);
        self::assertSame($payload['offline_grace_expires_at'], $result['offline_grace_expires_at']);
        self::assertSame($payload['offline_grace_expires_at'], $cachedEnvelope['payload']['offline_grace_expires_at']);
    }

    public function test_transport_failure_is_denied_after_the_signed_grace_deadline(): void
    {
        $this->writeCachedLease($this->validPayload([
            'issued_at' => $this->time(-7200),
            'lease_expires_at' => $this->time(-3600),
            'offline_grace_expires_at' => $this->time(-60),
        ]));
        Http::fake(function (): never {
            throw new ConnectionException('Mocked transport outage.');
        });

        try {
            $this->client()->verify();
            self::fail('An expired signed grace deadline must not authorize access.');
        } catch (LicenseTransportException $exception) {
            self::assertSame('offline_grace_expired', $exception->reason);
        }
    }

    public function test_signed_lease_without_required_license_expiry_is_rejected(): void
    {
        $payload = $this->validPayload();
        unset($payload['expires_at']);
        Http::fake(fn () => Http::response($this->signedEnvelope($payload), 200));

        try {
            $this->client()->activate();
            self::fail('A signed lease without the documented expiry field must be rejected.');
        } catch (LicenseProtocolException $exception) {
            self::assertSame('invalid_payload', $exception->reason);
        }
    }

    public function test_signed_lease_without_uuid_identifiers_is_rejected(): void
    {
        Http::fake(fn () => Http::response($this->signedEnvelope($this->validPayload([
            'activation_id' => 'legacy-activation-id',
        ])), 200));

        try {
            $this->client()->activate();
            self::fail('A signed lease with an invalid activation UUID must be rejected.');
        } catch (LicenseProtocolException $exception) {
            self::assertSame('invalid_payload', $exception->reason);
        }
    }

    public function test_signed_lease_for_another_installation_is_rejected(): void
    {
        Http::fake(fn () => Http::response($this->signedEnvelope($this->validPayload([
            'installation_id' => self::OTHER_INSTALLATION_ID,
        ])), 200));

        try {
            $this->client()->activate();
            self::fail('A lease bound to another installation must be rejected.');
        } catch (LicenseProtocolException $exception) {
            self::assertSame('lease_identity_mismatch', $exception->reason);
        }
    }

    public function test_signed_lease_cannot_extend_beyond_the_license_expiry(): void
    {
        Http::fake(fn () => Http::response($this->signedEnvelope($this->validPayload([
            'expires_at' => $this->time(300),
            'lease_expires_at' => $this->time(900),
            'offline_grace_expires_at' => $this->time(1800),
        ])), 200));

        try {
            $this->client()->activate();
            self::fail('Lease and offline grace must be capped at the license expiry.');
        } catch (LicenseProtocolException $exception) {
            self::assertSame('lease_exceeds_license_expiry', $exception->reason);
        }
    }

    public function test_transfer_uses_the_real_old_and_new_binding_fields(): void
    {
        $client = $this->client('new.example.test', self::OTHER_INSTALLATION_ID);
        $response = $this->validPayload([
            'domain' => 'new.example.test',
            'installation_id' => self::OTHER_INSTALLATION_ID,
        ]);
        Http::fake(fn () => Http::response($this->signedEnvelope($response), 200));

        $result = $client->transfer(
            'https://www.old.example.test/',
            self::INSTALLATION_ID,
            'https://new.example.test/',
            self::OTHER_INSTALLATION_ID,
        );

        self::assertSame('new.example.test', $result['domain']);
        Http::assertSent(function (ClientRequest $request): bool {
            $data = $request->data();

            return $request->url() === 'https://licenses.example.test/api/licenses/transfer'
                && ($data['product_identifier'] ?? null) === 'kyven_theme'
                && ($data['license_key'] ?? null) === self::KEY
                && ($data['old_domain'] ?? null) === 'old.example.test'
                && ($data['old_installation_id'] ?? null) === self::INSTALLATION_ID
                && ($data['new_domain'] ?? null) === 'new.example.test'
                && ($data['new_installation_id'] ?? null) === self::OTHER_INSTALLATION_ID
                && ($data['panel_version'] ?? null) === '1.15.3'
                && ($data['product_version'] ?? null) === '1.5.2';
        });
    }

    public function test_activation_limit_is_a_signed_denial_and_does_not_create_a_local_count(): void
    {
        Http::fake(fn () => Http::response($this->signedEnvelope([
            'ok' => false,
            'reason' => 'activation_limit',
        ]), 409));

        try {
            $this->client()->activate();
            self::fail('The API activation-limit denial must be surfaced as-is.');
        } catch (LicenseDenied $exception) {
            self::assertSame('activation_limit', $exception->reason);
        }

        self::assertFileDoesNotExist($this->cachePath);
    }

    public function test_domain_normalization_matches_the_service_binding_rules(): void
    {
        self::assertSame('example.test', LicenseClient::normalizeDomain('HTTPS://WWW.Example.Test./'));
    }

    private function client(string $domain = 'panel.example.test', string $installationId = self::INSTALLATION_ID): LicenseClient
    {
        return new LicenseClient(
            baseUrl: 'https://licenses.example.test',
            productIdentifier: 'kyven_theme',
            licenseKey: self::KEY,
            domain: $domain,
            installationId: $installationId,
            panelVersion: '1.15.3',
            productVersion: '1.5.2',
            publicKeyBase64: base64_encode($this->publicKey),
            cachePath: $this->cachePath,
        );
    }

    /** @param array<string, mixed> $overrides @return array<string, mixed> */
    private function validPayload(array $overrides = []): array
    {
        return array_replace([
            'ok' => true,
            'license_id' => '33333333-3333-4333-8333-333333333333',
            'product_id' => '44444444-4444-4444-8444-444444444444',
            'activation_id' => '55555555-5555-4555-8555-555555555555',
            'product_identifier' => 'kyven_theme',
            'domain' => 'panel.example.test',
            'installation_id' => self::INSTALLATION_ID,
            'product_version' => '1.5.2',
            'panel_version' => '1.15.3',
            'status' => 'active',
            'lease_minutes' => 15,
            'offline_grace_hours' => 72,
            'expires_at' => null,
            'issued_at' => $this->time(-60),
            'lease_expires_at' => $this->time(900),
            'offline_grace_expires_at' => $this->time(3600),
        ], $overrides);
    }

    /** @param array<string, mixed> $payload @return array<string, mixed> */
    private function signedEnvelope(array $payload): array
    {
        $signature = sodium_crypto_sign_detached($this->canonicalJson($payload), $this->secretKey);

        return [
            'payload' => $payload,
            'alg' => 'Ed25519',
            'signature' => rtrim(strtr(base64_encode($signature), '+/', '-_'), '='),
        ];
    }

    /** @param array<string, mixed> $payload */
    private function writeCachedLease(array $payload): void
    {
        $directory = dirname($this->cachePath);
        if (!is_dir($directory)) {
            mkdir($directory, 0700, true);
        }
        file_put_contents($this->cachePath, json_encode($this->signedEnvelope($payload), JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR));
        chmod($this->cachePath, 0600);
    }

    private function canonicalJson(mixed $value): string
    {
        return json_encode($this->sortJson($value), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    }

    private function sortJson(mixed $value): mixed
    {
        if (!is_array($value)) {
            return $value;
        }
        if (array_is_list($value)) {
            return array_map(fn ($item) => $this->sortJson($item), $value);
        }

        ksort($value, SORT_STRING);
        foreach ($value as $key => $child) {
            $value[$key] = $this->sortJson($child);
        }

        return $value;
    }

    private function time(int $offsetSeconds): string
    {
        return gmdate(DATE_ATOM, time() + $offsetSeconds);
    }
}
