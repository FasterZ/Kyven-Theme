<?php

declare(strict_types=1);

namespace Pterodactyl\Services\Kyven;

use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;
use Pterodactyl\Services\Kyven\Licensing\LicenseStorageException;
use Throwable;

/** Encrypted panel-local license state stored separately in Kyven's existing settings table. */
final class KyvenLicenseSettings
{
    private const TABLE = 'kyven_addon_settings';
    private const STORAGE_KEY = 'kyven_license';

    /** @return array<string, mixed> */
    public function load(): array
    {
        $this->assertTable();

        try {
            $value = DB::table(self::TABLE)->where('key', self::STORAGE_KEY)->value('value');
            if (!is_string($value) || $value === '') {
                return $this->defaults();
            }

            return array_replace($this->defaults(), $this->decode($value));
        } catch (LicenseStorageException $exception) {
            throw $exception;
        } catch (Throwable $exception) {
            // Do not silently create a new UUID if the original APP_KEY changed: that
            // can orphan an activation and consume another server-side slot.
            throw new LicenseStorageException(
                'Saved Kyven license data cannot be read. Restore the original panel APP_KEY and database backup.',
                $exception,
            );
        }
    }

    /** Create exactly one stable UUID even if the first requests race. */
    public function getOrCreateInstallationId(): string
    {
        $state = $this->load();
        $existing = $state['installation_id'] ?? null;
        if (is_string($existing) && $this->isUuid($existing)) {
            return strtolower($existing);
        }
        if ($existing !== null && $existing !== '') {
            throw new LicenseStorageException('The saved Kyven installation UUID is malformed; restore the original encrypted settings instead of generating a new activation ID.');
        }

        $candidate = (string) Str::uuid();
        try {
            DB::table(self::TABLE)->insertOrIgnore([
                'key' => self::STORAGE_KEY,
                'value' => $this->encrypt(array_replace($this->defaults(), ['installation_id' => $candidate])),
                'updated_at' => now(),
            ]);

            $state = $this->mutate(function (array $current) use ($candidate): array {
                $currentId = $current['installation_id'] ?? null;
                if ($currentId === null || $currentId === '') {
                    $current['installation_id'] = $candidate;
                } elseif (!is_string($currentId) || !$this->isUuid($currentId)) {
                    throw new LicenseStorageException('The saved Kyven installation UUID is malformed; restore the original encrypted settings instead of generating a new activation ID.');
                }

                return $current;
            });
        } catch (Throwable $exception) {
            if ($exception instanceof LicenseStorageException) {
                throw $exception;
            }
            throw new LicenseStorageException('A stable Kyven installation UUID could not be saved.', $exception);
        }

        $id = $state['installation_id'] ?? null;
        if (!is_string($id) || !$this->isUuid($id)) {
            throw new LicenseStorageException('The stored Kyven installation UUID is invalid.');
        }

        return strtolower($id);
    }

    /** @param array<string, mixed> $changes @return array<string, mixed> */
    public function updateState(array $changes): array
    {
        return $this->mutate(static function (array $current) use ($changes): array {
            return array_replace($current, $changes);
        });
    }

    /** @param array<string, mixed> $lease */
    public function saveActivated(string $licenseKey, string $installationId, string $domain, array $lease): void
    {
        $now = now()->toIso8601String();
        $this->updateState([
            'license_key' => $licenseKey,
            'key_hint' => substr($licenseKey, -4),
            'installation_id' => strtolower($installationId),
            'bound_domain' => $domain,
            'pending_domain' => null,
            'pending_old_domain' => null,
            'pending_old_installation_id' => null,
            'status' => 'active',
            'license_id' => is_string($lease['license_id'] ?? null) ? $lease['license_id'] : null,
            'activation_id' => is_string($lease['activation_id'] ?? null) ? $lease['activation_id'] : null,
            'last_checked_at' => $now,
            'last_successful_verification' => $now,
            'last_error_code' => null,
            'license_expires_at' => $lease['expires_at'] ?? null,
            'lease_expires_at' => $lease['lease_expires_at'] ?? null,
            'offline_grace_expires_at' => $lease['offline_grace_expires_at'] ?? null,
        ]);
    }

    /** @param array<string, mixed> $lease */
    public function saveVerified(array $lease, bool $offline): void
    {
        $now = now()->toIso8601String();
        $changes = [
            'status' => $offline ? 'offline' : 'active',
            'bound_domain' => is_string($lease['domain'] ?? null) ? $lease['domain'] : null,
            'pending_domain' => null,
            'pending_old_domain' => null,
            'pending_old_installation_id' => null,
            'license_id' => is_string($lease['license_id'] ?? null) ? $lease['license_id'] : null,
            'activation_id' => is_string($lease['activation_id'] ?? null) ? $lease['activation_id'] : null,
            'last_checked_at' => $now,
            'last_error_code' => $offline ? 'service_unreachable' : null,
            'license_expires_at' => $lease['expires_at'] ?? null,
            'lease_expires_at' => $lease['lease_expires_at'] ?? null,
            'offline_grace_expires_at' => $lease['offline_grace_expires_at'] ?? null,
        ];
        if (!$offline) {
            $changes['last_successful_verification'] = $now;
        }

        $this->updateState($changes);
    }

    public function saveFailure(string $reason, bool $blocked = true): void
    {
        $this->updateState([
            'status' => $blocked ? 'blocked' : 'offline_expired',
            'last_checked_at' => now()->toIso8601String(),
            'last_error_code' => $reason,
        ]);
    }

    public function saveDeactivated(): void
    {
        $this->updateState([
            'status' => 'deactivated',
            'activation_id' => null,
            'bound_domain' => null,
            'pending_domain' => null,
            'license_expires_at' => null,
            'pending_old_domain' => null,
            'pending_old_installation_id' => null,
            'last_checked_at' => now()->toIso8601String(),
            'last_error_code' => null,
            'lease_expires_at' => null,
            'offline_grace_expires_at' => null,
        ]);
    }

    /** @return array<string, mixed> */
    private function mutate(callable $callback): array
    {
        $this->assertTable();

        try {
            return DB::transaction(function () use ($callback): array {
                DB::table(self::TABLE)->insertOrIgnore([
                    'key' => self::STORAGE_KEY,
                    'value' => $this->encrypt($this->defaults()),
                    'updated_at' => now(),
                ]);

                $row = DB::table(self::TABLE)->where('key', self::STORAGE_KEY)->lockForUpdate()->first();
                if (!$row || !is_string($row->value ?? null)) {
                    throw new LicenseStorageException('Kyven license settings could not be locked for update.');
                }

                $current = array_replace($this->defaults(), $this->decode($row->value));
                $next = $callback($current);
                if (!is_array($next)) {
                    throw new LicenseStorageException('Kyven license settings update returned invalid data.');
                }

                DB::table(self::TABLE)->where('key', self::STORAGE_KEY)->update([
                    'value' => $this->encrypt($next),
                    'updated_at' => now(),
                ]);

                return array_replace($this->defaults(), $next);
            }, 3);
        } catch (LicenseStorageException $exception) {
            throw $exception;
        } catch (Throwable $exception) {
            throw new LicenseStorageException('Kyven license settings could not be saved.', $exception);
        }
    }

    private function assertTable(): void
    {
        try {
            if (!Schema::hasTable(self::TABLE)) {
                throw new LicenseStorageException('Kyven settings migration has not been run. Run the official Kyven migrations first.');
            }
        } catch (LicenseStorageException $exception) {
            throw $exception;
        } catch (Throwable $exception) {
            throw new LicenseStorageException('The Kyven settings table is unavailable.', $exception);
        }
    }

    /** @return array<string, mixed> */
    private function decode(string $encrypted): array
    {
        try {
            $decoded = json_decode(Crypt::decryptString($encrypted), true, 512, JSON_THROW_ON_ERROR);
            if (!is_array($decoded)) {
                throw new LicenseStorageException('Saved Kyven license data is malformed.');
            }

            return $decoded;
        } catch (LicenseStorageException $exception) {
            throw $exception;
        } catch (Throwable $exception) {
            throw new LicenseStorageException(
                'Saved Kyven license data cannot be decrypted. Restore the original panel APP_KEY and database backup.',
                $exception,
            );
        }
    }

    /** @param array<string, mixed> $state */
    private function encrypt(array $state): string
    {
        try {
            return Crypt::encryptString(json_encode($state, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES));
        } catch (Throwable $exception) {
            throw new LicenseStorageException('Kyven license data could not be encrypted.', $exception);
        }
    }

    /** @return array<string, mixed> */
    private function defaults(): array
    {
        return [
            'license_key' => null,
            'key_hint' => null,
            'installation_id' => null,
            'bound_domain' => null,
            'pending_domain' => null,
            'pending_old_domain' => null,
            'pending_old_installation_id' => null,
            'license_id' => null,
            'activation_id' => null,
            'status' => 'not_activated',
            'last_checked_at' => null,
            'last_successful_verification' => null,
            'last_error_code' => null,
            'license_expires_at' => null,
            'lease_expires_at' => null,
            'offline_grace_expires_at' => null,
        ];
    }

    private function isUuid(string $value): bool
    {
        return (bool) preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i', $value);
    }
}
