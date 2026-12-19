<?php

namespace Pterodactyl\Console\Commands\Kyven;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Pterodactyl\Jobs\Kyven\ProcessGoogleDriveBackup;
use Pterodactyl\Models\Server;
use Pterodactyl\Models\User;
use Pterodactyl\Services\Kyven\KyvenLicenseService;
use Throwable;

class ScheduleGoogleDriveBackupsCommand extends Command
{
    protected $signature = 'kyven:google-drive-schedule';

    protected $description = 'Queue due Kyven Google Drive backups for connected server accounts';

    public function handle(KyvenLicenseService $licenses): int
    {
        $this->pruneTemporaryArchives();

        if ((string) config('queue.default') === 'sync'
            || !(bool) config('kyven_addons.enabled', true)
            || !(bool) config('kyven_addons.google_drive.enabled', true)
            || trim((string) config('kyven_addons.google_drive.client_id', '')) === ''
            || trim((string) config('kyven_addons.google_drive.client_secret', '')) === ''
            || !$licenses->isAuthorized()) {
            return self::SUCCESS;
        }

        // Recover queued rows if the request that created them could not dispatch a
        // worker or if a queue backend was temporarily unavailable.
        DB::table('kyven_drive_backups')
            ->where(function ($query): void {
                $query->where('status', 'queued')
                    ->orWhere(function ($query): void {
                        $query->where('status', 'processing')->whereNotNull('drive_file_id');
                    });
            })
            ->where('updated_at', '<=', now()->subMinutes(5))
            ->orderBy('updated_at')
            ->limit(100)
            ->pluck('id')
            ->each(function (int $backupId): void {
                try {
                    ProcessGoogleDriveBackup::dispatch($backupId);
                } catch (Throwable $exception) {
                    Log::warning('Kyven could not requeue a pending Google Drive backup.', [
                        'drive_backup_id' => $backupId,
                        'exception' => $exception::class,
                    ]);
                } finally {
                    // Avoid adding a copy to the queue every minute while workers are
                    // delayed or offline. A still-pending row is retried after five minutes.
                    try {
                        DB::table('kyven_drive_backups')
                            ->where('id', $backupId)
                            ->where(function ($query): void {
                                $query->where('status', 'queued')
                                    ->orWhere(function ($query): void {
                                        $query->where('status', 'processing')->whereNotNull('drive_file_id');
                                    });
                            })
                            ->update(['updated_at' => now()]);
                    } catch (Throwable $exception) {
                        Log::warning('Kyven could not record a Drive backup queue retry time.', [
                            'drive_backup_id' => $backupId,
                            'exception' => $exception::class,
                        ]);
                    }
                }
            });

        DB::table('kyven_drive_connections')
            ->where('auto_enabled', true)
            ->whereNotNull('next_run_at')
            ->where('next_run_at', '<=', now())
            ->orderBy('next_run_at')
            ->limit(100)
            ->pluck('id')
            ->each(function (int $id) use ($licenses): void {
                $backupId = null;
                try {
                    $backupId = DB::transaction(function () use ($id, $licenses): ?int {
                        // Lock in server-then-connection order, matching manual requests,
                        // OAuth account changes, and disconnects.
                        $hint = DB::table('kyven_drive_connections')->where('id', $id)->first();
                        if (!$hint) {
                            return null;
                        }
                        $server = $hint->server_id
                            ? Server::query()->whereKey($hint->server_id)->lockForUpdate()->first()
                            : null;
                        $connection = DB::table('kyven_drive_connections')->where('id', $id)->lockForUpdate()->first();
                        if (!$connection || !$connection->auto_enabled || !$connection->next_run_at
                            || now()->lt($connection->next_run_at) || !$connection->refresh_token) {
                            return null;
                        }
                        if (!$licenses->isAuthorized()) {
                            return null;
                        }

                        $user = User::query()->find($connection->user_id);
                        if (!$server || !$user) {
                            DB::table('kyven_drive_connections')->where('id', $id)->update([
                                'auto_enabled' => false,
                                'next_run_at' => null,
                                'updated_at' => now(),
                            ]);
                            return null;
                        }
                        $active = DB::table('kyven_drive_backups')
                            ->where('server_id', $server->id)
                            ->whereIn('status', ['queued', 'processing'])
                            ->exists();
                        if ($active) {
                            DB::table('kyven_drive_connections')->where('id', $id)->update([
                                'next_run_at' => now()->addMinutes(15),
                                'updated_at' => now(),
                            ]);
                            return null;
                        }

                        if (!$user->can('backup.create', $server) || !$user->can('backup.download', $server)
                            || (int) $server->backup_limit <= 0) {
                            DB::table('kyven_drive_connections')->where('id', $id)->update([
                                'auto_enabled' => false,
                                'next_run_at' => null,
                                'updated_at' => now(),
                            ]);
                            return null;
                        }

                        $paths = $this->decodeIgnoredPaths($connection->ignored_paths);
                        if ($paths === null) {
                            DB::table('kyven_drive_connections')->where('id', $id)->update([
                                'auto_enabled' => false,
                                'next_run_at' => null,
                                'updated_at' => now(),
                            ]);
                            Log::warning('Kyven disabled scheduled Drive backups with invalid saved exclusions.', [
                                'connection_id' => $id,
                            ]);
                            return null;
                        }
                        $fileName = sprintf('Kyven-%s-%s.tar.gz', $server->uuidShort, now()->format('Ymd-His'));
                        $backupId = (int) DB::table('kyven_drive_backups')->insertGetId([
                            'server_id' => $server->id,
                            'user_id' => $user->id,
                            'connection_id' => $connection->id,
                            'google_email' => strtolower((string) $connection->google_email),
                            'file_name' => $fileName,
                            'status' => 'queued',
                            'ignored_paths' => json_encode($paths, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES),
                            'created_at' => now(),
                            'updated_at' => now(),
                        ]);

                        DB::table('kyven_drive_connections')->where('id', $id)->update([
                            'next_run_at' => now()->addHours(max(1, (int) $connection->interval_hours)),
                            'updated_at' => now(),
                        ]);

                        return $backupId;
                    }, 3);

                    if ($backupId) {
                        ProcessGoogleDriveBackup::dispatch($backupId);
                    }
                } catch (Throwable $exception) {
                    if ($backupId) {
                        DB::table('kyven_drive_backups')->where('id', $backupId)->update([
                            'status' => 'failed',
                            'error_message' => 'The panel queue could not accept this scheduled backup.',
                            'completed_at' => now(),
                            'updated_at' => now(),
                        ]);
                    }
                    Log::warning('Kyven could not schedule an automatic Google Drive backup.', [
                        'connection_id' => $id,
                        'exception' => $exception::class,
                    ]);
                }
            });

        return self::SUCCESS;
    }

    private function pruneTemporaryArchives(): void
    {
        $directory = storage_path('app/kyven-drive-tmp');
        if (!is_dir($directory) || is_link($directory)) {
            return;
        }

        $cutoff = now()->subDay()->getTimestamp();
        foreach (array_slice(glob($directory . DIRECTORY_SEPARATOR . '*.tar.gz') ?: [], 0, 100) as $path) {
            if (!is_file($path) || is_link($path)) {
                continue;
            }
            $modifiedAt = @filemtime($path);
            if (!is_int($modifiedAt) || $modifiedAt >= $cutoff) {
                continue;
            }
            if (!@unlink($path)) {
                Log::warning('Kyven could not remove a stale temporary Drive backup archive.', ['file' => basename($path)]);
            }
        }
    }

    private function decodeIgnoredPaths(mixed $encoded): ?array
    {
        if ($encoded === null || $encoded === '') {
            return [];
        }
        if (!is_string($encoded)) {
            return null;
        }

        $decoded = json_decode($encoded, true);
        if (!is_array($decoded) || count($decoded) > 100) {
            return null;
        }

        $paths = [];
        foreach ($decoded as $path) {
            if (!is_string($path) || $path === '' || trim($path) === '' || strlen($path) > 255
                || str_contains($path, chr(92)) || str_starts_with($path, '/')
                || preg_match('/[\\x00-\\x1F\\x7F]/', $path)
                || preg_match('/[*?\\[\\]!#]/', $path)) {
                return null;
            }

            $segments = explode('/', $path);
            if (count($segments) > 32 || in_array('', $segments, true)
                || in_array('.', $segments, true) || in_array('..', $segments, true)) {
                return null;
            }
            $paths[] = $path;
        }

        return array_values(array_unique($paths));
    }
}
