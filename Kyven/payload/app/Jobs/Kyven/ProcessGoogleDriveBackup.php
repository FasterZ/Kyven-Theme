<?php

namespace Pterodactyl\Jobs\Kyven;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Pterodactyl\Exceptions\Service\Backup\TooManyBackupsException;
use Pterodactyl\Models\Backup;
use Pterodactyl\Models\Server;
use Pterodactyl\Models\User;
use Pterodactyl\Services\Backups\DeleteBackupService;
use Pterodactyl\Services\Backups\DownloadLinkService;
use Pterodactyl\Services\Backups\InitiateBackupService;
use Pterodactyl\Services\Kyven\GoogleDriveApi;
use Pterodactyl\Services\Kyven\KyvenLicenseService;
use RuntimeException;
use Symfony\Component\HttpKernel\Exception\TooManyRequestsHttpException;
use Throwable;

class ProcessGoogleDriveBackup implements ShouldQueue
{
    use Dispatchable;
    use InteractsWithQueue;
    use Queueable;
    use SerializesModels;

    // Permit long-running Wings backups without failing after only one hour of polling.
    public int $tries = 2880;
    public int $timeout = 3600;
    public int $backoff = 30;

    public function retryUntil(): \DateTimeInterface
    {
        return now()->addDay();
    }

    public function __construct(public int $backupId)
    {
    }

    public function handle(
        InitiateBackupService $initiate,
        DownloadLinkService $downloadLinks,
        DeleteBackupService $deleteBackup,
        GoogleDriveApi $drive,
        KyvenLicenseService $licenses,
    ): void {
        $lock = Cache::lock('kyven-drive-backup-job:' . $this->backupId, 3900);
        if (!$lock->get()) {
            $this->release(30);
            return;
        }

        try {
            $row = DB::table('kyven_drive_backups')->where('id', $this->backupId)->first();
        if (!$row || in_array($row->status, ['completed', 'expired', 'failed'], true)) {
            return;
        }
        if (is_string($row->drive_file_id) && $row->drive_file_id !== '') {
            $this->finalizeUploadedBackup($row, $deleteBackup, $drive);
            return;
        }

        if (!$drive->configured()) {
            $this->markFailed('Google Drive backups are disabled or the panel OAuth configuration is unavailable.');
            $this->cleanupPanelBackup($row, $deleteBackup);
            return;
        }

        if (!$licenses->isAuthorized()) {
            if ($this->attempts() >= $this->tries) {
                $this->markFailed('The Kyven license was unavailable while this backup was queued.');
                $this->cleanupPanelBackup($row, $deleteBackup);
                return;
            }
            $this->release(300);
            return;
        }

        $server = Server::query()->find($row->server_id);
        $user = User::query()->find($row->user_id);
        $connection = DB::table('kyven_drive_connections')->where('id', $row->connection_id)->first();
        if (!$server || !$user || !$connection || !$connection->refresh_token) {
            $this->markFailed('The server, panel user, or linked Google Drive account is no longer available.');
            $this->cleanupPanelBackup($row, $deleteBackup);
            return;
        }
        if (!is_string($row->google_email) || !is_string($connection->google_email)
            || strtolower($row->google_email) !== strtolower($connection->google_email)) {
            $this->markFailed('The linked Google account changed after this backup was queued. Create a new backup.');
            $this->cleanupPanelBackup($row, $deleteBackup);
            return;
        }
        if (!$user->can('backup.create', $server) || !$user->can('backup.download', $server)) {
            $this->markFailed('The linked panel user no longer has backup create and download permissions.');
            $this->cleanupPanelBackup($row, $deleteBackup);
            return;
        }
        if ((int) $server->backup_limit <= 0) {
            $this->markFailed('The server backup limit is zero. Ask an administrator to increase it.');
            $this->cleanupPanelBackup($row, $deleteBackup);
            return;
        }

        $paths = $this->decodeIgnoredPaths($row->ignored_paths);
        if ($paths === null) {
            $this->markFailed('The saved file and folder selection is invalid. Save the backup settings again.');
            $this->cleanupPanelBackup($row, $deleteBackup);
            return;
        }

        if (!is_string($row->panel_backup_uuid) || $row->panel_backup_uuid === '') {
            try {
                $backup = $initiate->setIgnoredFiles($paths)->handle($server, 'Kyven Google Drive backup ' . now()->toDateTimeString());
            } catch (TooManyBackupsException|TooManyRequestsHttpException $exception) {
                $this->markFailed('The panel backup limit or rate limit was reached. Wait or ask an administrator to increase the backup limit.');
                return;
            } catch (Throwable $exception) {
                Log::warning('Kyven could not start a Pterodactyl backup for Google Drive.', [
                    'drive_backup_id' => $this->backupId,
                    'exception' => $exception::class,
                ]);
                if ($this->attempts() >= $this->tries) {
                    $this->markFailed('Pterodactyl could not start the temporary backup after repeated attempts.');
                    return;
                }
                $this->release(60);
                return;
            }

            DB::table('kyven_drive_backups')->where('id', $this->backupId)->update([
                'panel_backup_uuid' => $backup->uuid,
                'status' => 'processing',
                'updated_at' => now(),
            ]);
            $this->release(30);
            return;
        }

        $backup = Backup::query()
            ->where('server_id', $server->id)
            ->where('uuid', $row->panel_backup_uuid)
            ->first();
        if (!$backup) {
            if ($this->attempts() >= $this->tries) {
                $this->markFailed('The temporary Pterodactyl backup was not found.');
                return;
            }
            $this->release(30);
            return;
        }
        if (!$backup->completed_at) {
            if ($this->attempts() >= $this->tries) {
                $this->markFailed('The temporary Pterodactyl backup did not finish in time.');
                $this->cleanupPanelBackup($row, $deleteBackup);
                return;
            }
            $this->release(30);
            return;
        }
        if (!$backup->is_successful) {
            $this->markFailed('Pterodactyl could not complete the temporary server backup.');
            $this->cleanupModelBackup($backup, $deleteBackup);
            return;
        }

        $directory = storage_path('app/kyven-drive-tmp');
        if (is_link($directory)) {
            throw new RuntimeException('The temporary archive directory is a symbolic link and cannot be used.');
        }
        File::ensureDirectoryExists($directory, 0700, true);
        if (!@chmod($directory, 0700)) {
            throw new RuntimeException('The temporary archive directory could not be secured.');
        }
        $temporaryPath = $directory . DIRECTORY_SEPARATOR . $backup->uuid . '-' . bin2hex(random_bytes(8)) . '.tar.gz';
        try {
            $url = $downloadLinks->handle($backup, $user);
            $response = Http::withOptions(['sink' => $temporaryPath])
                ->connectTimeout(15)
                ->timeout(1800)
                ->get($url);
            if (!$response->successful()) {
                throw new RuntimeException('The temporary archive download failed.');
            }

            $actualSize = filesize($temporaryPath);
            if (!is_int($actualSize) || $actualSize <= 0 || ((int) $backup->bytes > 0 && $actualSize !== (int) $backup->bytes)) {
                throw new RuntimeException('The downloaded temporary archive size did not match the panel backup metadata.');
            }
            $archive = fopen($temporaryPath, 'rb');
            if ($archive === false) {
                throw new RuntimeException('The downloaded temporary archive could not be verified.');
            }
            $gzipMagic = fread($archive, 2);
            fclose($archive);
            if ($gzipMagic !== "\x1f\x8b") {
                throw new RuntimeException('The temporary server backup is not a valid gzip archive.');
            }

            $uploaded = $drive->uploadArchive((int) $connection->id, $temporaryPath, (string) $row->file_name, (string) $backup->uuid);
            DB::table('kyven_drive_backups')->where('id', $this->backupId)->update([
                'drive_file_id' => $uploaded['file_id'],
                'drive_web_view_link' => $uploaded['web_view_link'],
                'file_size' => $uploaded['size'],
                'status' => 'processing',
                'error_message' => null,
                'completed_at' => null,
                'updated_at' => now(),
            ]);

            $uploadedRow = DB::table('kyven_drive_backups')->where('id', $this->backupId)->first();
            if (!$uploadedRow || !is_string($uploadedRow->drive_file_id) || $uploadedRow->drive_file_id === '') {
                throw new RuntimeException('The completed Drive upload could not be recorded by the panel.');
            }
            $this->finalizeUploadedBackup($uploadedRow, $deleteBackup, $drive);
        } catch (Throwable $exception) {
            Log::warning('Kyven Google Drive backup transfer failed.', [
                'drive_backup_id' => $this->backupId,
                'server_id' => $server->id,
                'exception' => $exception::class,
            ]);
            if ($this->attempts() >= $this->tries) {
                $current = DB::table('kyven_drive_backups')->where('id', $this->backupId)->first();
                if ($current && is_string($current->drive_file_id) && $current->drive_file_id !== '') {
                    $this->finishPendingRow($current);
                    return;
                }
                $this->markFailed('Google Drive could not store this backup after repeated attempts. Re-link the account, check Drive quota, and retry.');
                $this->cleanupModelBackup($backup, $deleteBackup);
                return;
            }
            $this->release(60);
        } finally {
            if (is_file($temporaryPath)) {
                @unlink($temporaryPath);
            }
        }
        } finally {
            $lock->release();
        }
    }

    public function failed(Throwable $exception): void
    {
        Log::warning('Kyven Google Drive backup job exhausted its retries.', [
            'drive_backup_id' => $this->backupId,
            'exception' => $exception::class,
        ]);

        $lock = Cache::lock('kyven-drive-backup-job:' . $this->backupId, 3900);
        if (!$lock->get()) {
            return;
        }

        try {
            $row = DB::table('kyven_drive_backups')->where('id', $this->backupId)->first();
            if (!$row || in_array($row->status, ['completed', 'expired', 'failed'], true)) {
                return;
            }
            if (is_string($row->drive_file_id) && $row->drive_file_id !== '') {
                $this->finalizeUploadedBackup($row, app(DeleteBackupService::class), app(GoogleDriveApi::class));
                $this->finishPendingRow($row);
                return;
            }

            $this->markFailed('Google Drive could not store this backup after repeated attempts. Check the linked account and retry.');
            $this->cleanupPanelBackup($row, app(DeleteBackupService::class));
        } catch (Throwable) {
            // Cleanup/finalization can be retried by the panel's orphaned-backup maintenance.
        } finally {
            $lock->release();
        }
    }

    private function finishPendingRow(object $row): void
    {
        DB::table('kyven_drive_backups')
            ->where('id', $row->id)
            ->where('status', 'processing')
            ->whereNotNull('drive_file_id')
            ->update(['updated_at' => now()]);
    }

    private function finalizeUploadedBackup(object $row, DeleteBackupService $deleteBackup, GoogleDriveApi $drive): void
    {
        $this->cleanupPanelBackup($row, $deleteBackup);
        $connection = $row->connection_id
            ? DB::table('kyven_drive_connections')->where('id', $row->connection_id)->first()
            : null;

        if ($connection && $connection->refresh_token && is_string($row->google_email)
            && strtolower((string) $connection->google_email) === strtolower($row->google_email)) {
            try {
                $this->applyRetention(
                    (int) $connection->id,
                    (int) $connection->retention_count,
                    strtolower($row->google_email),
                    (int) $row->id,
                    $drive,
                );
            } catch (Throwable $exception) {
                Log::warning('Kyven Google Drive retention could not be applied.', [
                    'drive_backup_id' => $row->id,
                    'exception' => $exception::class,
                ]);
            }
        }

        DB::table('kyven_drive_backups')
            ->where('id', $row->id)
            ->where('status', 'processing')
            ->whereNotNull('drive_file_id')
            ->update([
                'status' => 'completed',
                'completed_at' => $row->completed_at ?: now(),
                'updated_at' => now(),
            ]);
    }

    private function applyRetention(int $connectionId, int $retentionCount, string $googleEmail, int $currentBackupId, GoogleDriveApi $drive): void
    {
        $old = DB::table('kyven_drive_backups')
            ->where('connection_id', $connectionId)
            ->where('google_email', $googleEmail)
            ->where(function ($query) use ($currentBackupId): void {
                $query->where('status', 'completed')
                    ->orWhere(function ($query) use ($currentBackupId): void {
                        $query->where('id', $currentBackupId)->where('status', 'processing');
                    });
            })
            ->whereNotNull('drive_file_id')
            // The just-uploaded row must sort first even while its completion timestamp
            // is null, otherwise MySQL/PostgreSQL NULL ordering could expire the new file.
            ->orderByRaw('CASE WHEN id = ? THEN 0 ELSE 1 END ASC', [$currentBackupId])
            ->orderByDesc('completed_at')
            ->orderByDesc('id')
            ->skip(max(1, $retentionCount))
            ->take(25)
            ->get();

        foreach ($old as $row) {
            try {
                // Refresh/read the token before taking database row locks. A token refresh
                // can make an external request and update the connection row.
                $token = $drive->accessToken($connectionId);
            } catch (Throwable $exception) {
                Log::warning('Kyven could not refresh Google Drive authorization during retention.', [
                    'drive_backup_id' => $row->id,
                    'exception' => $exception::class,
                ]);
                break;
            }

            try {
                DB::transaction(function () use ($connectionId, $googleEmail, $currentBackupId, $row, $drive, $token): void {
                    // All account mutation flows lock server, then connection. Retention
                    // locks only connection, then backup, and never requests the server lock.
                    $connection = DB::table('kyven_drive_connections')
                        ->where('id', $connectionId)
                        ->lockForUpdate()
                        ->first();
                    if (!$connection || !$connection->refresh_token
                        || strtolower((string) $connection->google_email) !== $googleEmail) {
                        return;
                    }

                    // Recheck the current retention setting under the connection lock so
                    // a concurrent increase cannot cause a file that should be kept to be deleted.
                    $keepIds = DB::table('kyven_drive_backups')
                        ->where('connection_id', $connectionId)
                        ->where('google_email', $googleEmail)
                        ->where(function ($query) use ($currentBackupId): void {
                            $query->where('status', 'completed')
                                ->orWhere(function ($query) use ($currentBackupId): void {
                                    $query->where('id', $currentBackupId)->where('status', 'processing');
                                });
                        })
                        ->whereNotNull('drive_file_id')
                        ->orderByRaw('CASE WHEN id = ? THEN 0 ELSE 1 END ASC', [$currentBackupId])
                        ->orderByDesc('completed_at')
                        ->orderByDesc('id')
                        ->limit(max(1, (int) $connection->retention_count))
                        ->pluck('id');
                    if ($keepIds->contains($row->id)) {
                        return;
                    }

                    $backup = DB::table('kyven_drive_backups')
                        ->where('id', $row->id)
                        ->where('connection_id', $connectionId)
                        ->where('google_email', $googleEmail)
                        ->where('status', 'completed')
                        ->whereNotNull('drive_file_id')
                        ->lockForUpdate()
                        ->first();
                    if (!$backup) {
                        return;
                    }

                    $drive->deleteFileWithToken($token, (string) $backup->drive_file_id);
                    DB::table('kyven_drive_backups')->where('id', $backup->id)->update([
                        'drive_file_id' => null,
                        'drive_web_view_link' => null,
                        'status' => 'expired',
                        'updated_at' => now(),
                    ]);
                }, 3);
            } catch (Throwable $exception) {
                Log::warning('Kyven could not delete an expired Google Drive backup.', [
                    'drive_backup_id' => $row->id,
                    'exception' => $exception::class,
                ]);
            }
        }
    }

    private function cleanupPanelBackup(object $row, DeleteBackupService $deleteBackup): void
    {
        if (!is_string($row->panel_backup_uuid ?? null) || $row->panel_backup_uuid === '') {
            return;
        }

        $backup = Backup::query()
            ->where('server_id', $row->server_id)
            ->where('uuid', $row->panel_backup_uuid)
            ->first();
        if ($backup) {
            $this->cleanupModelBackup($backup, $deleteBackup);
        }
    }

    private function cleanupModelBackup(Backup $backup, DeleteBackupService $deleteBackup): void
    {
        try {
            $deleteBackup->handle($backup);
        } catch (Throwable $exception) {
            Log::warning('Kyven could not remove a temporary Pterodactyl Drive backup.', [
                'panel_backup_uuid' => $backup->uuid,
                'exception' => $exception::class,
            ]);
        }
    }

    private function markFailed(string $message): void
    {
        DB::table('kyven_drive_backups')->where('id', $this->backupId)->update([
            'status' => 'failed',
            'error_message' => $message,
            'completed_at' => now(),
            'updated_at' => now(),
        ]);
    }

    private function decodeIgnoredPaths(mixed $encoded): ?array
    {
        if (!is_string($encoded) || $encoded === '') {
            return [];
        }
        $decoded = json_decode($encoded, true);
        if (!is_array($decoded) || count($decoded) > 100) {
            return null;
        }

        $paths = [];
        foreach ($decoded as $path) {
            if (!is_string($path) || $path === '' || strlen($path) > 255
                || str_contains($path, '\\') || str_starts_with($path, '/') || preg_match('/[\x00-\x1F\x7F*?\[\]!#]/', $path)) {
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
