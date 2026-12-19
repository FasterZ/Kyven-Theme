<?php

declare(strict_types=1);

namespace Pterodactyl\Services\Kyven\Licensing;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use Throwable;

/** Server-to-server client for the Kyven licensing API. */
final class LicenseClient
{
    private readonly string $normalizedDomain;
    private readonly string $cachePath;

    public function __construct(
        private readonly string $baseUrl,
        private readonly string $productIdentifier,
        private readonly string $licenseKey,
        private readonly string $domain,
        private readonly string $installationId,
        private readonly string $panelVersion,
        private readonly string $productVersion,
        private readonly string $publicKeyBase64,
        ?string $cachePath = null,
        private readonly bool $allowOfflineGrace = true,
        private readonly int $timeoutSeconds = 8,
    ) {
        if (!function_exists('sodium_crypto_sign_verify_detached')) {
            throw new LicenseConfigurationException('ext-sodium is required for Ed25519 license verification.', 'sodium_missing');
        }
        if (!preg_match('/^[a-z][a-z0-9_]{1,23}$/', $this->productIdentifier)) {
            throw new LicenseConfigurationException('The license product identifier is invalid.', 'invalid_product_identifier');
        }
        if (!preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i', $this->installationId)) {
            throw new LicenseConfigurationException('The installation identifier is not a UUID.', 'invalid_installation_id');
        }
        if (trim($this->panelVersion) === '' || trim($this->productVersion) === '') {
            throw new LicenseConfigurationException('Panel and product versions must be configured.', 'version_not_configured');
        }

        $url = parse_url($this->baseUrl);
        if (!is_array($url)
            || strtolower((string) ($url['scheme'] ?? '')) !== 'https'
            || !isset($url['host'])
            || isset($url['user'])
            || isset($url['pass'])
            || isset($url['query'])
            || isset($url['fragment'])
            || (isset($url['path']) && !in_array($url['path'], ['', '/'], true))) {
            throw new LicenseConfigurationException('The license service URL must be an HTTPS origin.', 'https_required');
        }

        $publicKey = base64_decode($this->publicKeyBase64, true);
        if ($publicKey === false || strlen($publicKey) !== SODIUM_CRYPTO_SIGN_PUBLICKEYBYTES) {
            throw new LicenseConfigurationException('The Ed25519 public key must be 32 raw bytes in base64.', 'invalid_public_key');
        }

        $this->normalizedDomain = self::normalizeDomain($this->domain);
        $this->cachePath = trim($cachePath ?? '');
    }

    /** Activate this installation and persist the signed lease outside the public root. */
    public function activate(): array
    {
        $result = $this->request('activate', $this->basePayload());
        $this->storeLease($result['_envelope']);
        unset($result['_envelope']);

        return $result;
    }

    /**
     * Renew the signed lease. A cached lease is considered only after a genuine
     * HTTP transport failure—not after a signed denial, bad signature, or bad payload.
     */
    public function verify(): array
    {
        try {
            $result = $this->request('verify', $this->basePayload());
            $this->storeLease($result['_envelope']);
            unset($result['_envelope']);

            return $result;
        } catch (LicenseTransportException $exception) {
            if (!$this->allowOfflineGrace) {
                throw $exception;
            }

            $cached = $this->loadCachedLease();
            if ($cached !== null) {
                // A remote check was not completed even if the existing lease has not
                // yet expired. The signed grace deadline remains unchanged.
                $cached['offline_mode'] = true;

                return $cached;
            }

            throw new LicenseTransportException(
                'The license service is unreachable and the signed offline grace period is unavailable or expired.',
                'offline_grace_expired',
                $exception,
            );
        }
    }

    /** Release this installation's activation slot using the exact bound domain. */
    public function deactivate(): array
    {
        $result = $this->request('deactivate', [
            'product_identifier' => $this->productIdentifier,
            'license_key' => $this->licenseKey,
            'domain' => $this->normalizedDomain,
            'installation_id' => $this->installationId,
        ]);
        unset($result['_envelope']);

        return $result;
    }

    /** Atomically release the old binding and activate the supplied new binding. */
    public function transfer(string $oldDomain, string $oldInstallationId, string $newDomain, string $newInstallationId): array
    {
        if (!preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i', $oldInstallationId)
            || !preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i', $newInstallationId)) {
            throw new LicenseConfigurationException('A transfer requires valid old and new installation UUIDs.', 'invalid_installation_id');
        }

        $payload = [
            'product_identifier' => $this->productIdentifier,
            'license_key' => $this->licenseKey,
            'panel_version' => $this->panelVersion,
            'product_version' => $this->productVersion,
            'old_domain' => self::normalizeDomain($oldDomain),
            'old_installation_id' => strtolower($oldInstallationId),
            'new_domain' => self::normalizeDomain($newDomain),
            'new_installation_id' => strtolower($newInstallationId),
        ];

        $result = $this->request('transfer', $payload);
        $this->storeLease($result['_envelope']);
        unset($result['_envelope']);

        return $result;
    }

    /** Validate and read the locally cached signed lease without network access. */
    public function cachedLease(): ?array
    {
        return $this->loadCachedLease();
    }

    /** Remove the local signed lease after a signed denial or successful deactivation. */
    public function forgetCachedLease(): void
    {
        if ($this->cachePath !== '' && !is_link($this->cachePath) && is_file($this->cachePath)) {
            @unlink($this->cachePath);
        }
    }

    /** Apply the API's public-hostname normalization and reject unsupported inputs. */
    public static function normalizeDomain(string $domain): string
    {
        $raw = strtolower(trim($domain));
        if ($raw === '' || strlen($raw) > 512 || preg_match('/[\s@?#]/', $raw)) {
            throw new LicenseConfigurationException('The panel hostname is invalid.', 'invalid_domain');
        }

        $candidate = preg_match('/^[a-z][a-z0-9+.-]*:\/\//i', $raw) ? $raw : 'https://' . $raw;
        if (!preg_match('/^https?:\/\/([^\/?#]+)/i', $candidate, $authorityMatch)
            || $authorityMatch[1] === ''
            || str_contains($authorityMatch[1], ':')) {
            throw new LicenseConfigurationException('The panel hostname is invalid.', 'invalid_domain');
        }

        $parts = parse_url($candidate);
        if (!is_array($parts)
            || !in_array(strtolower((string) ($parts['scheme'] ?? '')), ['http', 'https'], true)
            || !isset($parts['host'])
            || isset($parts['user'])
            || isset($parts['pass'])
            || isset($parts['port'])
            || (isset($parts['path']) && $parts['path'] !== '' && $parts['path'] !== '/')
            || isset($parts['query'])
            || isset($parts['fragment'])) {
            throw new LicenseConfigurationException('The panel hostname is invalid.', 'invalid_domain');
        }

        $host = strtolower((string) $parts['host']);
        if (str_ends_with($host, '.')) {
            $host = substr($host, 0, -1);
        }
        if (str_starts_with($host, 'www.')) {
            $host = substr($host, 4);
        }

        // The licensing API applies WHATWG/IDNA hostname normalization. Match it
        // where ext-intl is available; otherwise fail closed for non-ASCII hosts.
        if (preg_match('/[^\x00-\x7f]/', $host)) {
            if (!function_exists('idn_to_ascii')) {
                throw new LicenseConfigurationException('This IDN hostname requires PHP ext-intl.', 'invalid_domain');
            }
            $ascii = idn_to_ascii($host, IDNA_DEFAULT, INTL_IDNA_VARIANT_UTS46);
            if (!is_string($ascii) || $ascii === '') {
                throw new LicenseConfigurationException('The panel hostname is not a valid IDN.', 'invalid_domain');
            }
            $host = strtolower($ascii);
        }

        if ($host === ''
            || strlen($host) > 253
            || $host === 'localhost'
            || str_ends_with($host, '.localhost')
            || str_ends_with($host, '.local')
            || filter_var($host, FILTER_VALIDATE_IP)
            || !str_contains($host, '.')
            || preg_match('/[^a-z0-9.-]/', $host)) {
            throw new LicenseConfigurationException('The panel hostname is not a public DNS name.', 'invalid_domain');
        }

        foreach (explode('.', $host) as $label) {
            if ($label === '' || strlen($label) > 63 || str_starts_with($label, '-') || str_ends_with($label, '-')) {
                throw new LicenseConfigurationException('The panel hostname is invalid.', 'invalid_domain');
            }
        }

        return $host;
    }

    private function basePayload(): array
    {
        return [
            'product_identifier' => $this->productIdentifier,
            'license_key' => $this->licenseKey,
            'domain' => $this->normalizedDomain,
            'installation_id' => strtolower($this->installationId),
            'panel_version' => $this->panelVersion,
            'product_version' => $this->productVersion,
        ];
    }

    /** @throws LicenseDenied|LicenseProtocolException|LicenseTransportException */
    private function request(string $action, array $payload): array
    {
        $url = rtrim($this->baseUrl, '/') . '/api/licenses/' . $action;
        try {
            $response = Http::acceptJson()
                ->asJson()
                ->withOptions(['allow_redirects' => false])
                ->connectTimeout(min(4, max(1, $this->timeoutSeconds)))
                ->timeout(max(1, $this->timeoutSeconds))
                ->post($url, $payload);
        } catch (ConnectionException $exception) {
            // The request body contains a bearer key; never include it in diagnostics.
            throw new LicenseTransportException('The license service could not be reached.', 'service_unreachable', $exception);
        }

        $envelope = $response->json();
        if (!is_array($envelope)
            || !array_key_exists('payload', $envelope)
            || !array_key_exists('signature', $envelope)
            || !array_key_exists('alg', $envelope)
            || $envelope['alg'] !== 'Ed25519'
            || !is_array($envelope['payload'])) {
            throw new LicenseProtocolException('The license service returned an unsigned or malformed response.', 'invalid_envelope');
        }
        if (!$this->verifyEnvelope($envelope)) {
            throw new LicenseProtocolException('The license service response signature is invalid.', 'invalid_signature');
        }

        $result = $envelope['payload'];
        if (!array_key_exists('ok', $result) || !is_bool($result['ok'])) {
            throw new LicenseProtocolException('The signed license response has an invalid payload.', 'invalid_payload');
        }
        if ($result['ok'] !== true) {
            $reason = isset($result['reason']) && is_string($result['reason']) && preg_match('/^[a-z0-9_]{1,64}$/', $result['reason'])
                ? $result['reason']
                : 'denied';
            throw new LicenseDenied($reason);
        }

        if ($action !== 'deactivate') {
            $expectedDomain = $action === 'transfer'
                ? (string) ($payload['new_domain'] ?? '')
                : (string) ($payload['domain'] ?? '');
            $expectedInstallation = $action === 'transfer'
                ? (string) ($payload['new_installation_id'] ?? '')
                : (string) ($payload['installation_id'] ?? '');

            $this->validateLease($result, $expectedDomain, $expectedInstallation, false);
        }

        $result['_envelope'] = $envelope;

        return $result;
    }

    private function validateLease(array $payload, string $expectedDomain, string $expectedInstallation, bool $allowExpiredLease): void
    {
        try {
            $responseDomain = self::normalizeDomain((string) ($payload['domain'] ?? ''));
            $targetDomain = self::normalizeDomain($expectedDomain);
        } catch (LicenseConfigurationException $exception) {
            throw new LicenseProtocolException('The signed lease contains an invalid domain.', 'lease_identity_mismatch');
        }

        if (($payload['product_identifier'] ?? null) !== $this->productIdentifier
            || ($payload['product_version'] ?? null) !== $this->productVersion
            || ($payload['panel_version'] ?? null) !== $this->panelVersion
            || $responseDomain !== $targetDomain
            || strtolower((string) ($payload['installation_id'] ?? '')) !== strtolower($expectedInstallation)
            || ($payload['status'] ?? null) !== 'active') {
            throw new LicenseProtocolException('The signed lease is for a different product, version, domain, or installation.', 'lease_identity_mismatch');
        }
        foreach (['license_id', 'product_id', 'activation_id'] as $identifier) {
            if (!is_string($payload[$identifier] ?? null)
                || !preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i', $payload[$identifier])) {
                throw new LicenseProtocolException('The signed lease is missing a valid activation identifier.', 'invalid_payload');
            }
        }
        if (!array_key_exists('expires_at', $payload)) {
            throw new LicenseProtocolException('The signed lease is missing its license expiry field.', 'invalid_payload');
        }

        $issuedAt = $this->timestamp($payload['issued_at'] ?? null);
        $leaseExpiresAt = $this->timestamp($payload['lease_expires_at'] ?? null);
        $graceExpiresAt = $this->timestamp($payload['offline_grace_expires_at'] ?? null);
        $now = time();

        if ($issuedAt === null
            || $leaseExpiresAt === null
            || $graceExpiresAt === null
            || $issuedAt > $now + 300
            || $leaseExpiresAt <= $issuedAt
            || (!$allowExpiredLease && $leaseExpiresAt <= $now)
            || $graceExpiresAt < $leaseExpiresAt
            || $graceExpiresAt <= $now) {
            throw new LicenseProtocolException('The signed lease is expired or has invalid timestamps.', 'lease_expired_or_invalid');
        }

        if (array_key_exists('expires_at', $payload) && $payload['expires_at'] !== null) {
            $licenseExpiresAt = $this->timestamp($payload['expires_at']);
            if ($licenseExpiresAt === null || $leaseExpiresAt > $licenseExpiresAt || $graceExpiresAt > $licenseExpiresAt) {
                throw new LicenseProtocolException('The signed lease exceeds the license expiry.', 'lease_exceeds_license_expiry');
            }
        }
    }

    private function verifyEnvelope(array $envelope): bool
    {
        $signature = $this->base64UrlDecode((string) ($envelope['signature'] ?? ''));
        $publicKey = base64_decode($this->publicKeyBase64, true);
        if ($signature === false
            || $publicKey === false
            || strlen($signature) !== SODIUM_CRYPTO_SIGN_BYTES
            || strlen($publicKey) !== SODIUM_CRYPTO_SIGN_PUBLICKEYBYTES
            || !is_array($envelope['payload'] ?? null)) {
            return false;
        }

        try {
            return sodium_crypto_sign_verify_detached(
                $signature,
                $this->canonicalJson($envelope['payload']),
                $publicKey,
            );
        } catch (Throwable) {
            return false;
        }
    }

    private function canonicalJson(mixed $value): string
    {
        return json_encode(
            $this->sortJson($value),
            JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR,
        );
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

    private function storeLease(array $envelope): void
    {
        if ($this->cachePath === '') {
            throw new LicenseStorageException('The private signed-lease cache path is not configured.');
        }
        if (is_link($this->cachePath)) {
            throw new LicenseStorageException('The private signed-lease cache path cannot be a symbolic link.');
        }

        $directory = dirname($this->cachePath);
        if (!is_dir($directory) && !@mkdir($directory, 0700, true) && !is_dir($directory)) {
            throw new LicenseStorageException('The private signed-lease cache directory could not be created.');
        }
        @chmod($directory, 0700);

        try {
            $encoded = json_encode($envelope, JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
            $temporaryPath = $this->cachePath . '.' . bin2hex(random_bytes(8)) . '.tmp';
            if (@file_put_contents($temporaryPath, $encoded, LOCK_EX) === false) {
                throw new LicenseStorageException('The signed lease could not be written to private storage.');
            }
            @chmod($temporaryPath, 0600);
            if (!@rename($temporaryPath, $this->cachePath)) {
                @unlink($temporaryPath);
                throw new LicenseStorageException('The signed lease could not be committed to private storage.');
            }
            @chmod($this->cachePath, 0600);
        } catch (LicenseStorageException $exception) {
            throw $exception;
        } catch (Throwable $exception) {
            throw new LicenseStorageException('The signed lease could not be saved.', $exception);
        }
    }

    private function loadCachedLease(): ?array
    {
        if ($this->cachePath === '' || is_link($this->cachePath) || !is_file($this->cachePath)) {
            return null;
        }

        $raw = @file_get_contents($this->cachePath);
        $envelope = $raw === false ? null : json_decode($raw, true);
        if (!is_array($envelope)
            || ($envelope['alg'] ?? null) !== 'Ed25519'
            || !is_array($envelope['payload'] ?? null)
            || !$this->verifyEnvelope($envelope)) {
            return null;
        }

        try {
            $this->validateLease($envelope['payload'], $this->normalizedDomain, $this->installationId, true);
        } catch (LicenseProtocolException) {
            return null;
        }

        $payload = $envelope['payload'];
        $payload['offline_mode'] = time() >= (int) $this->timestamp($payload['lease_expires_at']);

        return $payload;
    }

    private function timestamp(mixed $value): ?int
    {
        if (!is_string($value) || trim($value) === '') {
            return null;
        }
        $timestamp = strtotime($value);

        return $timestamp === false ? null : $timestamp;
    }

    private function base64UrlDecode(string $value): string|false
    {
        $value = strtr($value, '-_', '+/');
        $padding = strlen($value) % 4;
        if ($padding !== 0) {
            $value .= str_repeat('=', 4 - $padding);
        }

        return base64_decode($value, true);
    }
}
