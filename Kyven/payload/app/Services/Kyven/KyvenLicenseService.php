<?php

declare(strict_types=1);

namespace Pterodactyl\Services\Kyven;

use Illuminate\Support\Facades\Log;
use Pterodactyl\Services\Kyven\Licensing\LicenseClient;
use Pterodactyl\Services\Kyven\Licensing\LicenseConfigurationException;
use Pterodactyl\Services\Kyven\Licensing\LicenseDenied;
use Pterodactyl\Services\Kyven\Licensing\LicenseProtocolException;
use Pterodactyl\Services\Kyven\Licensing\LicenseStorageException;
use Pterodactyl\Services\Kyven\Licensing\LicenseTransportException;
use Throwable;

/** Central local-state and remote-operation boundary for Kyven licensing. */
final class KyvenLicenseService
{
    public function __construct(private readonly KyvenLicenseSettings $settings)
    {
    }

    /** Read-only local authorization check. Request middleware never contacts the API. */
    public function status(): array
    {
        $summary = $this->emptySummary();
        try {
            $summary['current_domain'] = $this->currentDomain();
            $state = $this->settings->load();
            $summary['installation_id'] = $this->settings->getOrCreateInstallationId();
        } catch (LicenseConfigurationException $exception) {
            return $this->finish($summary, $exception->reason, false);
        } catch (LicenseStorageException $exception) {
            return $this->finish($summary, 'storage_unavailable', false, $exception->getMessage());
        } catch (Throwable) {
            return $this->finish($summary, 'storage_unavailable', false);
        }

        $key = $state['license_key'] ?? null;
        $summary['has_key'] = is_string($key) && trim($key) !== '';
        $summary['key_hint'] = $summary['has_key'] && is_string($state['key_hint'] ?? null)
            ? '•••• ' . $state['key_hint']
            : null;
        $summary['bound_domain'] = is_string($state['bound_domain'] ?? null) ? $state['bound_domain'] : null;
        $summary['pending_domain'] = is_string($state['pending_domain'] ?? null) ? $state['pending_domain'] : null;
        $summary['pending_old_domain'] = is_string($state['pending_old_domain'] ?? null) ? $state['pending_old_domain'] : null;
        $summary['pending_old_installation_id'] = is_string($state['pending_old_installation_id'] ?? null)
            ? $state['pending_old_installation_id']
            : null;
        $summary['activation_id'] = is_string($state['activation_id'] ?? null) ? $state['activation_id'] : null;
        $summary['last_successful_verification'] = $state['last_successful_verification'] ?? null;
        $summary['last_checked_at'] = $state['last_checked_at'] ?? null;
        $summary['last_error_code'] = is_string($state['last_error_code'] ?? null) ? $state['last_error_code'] : null;
        $summary['license_expires_at'] = $state['license_expires_at'] ?? null;
        $summary['lease_expires_at'] = $state['lease_expires_at'] ?? null;
        $summary['offline_grace_expires_at'] = $state['offline_grace_expires_at'] ?? null;
        $summary['has_key'] = (bool) $summary['has_key'];
        $summary['can_verify'] = $summary['has_key'] && ($state['status'] ?? '') !== 'deactivated';
        $summary['can_deactivate'] = $summary['has_key']
            && ($state['status'] ?? '') !== 'deactivated'
            && ($summary['activation_id'] !== null || $summary['bound_domain'] !== null || $summary['pending_domain'] !== null);
        $summary['can_transfer'] = $summary['has_key']
            && in_array($state['status'] ?? '', ['active', 'offline', 'blocked', 'offline_expired', 'activation_pending'], true);

        if (!$summary['has_key']) {
            return $this->finish($summary, 'not_activated', false);
        }

        $currentDomain = $summary['current_domain'];
        if (!is_string($currentDomain) || $currentDomain === '') {
            return $this->finish($summary, 'invalid_domain', false);
        }

        $marker = is_string($state['status'] ?? null) ? $state['status'] : 'not_activated';
        if ($marker === 'deactivated') {
            return $this->finish($summary, 'deactivated', false);
        }
        if ($marker === 'activation_pending') {
            $pendingDomain = $summary['pending_domain'];
            if (is_string($pendingDomain) && $pendingDomain !== '') {
                try {
                    if (LicenseClient::normalizeDomain($pendingDomain) !== $currentDomain) {
                        return $this->finish($summary, 'domain_mismatch', false);
                    }
                } catch (LicenseConfigurationException) {
                    return $this->finish($summary, 'binding_invalid', false);
                }
            }

            return $this->finish($summary, 'activation_pending', false);
        }
        if ($marker === 'blocked') {
            return $this->finish($summary, $summary['last_error_code'] ?: 'verification_required', false);
        }
        if ($marker === 'offline_expired') {
            return $this->finish($summary, $summary['last_error_code'] ?: 'offline_grace_expired', false);
        }
        if (!in_array($marker, ['active', 'offline'], true)) {
            return $this->finish($summary, 'verification_required', false);
        }

        $boundDomain = $summary['bound_domain'];
        if (!is_string($boundDomain) || $boundDomain === '') {
            return $this->finish($summary, 'binding_missing', false);
        }
        try {
            $normalizedBoundDomain = LicenseClient::normalizeDomain($boundDomain);
        } catch (LicenseConfigurationException) {
            return $this->finish($summary, 'binding_invalid', false);
        }
        if ($normalizedBoundDomain !== $currentDomain) {
            return $this->finish($summary, 'domain_mismatch', false);
        }

        try {
            $client = $this->client((string) $key, $currentDomain, (string) $summary['installation_id']);
            $lease = $client->cachedLease();
        } catch (LicenseConfigurationException $exception) {
            return $this->finish($summary, $exception->reason, false);
        } catch (Throwable) {
            return $this->finish($summary, 'invalid_cached_lease', false);
        }

        if ($lease === null) {
            return $this->finish($summary, 'offline_grace_expired', false);
        }
        $storedLicenseId = $state['license_id'] ?? null;
        if (is_string($storedLicenseId)
            && $storedLicenseId !== ''
            && strcasecmp($storedLicenseId, (string) ($lease['license_id'] ?? '')) !== 0) {
            return $this->finish($summary, 'invalid_cached_lease', false);
        }

        $inGrace = (bool) ($lease['offline_mode'] ?? false);
        $offlineState = $marker === 'offline';
        $summary['license_expires_at'] = $lease['expires_at'] ?? null;
        $summary['lease_expires_at'] = $lease['lease_expires_at'] ?? null;
        $summary['offline_grace_expires_at'] = $lease['offline_grace_expires_at'] ?? null;
        $summary['activation_id'] = is_string($lease['activation_id'] ?? null) ? $lease['activation_id'] : $summary['activation_id'];
        $summary['offline_mode'] = $inGrace || $offlineState;
        $summary['offline_grace'] = $inGrace;

        if ($inGrace) {
            // Expired leases may enter grace only after verify() observed a genuine
            // transport failure and persisted that state. A status page or API read
            // alone must not silently turn an expired lease into offline entitlement.
            if (!$offlineState || ($state['last_error_code'] ?? null) !== 'service_unreachable') {
                return $this->finish($summary, 'verification_required', false);
            }

            return $this->finish($summary, 'offline_grace', true);
        }
        if ($offlineState && ($state['last_error_code'] ?? null) === 'service_unreachable') {
            return $this->finish($summary, 'offline_lease', true);
        }

        return $this->finish($summary, 'active', true);
    }

    public function isAuthorized(): bool
    {
        return (bool) ($this->status()['authorized'] ?? false);
    }

    /** Activate the entered key; a blank value retries the encrypted saved key. */
    public function activate(string $enteredKey): array
    {
        $state = $this->settings->load();
        $installationId = $this->settings->getOrCreateInstallationId();
        $candidate = trim($enteredKey);
        $existing = is_string($state['license_key'] ?? null) ? $state['license_key'] : '';
        $key = $candidate !== '' ? strtoupper($candidate) : $existing;
        if ($key === '') {
            throw new LicenseDenied('key_required');
        }
        if (!preg_match('/^[A-Z0-9]{2,24}(?:-[A-Z0-9]{4}){3}$/', $key)) {
            throw new LicenseDenied('invalid_key_format');
        }

        $domain = $this->currentDomain();
        $boundDomain = is_string($state['bound_domain'] ?? null) ? $state['bound_domain'] : '';
        $marker = is_string($state['status'] ?? null) ? $state['status'] : 'not_activated';
        if ($existing !== '' && $key === $existing && $boundDomain !== '' && $marker !== 'deactivated') {
            try {
                if (LicenseClient::normalizeDomain($boundDomain) !== $domain) {
                    throw new LicenseDenied('transfer_required');
                }
            } catch (LicenseConfigurationException) {
                throw new LicenseDenied('transfer_required');
            }
        }

        $hasLocalActivation = is_string($state['activation_id'] ?? null) && $state['activation_id'] !== '' && $marker !== 'deactivated';
        if ($existing !== '' && $key !== $existing && $hasLocalActivation) {
            throw new LicenseDenied('deactivate_before_replacing');
        }

        $client = $this->client($key, $domain, $installationId);
        if ($key !== $existing) {
            $client->forgetCachedLease();
        }
        $preserveExistingLease = $key === $existing
            && in_array($marker, ['active', 'offline'], true)
            && is_string($state['activation_id'] ?? null)
            && $state['activation_id'] !== ''
            && $boundDomain !== '';

        // Persist the encrypted key and stable ID before a first activation. A retry
        // of an already-authorized binding keeps its valid cached lease on transport loss.
        if (!$preserveExistingLease) {
            $this->settings->updateState([
                'license_key' => $key,
                'key_hint' => substr($key, -4),
                'license_id' => $key !== $existing ? null : ($state['license_id'] ?? null),
                'installation_id' => strtolower($installationId),
                'pending_domain' => $domain,
                'pending_old_domain' => null,
                'pending_old_installation_id' => null,
                'status' => 'activation_pending',
                'last_checked_at' => now()->toIso8601String(),
                'last_error_code' => null,
            ]);
        }

        try {
            $lease = $client->activate();
            if ($key === $existing) {
                $this->assertLeaseLicenseId($state, $lease);
            }
            $this->settings->saveActivated($key, $installationId, $domain, $lease);
        } catch (LicenseDenied $exception) {
            $client->forgetCachedLease();
            $this->recordFailure($exception->reason);
            throw $exception;
        } catch (LicenseProtocolException $exception) {
            $client->forgetCachedLease();
            $this->recordFailure($exception->reason);
            throw $exception;
        } catch (LicenseTransportException $exception) {
            if ($preserveExistingLease) {
                $cachedLease = $client->cachedLease();
                if ($cachedLease !== null) {
                    try {
                        $this->assertLeaseLicenseId($state, $cachedLease);
                        $this->settings->saveVerified($cachedLease, true);
                    } catch (LicenseProtocolException $protocolException) {
                        $client->forgetCachedLease();
                        $this->recordFailure($protocolException->reason);
                        throw $protocolException;
                    }
                }
            } else {
                $this->settings->updateState([
                    'status' => 'activation_pending',
                    'last_checked_at' => now()->toIso8601String(),
                    'last_error_code' => $exception->reason,
                ]);
            }
            throw $exception;
        }

        return $this->status();
    }

    /** Explicit administrator action to retry remote verification. */
    public function verifyNow(): array
    {
        return $this->verifyForDomain($this->currentDomain(), false);
    }

    /** Scheduler entry point; it does nothing if no encrypted activation is configured. */
    public function verifyScheduled(): array
    {
        try {
            $state = $this->settings->load();
        } catch (Throwable) {
            return $this->finish($this->emptySummary(), 'storage_unavailable', false);
        }

        if (!is_string($state['license_key'] ?? null)
            || trim($state['license_key']) === ''
            || ($state['status'] ?? '') === 'deactivated') {
            return $this->status();
        }

        try {
            $currentDomain = $this->currentDomain();
        } catch (LicenseConfigurationException $exception) {
            return $this->finish($this->emptySummary(), $exception->reason, false);
        }

        $candidateDomain = ($state['status'] ?? '') === 'activation_pending'
            && is_string($state['pending_domain'] ?? null)
            && $state['pending_domain'] !== ''
                ? $state['pending_domain']
                : (is_string($state['bound_domain'] ?? null) && $state['bound_domain'] !== ''
                    ? $state['bound_domain']
                    : (is_string($state['pending_domain'] ?? null) ? $state['pending_domain'] : ''));
        if ($candidateDomain === '') {
            return $this->status();
        }
        try {
            if (LicenseClient::normalizeDomain($candidateDomain) !== $currentDomain) {
                return $this->status();
            }
        } catch (LicenseConfigurationException) {
            return $this->status();
        }

        return $this->verifyForDomain($currentDomain, true);
    }

    /** Transfer an existing binding using the API's old/new domain and UUID fields. */
    public function transfer(string $oldDomain, string $oldInstallationId): array
    {
        $state = $this->settings->load();
        $key = is_string($state['license_key'] ?? null) ? $state['license_key'] : '';
        $newInstallationId = $this->settings->getOrCreateInstallationId();
        if ($key === '') {
            throw new LicenseDenied('key_required');
        }

        $newDomain = $this->currentDomain();
        $oldDomain = LicenseClient::normalizeDomain($oldDomain);
        $oldInstallationId = strtolower(trim($oldInstallationId));
        if (!preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i', $oldInstallationId)) {
            throw new LicenseDenied('source_activation_not_found');
        }
        if ($oldDomain === $newDomain && $oldInstallationId === strtolower($newInstallationId)) {
            throw new LicenseDenied('transfer_not_required');
        }

        $client = $this->client($key, $newDomain, $newInstallationId);
        // Do not let a previous lease authorize a new target if transfer times out.
        $client->forgetCachedLease();
        $this->settings->updateState([
            'pending_domain' => $newDomain,
            'pending_old_domain' => $oldDomain,
            'pending_old_installation_id' => $oldInstallationId,
            'status' => 'activation_pending',
            'last_checked_at' => now()->toIso8601String(),
            'last_error_code' => null,
        ]);

        try {
            $lease = $client->transfer($oldDomain, $oldInstallationId, $newDomain, $newInstallationId);
            $this->assertLeaseLicenseId($state, $lease);
            $this->settings->saveActivated($key, $newInstallationId, $newDomain, $lease);
        } catch (LicenseDenied $exception) {
            $client->forgetCachedLease();
            $this->recordFailure($exception->reason);
            throw $exception;
        } catch (LicenseProtocolException $exception) {
            $client->forgetCachedLease();
            $this->recordFailure($exception->reason);
            throw $exception;
        } catch (LicenseTransportException $exception) {
            $this->settings->updateState([
                'status' => 'activation_pending',
                'last_checked_at' => now()->toIso8601String(),
                'last_error_code' => $exception->reason,
            ]);
            throw $exception;
        }

        return $this->status();
    }

    /** Release this installation's activation slot; this operation never uses offline grace. */
    public function deactivate(): void
    {
        $state = $this->settings->load();
        $key = is_string($state['license_key'] ?? null) ? $state['license_key'] : '';
        $installationId = $this->settings->getOrCreateInstallationId();
        if ($key === '') {
            throw new LicenseDenied('activation_not_found');
        }

        // A transfer response can be lost after the API transaction commits. Try
        // both signed-binding candidates so deactivation can still free the slot.
        $bindings = [];
        $pendingDomain = is_string($state['pending_domain'] ?? null) ? $state['pending_domain'] : '';
        $boundDomain = is_string($state['bound_domain'] ?? null) ? $state['bound_domain'] : '';
        $pendingOldId = is_string($state['pending_old_installation_id'] ?? null)
            ? $state['pending_old_installation_id']
            : '';
        if (($state['status'] ?? '') === 'activation_pending' && $pendingDomain !== '') {
            $bindings[] = [$pendingDomain, $installationId];
        }
        if ($boundDomain !== '') {
            $bindings[] = [$boundDomain, $pendingOldId !== '' ? $pendingOldId : $installationId];
        }
        if ($pendingDomain !== '') {
            $bindings[] = [$pendingDomain, $installationId];
        }

        $uniqueBindings = [];
        foreach ($bindings as [$domain, $id]) {
            try {
                $normalized = LicenseClient::normalizeDomain($domain);
            } catch (LicenseConfigurationException) {
                continue;
            }
            $keyForBinding = $normalized . '|' . strtolower($id);
            $uniqueBindings[$keyForBinding] = [$normalized, strtolower($id)];
        }
        if ($uniqueBindings === []) {
            throw new LicenseDenied('activation_not_found');
        }

        $lastClient = null;
        foreach ($uniqueBindings as [$domain, $id]) {
            $client = $this->client($key, $domain, $id);
            $lastClient = $client;
            try {
                $result = $client->deactivate();
                if (($result['ok'] ?? false) !== true) {
                    throw new LicenseProtocolException('The signed deactivation response was invalid.', 'invalid_deactivation_response');
                }

                $client->forgetCachedLease();
                $this->settings->saveDeactivated();

                return;
            } catch (LicenseDenied $exception) {
                if ($exception->reason === 'activation_not_found') {
                    continue;
                }

                $client->forgetCachedLease();
                $this->recordFailure($exception->reason);
                throw $exception;
            } catch (LicenseProtocolException $exception) {
                $client->forgetCachedLease();
                $this->recordFailure($exception->reason);
                throw $exception;
            }
        }

        $lastClient?->forgetCachedLease();
        $this->recordFailure('activation_not_found');
        throw new LicenseDenied('activation_not_found');
    }

    public function messageForReason(string $reason): string
    {
        return match ($reason) {
            'active' => 'This panel installation is licensed and verified.',
            'offline_lease' => 'The licensing service could not be reached, but the currently signed lease has not expired.',
            'offline_grace' => 'The licensing service is unreachable. This signed lease remains usable only until the displayed offline-grace deadline.',
            'not_activated' => 'Enter the license key supplied by the Kyven owner, then activate this panel.',
            'activation_pending' => 'Activation is pending or its response was interrupted. Retry activation or verify this installation when the service is reachable.',
            'not_configured' => 'The license service is not configured for this package. The panel owner must install the HTTPS staging service URL and public key before activation.',
            'storage_unavailable' => 'Kyven license settings could not be read. Run the official Kyven migrations and preserve the panel APP_KEY.',
            'domain_mismatch', 'transfer_required' => 'This license is bound to a different domain or installation. Transfer the existing binding using its previous domain and installation UUID.',
            'deactivated' => 'This panel activation was deactivated. Activate the saved key again to use Kyven features.',
            'invalid', 'invalid_key_format' => 'The license key was not recognized. Check the key and try again.',
            'key_required' => 'Enter the license key provided by the Kyven owner.',
            'suspended' => 'This license is suspended. Contact the Kyven owner.',
            'revoked' => 'This license has been revoked. Contact the Kyven owner if you believe this is an error.',
            'expired' => 'This license has expired. Contact the Kyven owner for renewal.',
            'activation_limit' => 'The licensing service reports that the activation limit has been reached. Ask the Kyven owner to review or deactivate an old binding; Kyven does not invent activation counts or revoke the license.',
            'activation_required' => 'This panel has not been activated. Activate the license from this page.',
            'activation_not_found', 'source_activation_not_found' => 'The previous panel binding could not be found. Check the old domain and installation UUID, or ask the Kyven owner to reset the activation.',
            'product_inactive' => 'The Kyven product is temporarily unavailable. Contact the Kyven owner.',
            'unsupported_panel' => 'This panel version is not enabled for the license. Contact the Kyven owner.',
            'unsupported_product_version' => 'This Kyven release is not enabled for the license. Contact the Kyven owner.',
            'invalid_signature', 'invalid_envelope', 'invalid_payload', 'lease_identity_mismatch', 'lease_expired_or_invalid', 'lease_exceeds_license_expiry', 'invalid_cached_lease', 'invalid_deactivation_response' => 'The signed license response could not be trusted. Kyven features remain locked until a valid signed response is received.',
            'service_unreachable' => 'The licensing service could not be reached. This operation was not assumed successful; retry it or verify the same saved installation when connectivity returns.',
            'offline_grace_expired' => 'The signed offline-grace period has ended. Reconnect to the licensing service to verify this license.',
            'sodium_missing' => 'This PHP runtime lacks ext-sodium, which Kyven requires to verify Ed25519 signatures.',
            'https_required' => 'The configured license service URL must use HTTPS and contain only its origin.',
            'deactivate_before_replacing' => 'Deactivate the current license before replacing its key.',
            'transfer_not_required' => 'The stored binding already matches this domain and installation.',
            'binding_missing', 'binding_invalid', 'verification_required' => 'The signed activation could not be confirmed. Verify or activate the license again.',
            'invalid_domain' => 'The configured panel URL is not a supported public DNS domain.',
            'rate_limited' => 'The licensing service rate limit was reached. Wait briefly, then retry.',
            'service_unavailable' => 'The licensing service is temporarily unavailable; it returned a signed denial, so offline grace was not used.',
            default => 'Kyven could not verify this license. Protected Kyven features remain locked; contact the Kyven owner with the status shown here.',
        };
    }

    private function verifyForDomain(string $domain, bool $scheduled): array
    {
        try {
            $state = $this->settings->load();
            $key = is_string($state['license_key'] ?? null) ? $state['license_key'] : '';
            $installationId = $this->settings->getOrCreateInstallationId();
        } catch (Throwable) {
            return $this->finish($this->emptySummary(), 'storage_unavailable', false);
        }
        if ($key === '') {
            return $this->finish($this->emptySummary(), 'not_activated', false);
        }

        $boundDomain = ($state['status'] ?? '') === 'activation_pending'
            && is_string($state['pending_domain'] ?? null)
            && $state['pending_domain'] !== ''
                ? $state['pending_domain']
                : (is_string($state['bound_domain'] ?? null) && $state['bound_domain'] !== ''
                    ? $state['bound_domain']
                    : (is_string($state['pending_domain'] ?? null) ? $state['pending_domain'] : ''));
        if ($boundDomain === '') {
            return $this->finish($this->emptySummary(), 'binding_missing', false);
        }

        try {
            if (LicenseClient::normalizeDomain($boundDomain) !== $domain) {
                return $this->status();
            }
            $client = $this->client($key, $domain, $installationId);
            $lease = $client->verify();
            $this->assertLeaseLicenseId($state, $lease);
            $offline = (bool) ($lease['offline_mode'] ?? false);
            $this->settings->saveVerified($lease, $offline);
        } catch (LicenseDenied $exception) {
            if (isset($client)) {
                $client->forgetCachedLease();
            }
            $this->recordFailure($exception->reason);
        } catch (LicenseProtocolException $exception) {
            if (isset($client)) {
                $client->forgetCachedLease();
            }
            $this->recordFailure($exception->reason);
        } catch (LicenseTransportException $exception) {
            $this->settings->saveFailure($exception->reason, false);
        } catch (LicenseConfigurationException $exception) {
            $this->recordFailure($exception->reason);
        } catch (LicenseStorageException) {
            return $this->finish($this->emptySummary(), 'storage_unavailable', false);
        } catch (Throwable $exception) {
            $this->recordFailure('verification_error');
            Log::warning('Kyven license verification failed.', [
                'exception' => $exception::class,
                'scheduled' => $scheduled,
            ]);
        }

        return $this->status();
    }

    private function assertLeaseLicenseId(array $state, array $lease): void
    {
        $expected = $state['license_id'] ?? null;
        $actual = $lease['license_id'] ?? null;
        if (is_string($expected) && $expected !== '' && (!is_string($actual) || strcasecmp($expected, $actual) !== 0)) {
            throw new LicenseProtocolException('The signed lease belongs to a different license than the encrypted local binding.', 'lease_identity_mismatch');
        }
    }

    private function recordFailure(string $reason): void
    {
        $this->settings->saveFailure($reason, true);
        Log::notice('Kyven license check denied or failed closed.', ['reason' => $reason]);
    }

    private function currentDomain(): string
    {
        // APP_URL, not the untrusted Host header, is the stable installation binding.
        return LicenseClient::normalizeDomain((string) config('app.url', ''));
    }

    private function client(string $key, string $domain, string $installationId): LicenseClient
    {
        $url = trim((string) config('license.service_url', ''));
        $publicKey = trim((string) config('license.public_key_base64', ''));
        $productIdentifier = (string) config('license.product_identifier', '');
        $productVersion = (string) config('license.product_version', '');
        $panelVersion = (string) config('license.panel_version', '');

        if ($url === '' || $publicKey === '' || $productIdentifier === '' || $productVersion === '' || $panelVersion === '') {
            throw new LicenseConfigurationException(
                'Kyven license service configuration is incomplete. Configure the HTTPS service origin, public key, product identifier, and versions.',
                'not_configured',
            );
        }

        return new LicenseClient(
            baseUrl: $url,
            productIdentifier: $productIdentifier,
            licenseKey: $key,
            domain: $domain,
            installationId: $installationId,
            panelVersion: $panelVersion,
            productVersion: $productVersion,
            publicKeyBase64: $publicKey,
            cachePath: (string) config('license.cache_path', ''),
            allowOfflineGrace: (bool) config('license.allow_offline_grace', true),
            timeoutSeconds: (int) config('license.timeout_seconds', 8),
        );
    }

    private function emptySummary(): array
    {
        return [
            'authorized' => false,
            'status' => 'not_activated',
            'status_label' => 'License required',
            'message' => $this->messageForReason('not_activated'),
            'has_key' => false,
            'key_hint' => null,
            'installation_id' => null,
            'current_domain' => null,
            'bound_domain' => null,
            'pending_domain' => null,
            'pending_old_domain' => null,
            'pending_old_installation_id' => null,
            'activation_id' => null,
            'can_transfer' => false,
            'can_verify' => false,
            'can_deactivate' => false,
            'offline_mode' => false,
            'offline_grace' => false,
            'last_successful_verification' => null,
            'last_checked_at' => null,
            'last_error_code' => null,
            'license_expires_at' => null,
            'lease_expires_at' => null,
            'offline_grace_expires_at' => null,
        ];
    }

    private function finish(array $summary, string $reason, bool $authorized, ?string $overrideMessage = null): array
    {
        $summary['authorized'] = $authorized;
        $summary['status'] = $reason;
        $summary['status_label'] = match ($reason) {
            'active' => 'Active',
            'offline_lease' => 'Active — signed lease still valid',
            'offline_grace' => 'Active — offline grace',
            'not_activated' => 'Not activated',
            'activation_pending' => 'Activation pending',
            'deactivated' => 'Deactivated',
            'domain_mismatch', 'transfer_required' => 'Transfer required',
            'activation_limit' => 'Activation limit reached',
            'offline_grace_expired' => 'Offline grace expired',
            'not_configured' => 'License service not configured',
            'storage_unavailable' => 'License storage unavailable',
            default => 'Blocked',
        };
        $summary['message'] = $overrideMessage ?? $this->messageForReason($reason);
        if ($reason === 'domain_mismatch' || $reason === 'transfer_required') {
            $summary['can_transfer'] = (bool) ($summary['has_key'] ?? false);
        }

        return $summary;
    }
}
