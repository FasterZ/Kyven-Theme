<?php

namespace Pterodactyl\Http\Controllers\Api\Client\Servers;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Pterodactyl\Http\Controllers\Api\Client\ClientApiController;
use Pterodactyl\Http\Requests\Api\Client\Servers\GetServerRequest;
use Pterodactyl\Jobs\Kyven\ProcessGoogleDriveBackup;
use Pterodactyl\Models\Server;
use Pterodactyl\Services\Kyven\GoogleDriveApi;

class GoogleDriveBackupController extends ClientApiController
{
    public function __construct(private readonly GoogleDriveApi $drive)
    {
        parent::__construct();
    }

    public function index(GetServerRequest $request, Server $server): array
    {
        $this->requirePermission($request, $server, 'backup.read');
        $userId = (int) $request->user()->id;
        $connection = DB::table('kyven_drive_connections')
            ->where('server_id', $server->id)
            ->where('user_id', $userId)
            ->first();

        $rows = $connection
            ? DB::table('kyven_drive_backups')->where('connection_id', $connection->id)->orderByDesc('created_at')->limit(50)->get()
            : collect();

        return [
            'enabled' => $this->drive->enabled(),
            'oauth_configured' => $this->drive->credentialsConfigured(),
            'available' => $this->drive->configured(),
            'queue_ready' => (string) config('queue.default') !== 'sync',
            'account' => $connection && $connection->refresh_token
                ? ['email' => (string) $connection->google_email]
                : null,
            'settings' => $connection ? [
                'auto_enabled' => (bool) $connection->auto_enabled,
                'interval_hours' => (int) $connection->interval_hours,
                'retention_count' => (int) $connection->retention_count,
                'ignored_paths' => $this->decodePaths($connection->ignored_paths),
                'next_run_at' => $connection->next_run_at,
            ] : [
                'auto_enabled' => false,
                'interval_hours' => 24,
                'retention_count' => 10,
                'ignored_paths' => [],
                'next_run_at' => null,
            ],
            'backups' => $rows->map(fn ($row): array => [
                'id' => (int) $row->id,
                'file_name' => (string) $row->file_name,
                'google_email' => is_string($row->google_email) && $row->google_email !== '' ? $row->google_email : null,
                'file_size' => (int) $row->file_size,
                'status' => (string) $row->status,
                'drive_url' => $this->safeDriveUrl($row->drive_web_view_link),
                'created_at' => $row->created_at,
                'completed_at' => $row->completed_at,
                'error_message' => in_array($row->status, ['failed'], true) ? (string) ($row->error_message ?: 'Backup could not be completed.') : null,
            ])->all(),
        ];
    }

    public function connect(GetServerRequest $request, Server $server): array
    {
        $this->requireManagePermission($request, $server);
        abort_unless($this->drive->configured(), 503, 'Google Drive backups are disabled or the panel administrator has not configured OAuth.');

        $nonce = Str::random(48);
        Cache::put('kyven-drive-oauth:' . hash('sha256', $nonce), true, now()->addMinutes(10));
        $payload = json_encode([
            'nonce' => $nonce,
            'server_id' => (int) $server->id,
            'user_id' => (int) $request->user()->id,
            'expires_at' => now()->addMinutes(10)->timestamp,
        ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES);
        $state = Crypt::encryptString($payload);

        return ['authorization_url' => $this->drive->authorizationUrl($state)];
    }

    public function updateSettings(GetServerRequest $request, Server $server): array
    {
        $this->requireManagePermission($request, $server);
        abort_unless($this->drive->enabled(), 404, 'Google Drive backups are disabled by the panel administrator.');
        $connection = $this->connectionFor($request, $server);
        abort_unless($connection && $connection->refresh_token, 409, 'Link a Google Drive account before saving backup settings.');

        $values = $request->validate([
            'auto_enabled' => ['required', 'boolean'],
            'interval_hours' => ['required', 'integer', 'min:1', 'max:168'],
            'retention_count' => ['required', 'integer', 'min:1', 'max:100'],
            'ignored_paths' => ['present', 'array', 'max:100'],
            'ignored_paths.*' => ['required', 'string', 'max:255'],
        ]);
        $paths = $this->normalizeIgnoredPaths($values['ignored_paths']);
        $autoEnabled = (bool) $values['auto_enabled'];
        abort_unless(!$autoEnabled || $this->drive->configured(), 503, 'Google Drive backups are disabled or OAuth credentials are not configured by the panel administrator.');
        abort_unless(!$autoEnabled || (string) config('queue.default') !== 'sync', 503, 'Automatic Drive backups require an asynchronous queue connection and running worker.');
        $interval = (int) $values['interval_hours'];

        DB::transaction(function () use ($request, $server, $connection, $autoEnabled, $interval, $values, $paths): void {
            Server::query()->whereKey($server->id)->lockForUpdate()->first();
            $lockedConnection = DB::table('kyven_drive_connections')
                ->where('id', $connection->id)
                ->where('server_id', $server->id)
                ->where('user_id', $request->user()->id)
                ->lockForUpdate()
                ->first();
            abort_unless($lockedConnection && $lockedConnection->refresh_token, 409, 'Link a Google Drive account before saving backup settings.');

            DB::table('kyven_drive_connections')->where('id', $lockedConnection->id)->update([
                'auto_enabled' => $autoEnabled,
                'interval_hours' => $interval,
                'retention_count' => (int) $values['retention_count'],
                'ignored_paths' => json_encode($paths, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES),
                'next_run_at' => $autoEnabled ? now()->addHours($interval) : null,
                'updated_at' => now(),
            ]);
        }, 3);

        return ['message' => 'Google Drive backup settings saved.'];
    }

    public function store(GetServerRequest $request, Server $server): array
    {
        $this->requireManagePermission($request, $server);
        abort_unless($this->drive->configured(), 503, 'Google Drive backups are disabled or OAuth credentials are not configured by the panel administrator.');
        abort_unless((string) config('queue.default') !== 'sync', 503, 'Drive backups require an asynchronous queue connection and running worker.');
        abort_unless((int) $server->backup_limit > 0, 409, 'This server has a backup limit of zero. Ask an administrator to increase it before creating a Drive backup.');

        $connection = $this->connectionFor($request, $server);
        abort_unless($connection && $connection->refresh_token, 409, 'Link a Google Drive account before creating a backup.');
        $connectionId = (int) $connection->id;
        $userId = (int) $request->user()->id;
        $fileName = sprintf('Kyven-%s-%s.tar.gz', $server->uuidShort, now()->format('Ymd-His'));

        $id = DB::transaction(function () use ($server, $connectionId, $userId, $fileName): int {
            // All server-scoped operations lock server first, then the linked account.
            $lockedServer = Server::query()->whereKey($server->id)->lockForUpdate()->first();
            abort_unless($lockedServer, 404, 'Server not found.');
            abort_unless((int) $lockedServer->backup_limit > 0, 409, 'This server has a backup limit of zero. Ask an administrator to increase it before creating a Drive backup.');

            $connection = DB::table('kyven_drive_connections')
                ->where('id', $connectionId)
                ->where('server_id', $server->id)
                ->where('user_id', $userId)
                ->lockForUpdate()
                ->first();
            abort_unless($connection && $connection->refresh_token, 409, 'Link a Google Drive account before creating a backup.');

            $paths = $this->decodePathsStrict($connection->ignored_paths);
            abort_unless($paths !== null, 409, 'The saved backup exclusions are invalid. Save the Drive settings again before retrying.');
            $paths = $this->normalizeIgnoredPaths($paths);

            $active = DB::table('kyven_drive_backups')
                ->where('server_id', $server->id)
                ->whereIn('status', ['queued', 'processing'])
                ->exists();
            abort_if($active, 409, 'A Google Drive backup is already running for this server.');

            return (int) DB::table('kyven_drive_backups')->insertGetId([
                'server_id' => $server->id,
                'user_id' => $userId,
                'connection_id' => $connection->id,
                'google_email' => strtolower((string) $connection->google_email),
                'file_name' => $fileName,
                'status' => 'queued',
                'ignored_paths' => json_encode($paths, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }, 3);

        try {
            ProcessGoogleDriveBackup::dispatch($id);
        } catch (\Throwable $exception) {
            DB::table('kyven_drive_backups')->where('id', $id)->update([
                'status' => 'failed',
                'error_message' => 'The panel queue could not accept this backup. Check the queue connection and worker configuration.',
                'completed_at' => now(),
                'updated_at' => now(),
            ]);
            Log::warning('Kyven Google Drive backup could not be queued.', ['drive_backup_id' => $id, 'exception' => $exception::class]);
            abort(503, 'The panel queue could not accept this Drive backup. Check the queue connection and worker configuration.');
        }

        return ['id' => $id, 'status' => 'queued', 'message' => 'Google Drive backup queued.'];
    }

    public function disconnect(GetServerRequest $request, Server $server): array
    {
        $this->requireManagePermission($request, $server);
        $connection = $this->connectionFor($request, $server);
        if ($connection) {
            DB::transaction(function () use ($request, $server, $connection): void {
                Server::query()->whereKey($server->id)->lockForUpdate()->first();
                $lockedConnection = DB::table('kyven_drive_connections')
                    ->where('id', $connection->id)
                    ->where('server_id', $server->id)
                    ->where('user_id', $request->user()->id)
                    ->lockForUpdate()
                    ->first();
                if (!$lockedConnection) {
                    return;
                }

                $activeBackup = DB::table('kyven_drive_backups')
                    ->where('connection_id', $lockedConnection->id)
                    ->whereIn('status', ['queued', 'processing'])
                    ->exists();
                abort_if($activeBackup, 409, 'Wait for the active Google Drive backup to finish before disconnecting this account.');

                DB::table('kyven_drive_connections')->where('id', $lockedConnection->id)->update([
                    'access_token' => null,
                    'refresh_token' => null,
                    'token_expires_at' => null,
                    'folder_id' => null,
                    'auto_enabled' => false,
                    'next_run_at' => null,
                    'updated_at' => now(),
                ]);
            }, 3);
        }

        return ['message' => 'Google Drive account disconnected. Existing backups in Drive were not deleted.'];
    }

    private function requireManagePermission(GetServerRequest $request, Server $server): void
    {
        $this->requirePermission($request, $server, 'backup.create');
        $this->requirePermission($request, $server, 'backup.download');
    }

    private function requirePermission(GetServerRequest $request, Server $server, string $permission): void
    {
        abort_unless($request->user()->can($permission, $server), 403, 'You do not have permission to manage Google Drive backups for this server.');
    }

    private function connectionFor(GetServerRequest $request, Server $server): ?object
    {
        return DB::table('kyven_drive_connections')
            ->where('server_id', $server->id)
            ->where('user_id', $request->user()->id)
            ->first();
    }

    private function decodePaths(mixed $encoded): array
    {
        return $this->decodePathsStrict($encoded) ?? [];
    }

    private function decodePathsStrict(mixed $encoded): ?array
    {
        if ($encoded === null || $encoded === '') {
            return [];
        }
        if (!is_string($encoded)) {
            return null;
        }

        $paths = json_decode($encoded, true);
        if (!is_array($paths) || count($paths) > 100) {
            return null;
        }
        foreach ($paths as $path) {
            if (!is_string($path)) {
                return null;
            }
        }

        return array_values($paths);
    }

    private function normalizeIgnoredPaths(array $paths): array
    {
        $normalized = [];
        foreach ($paths as $path) {
            abort_unless($path !== ''
                && trim($path) !== ''
                && !str_contains($path, '\\')
                && !str_starts_with($path, '/')
                && !preg_match('/[\x00-\x1F\x7F]/', $path)
                && !preg_match('/[*?\[\]!#]/', $path), 422, 'Choose a file or folder path without wildcard or control characters.');

            $segments = explode('/', $path);
            abort_unless(count($segments) <= 32 && !in_array('', $segments, true)
                && !in_array('.', $segments, true) && !in_array('..', $segments, true), 422, 'The selected file or folder path is invalid.');
            $normalized[] = $path;
        }

        return array_values(array_unique($normalized));
    }

    private function safeDriveUrl(mixed $url): ?string
    {
        if (!is_string($url) || filter_var($url, FILTER_VALIDATE_URL) === false) {
            return null;
        }

        $host = strtolower((string) parse_url($url, PHP_URL_HOST));
        return in_array($host, ['drive.google.com', 'docs.google.com'], true) && parse_url($url, PHP_URL_SCHEME) === 'https'
            ? $url
            : null;
    }
}
