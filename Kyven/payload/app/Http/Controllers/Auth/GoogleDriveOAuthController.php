<?php

namespace Pterodactyl\Http\Controllers\Auth;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Pterodactyl\Http\Controllers\Controller;
use Pterodactyl\Models\Server;
use Pterodactyl\Models\User;
use Pterodactyl\Services\Kyven\GoogleDriveApi;
use Pterodactyl\Services\Kyven\KyvenLicenseService;
use Throwable;

class GoogleDriveOAuthController extends Controller
{
    public function callback(Request $request, GoogleDriveApi $drive, KyvenLicenseService $licenses): RedirectResponse
    {
        $state = $request->query('state');
        if (!is_string($state) || strlen($state) > 4096) {
            return redirect('/?kyvenDrive=error');
        }

        try {
            $decoded = json_decode(Crypt::decryptString($state), true, 512, JSON_THROW_ON_ERROR);
        } catch (Throwable) {
            return redirect('/?kyvenDrive=error');
        }

        if (!is_array($decoded)
            || !is_string($decoded['nonce'] ?? null)
            || !is_numeric($decoded['server_id'] ?? null)
            || !is_numeric($decoded['user_id'] ?? null)) {
            return redirect('/?kyvenDrive=error');
        }

        $nonce = $decoded['nonce'];
        $cacheKey = 'kyven-drive-oauth:' . hash('sha256', $nonce);
        if (!Cache::pull($cacheKey) || (int) ($decoded['expires_at'] ?? 0) < now()->timestamp) {
            return redirect('/?kyvenDrive=expired');
        }

        $server = Server::query()->find((int) $decoded['server_id']);
        $user = User::query()->find((int) $decoded['user_id']);
        if (!$server || !$user) {
            return redirect('/?kyvenDrive=error');
        }

        $destination = url('/server/' . $server->uuidShort . '/backups');
        $finish = static fn (string $status): RedirectResponse => redirect()->to($destination . '?kyvenDrive=' . rawurlencode($status));

        if ($request->query('error')) {
            return $finish('cancelled');
        }
        $code = $request->query('code');
        if (!is_string($code) || $code === '' || strlen($code) > 4096) {
            return $finish('error');
        }
        if (!$licenses->isAuthorized()) {
            return $finish('license');
        }
        if (!$user->can('backup.create', $server) || !$user->can('backup.download', $server)) {
            return $finish('permission');
        }

        try {
            $tokens = $drive->exchangeCode($code);
            $accessToken = $tokens['access_token'];
            $email = $drive->verifiedEmail($accessToken);
            $result = DB::transaction(function () use ($server, $user, $tokens, $accessToken, $email): string {
                // Serialize account changes against scheduled/manual requests and disconnects.
                if (!Server::query()->whereKey($server->id)->lockForUpdate()->first()) {
                    return 'error';
                }
                $currentUser = User::query()->find($user->id);
                if (!$currentUser || !$currentUser->can('backup.create', $server) || !$currentUser->can('backup.download', $server)) {
                    return 'permission';
                }

                $existing = DB::table('kyven_drive_connections')
                    ->where('server_id', $server->id)
                    ->where('user_id', $currentUser->id)
                    ->lockForUpdate()
                    ->first();
                $sameAccount = $existing && strtolower((string) $existing->google_email) === strtolower($email);
                if ($existing && !$sameAccount && DB::table('kyven_drive_backups')
                    ->where('connection_id', $existing->id)
                    ->whereIn('status', ['queued', 'processing'])
                    ->exists()) {
                    return 'busy';
                }

                $refreshToken = is_string($tokens['refresh_token'] ?? null) ? trim($tokens['refresh_token']) : '';
                if ($refreshToken === '') {
                    if (!$sameAccount || !is_string($existing->refresh_token ?? null) || $existing->refresh_token === '') {
                        return 'refresh';
                    }
                    // Google may omit a new refresh token for an already-consented account.
                    $encryptedRefreshToken = $existing->refresh_token;
                } else {
                    $encryptedRefreshToken = Crypt::encryptString($refreshToken);
                }

                $values = [
                    'google_email' => strtolower($email),
                    'access_token' => Crypt::encryptString($accessToken),
                    'refresh_token' => $encryptedRefreshToken,
                    'token_expires_at' => now()->addSeconds(max(60, (int) ($tokens['expires_in'] ?? 3600))),
                    'folder_id' => $sameAccount ? ($existing->folder_id ?? null) : null,
                    'updated_at' => now(),
                ];
                if (!$existing) {
                    $values += [
                        'server_id' => $server->id,
                        'user_id' => $currentUser->id,
                        'auto_enabled' => false,
                        'interval_hours' => 24,
                        'retention_count' => 10,
                        'ignored_paths' => '[]',
                        'created_at' => now(),
                    ];
                }

                DB::table('kyven_drive_connections')->updateOrInsert(
                    ['server_id' => $server->id, 'user_id' => $currentUser->id],
                    $values,
                );

                return 'connected';
            }, 3);

            return $finish($result);
        } catch (Throwable $exception) {
            Log::warning('Kyven Google Drive OAuth callback failed.', [
                'server_id' => $server->id,
                'exception' => $exception::class,
            ]);

            return $finish('error');
        }
    }
}
