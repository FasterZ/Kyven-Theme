<?php

declare(strict_types=1);

namespace Tests\Unit\Services\Kyven;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use Pterodactyl\Services\Kyven\KyvenLicenseService;
use Pterodactyl\Services\Kyven\KyvenLicenseSettings;
use Pterodactyl\Services\Kyven\Licensing\LicenseTransportException;
use Tests\TestCase;

final class KyvenLicenseServiceTest extends TestCase
{
    use RefreshDatabase;

    private const INSTALLATION_ID = '11111111-1111-4111-8111-111111111111';
    private const LICENSE_ID = '33333333-3333-4333-8333-333333333333';
    private const PRODUCT_ID = '44444444-4444-4444-8444-444444444444';
    private const ACTIVATION_ID = '55555555-5555-4555-8555-555555555555';

    private string $secretKey;
    private string $publicKey;
    private string $cachePath;

    protected function setUp(): void
    {
        parent::setUp();
        $pair = sodium_crypto_sign_keypair();
        $this->secretKey = sodium_crypto_sign_secretkey($pair);
        $this->publicKey = sodium_crypto_sign_publickey($pair);
        $this->cachePath = storage_path('framework/testing/kyven-license-status-' . bin2hex(random_bytes(8)) . '/lease.json');

        config([
            'app.url' => 'https://panel.example.test',
            'license.service_url' => 'https://licenses.example.test',
            'license.product_identifier' => 'kyven_theme',
            'license.product_version' => '1.5.3',
            'license.panel_version' => '1.15.3',
            'license.public_key_base64' => base64_encode($this->publicKey),
            'license.cache_path' => $this->cachePath,
            'license.allow_offline_grace' => true,
        ]);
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

    public function test_expired_lease_does_not_enter_offline_grace_until_transport_failure_was_recorded(): void
    {
        $this->saveExpiredLeaseAndState('active', null);

        $status = app(KyvenLicenseService::class)->status();

        self::assertFalse($status['authorized']);
        self::assertSame('verification_required', $status['status']);
    }

    public function test_expired_lease_uses_only_its_signed_grace_after_transport_failure(): void
    {
        $this->saveExpiredLeaseAndState('offline', 'service_unreachable');

        $status = app(KyvenLicenseService::class)->status();

        self::assertTrue($status['authorized']);
        self::assertSame('offline_grace', $status['status']);
        self::assertNotNull($status['offline_grace_expires_at']);
    }

    public function test_cached_lease_for_a_different_license_is_rejected(): void
    {
        $this->saveExpiredLeaseAndState(
            'offline',
            'service_unreachable',
            '66666666-6666-4666-8666-666666666666',
        );

        $status = app(KyvenLicenseService::class)->status();

        self::assertFalse($status['authorized']);
        self::assertSame('invalid_cached_lease', $status['status']);
    }

    public function test_same_binding_activation_retry_preserves_a_valid_cached_lease_on_transport_failure(): void
    {
        $this->saveCurrentLeaseAndState();
        Http::fake(function (): never {
            throw new ConnectionException('Mocked transport outage.');
        });

        try {
            app(KyvenLicenseService::class)->activate('');
            self::fail('The activation request should report the transport outage.');
        } catch (LicenseTransportException $exception) {
            self::assertSame('service_unreachable', $exception->reason);
        }

        $status = app(KyvenLicenseService::class)->status();
        self::assertTrue($status['authorized']);
        self::assertSame('offline_lease', $status['status']);
    }

    private function saveExpiredLeaseAndState(
        string $status,
        ?string $lastError,
        string $storedLicenseId = self::LICENSE_ID,
    ): void {
        $this->saveLeaseAndState($status, $lastError, -3600, 3600, $storedLicenseId);
    }

    private function saveCurrentLeaseAndState(): void
    {
        $this->saveLeaseAndState('active', null, 3600, 10800);
    }

    private function saveLeaseAndState(
        string $status,
        ?string $lastError,
        int $leaseExpiryOffset,
        int $graceExpiryOffset,
        string $storedLicenseId = self::LICENSE_ID,
    ): void {
        $payload = [
            'ok' => true,
            'license_id' => self::LICENSE_ID,
            'product_id' => self::PRODUCT_ID,
            'activation_id' => self::ACTIVATION_ID,
            'product_identifier' => 'kyven_theme',
            'domain' => 'panel.example.test',
            'installation_id' => self::INSTALLATION_ID,
            'product_version' => '1.5.3',
            'panel_version' => '1.15.3',
            'status' => 'active',
            'lease_minutes' => 15,
            'offline_grace_hours' => 72,
            'expires_at' => null,
            'issued_at' => $this->time(-7200),
            'lease_expires_at' => $this->time($leaseExpiryOffset),
            'offline_grace_expires_at' => $this->time($graceExpiryOffset),
        ];
        $directory = dirname($this->cachePath);
        if (!is_dir($directory)) {
            mkdir($directory, 0700, true);
        }
        file_put_contents($this->cachePath, json_encode($this->signedEnvelope($payload), JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR));
        chmod($this->cachePath, 0600);

        app(KyvenLicenseSettings::class)->updateState([
            'license_key' => 'KYVENTHEME-ABCD-EFGH-JKLM',
            'key_hint' => 'JKLM',
            'license_id' => $storedLicenseId,
            'installation_id' => self::INSTALLATION_ID,
            'bound_domain' => 'panel.example.test',
            'status' => $status,
            'activation_id' => self::ACTIVATION_ID,
            'last_error_code' => $lastError,
        ]);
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
