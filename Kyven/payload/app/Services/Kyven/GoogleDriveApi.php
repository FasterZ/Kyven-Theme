<?php

namespace Pterodactyl\Services\Kyven;

use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use RuntimeException;
use Throwable;

/** Minimal Drive v3 OAuth and resumable-upload client; no Google SDK is required. */
class GoogleDriveApi
{
    private const AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
    private const TOKEN_URL = 'https://oauth2.googleapis.com/token';
    private const USERINFO_URL = 'https://www.googleapis.com/oauth2/v2/userinfo';
    private const DRIVE_API = 'https://www.googleapis.com/drive/v3';
    private const DRIVE_UPLOAD_API = 'https://www.googleapis.com/upload/drive/v3';
    private const FOLDER_MIME = 'application/vnd.google-apps.folder';
    private const CHUNK_SIZE = 8388608; // 8 MiB, a multiple of Google's 256 KiB resumable-upload unit.

    public function enabled(): bool
    {
        return (bool) config('kyven_addons.enabled', true)
            && (bool) config('kyven_addons.google_drive.enabled', true);
    }

    public function credentialsConfigured(): bool
    {
        return trim((string) config('kyven_addons.google_drive.client_id', '')) !== ''
            && trim((string) config('kyven_addons.google_drive.client_secret', '')) !== '';
    }

    public function configured(): bool
    {
        return $this->enabled() && $this->credentialsConfigured();
    }

    public function redirectUri(): string
    {
        $configured = trim((string) config('kyven_addons.google_drive.redirect_uri', ''));

        return $configured !== '' ? $configured : route('kyven.drive.oauth.callback');
    }

    public function authorizationUrl(string $state): string
    {
        abort_unless($this->configured(), 503, 'Google Drive OAuth has not been configured by the panel administrator.');

        $query = http_build_query([
            'client_id' => trim((string) config('kyven_addons.google_drive.client_id')),
            'redirect_uri' => $this->redirectUri(),
            'response_type' => 'code',
            'scope' => 'openid email https://www.googleapis.com/auth/drive.file',
            'access_type' => 'offline',
            'include_granted_scopes' => 'true',
            'prompt' => 'consent',
            'state' => $state,
        ], '', '&', PHP_QUERY_RFC3986);

        return self::AUTH_URL . '?' . $query;
    }

    public function exchangeCode(string $code): array
    {
        abort_unless($this->configured(), 503, 'Google Drive OAuth has not been configured by the panel administrator.');
        $response = Http::asForm()->acceptJson()->connectTimeout(8)->timeout(20)->post(self::TOKEN_URL, [
            'client_id' => trim((string) config('kyven_addons.google_drive.client_id')),
            'client_secret' => trim((string) config('kyven_addons.google_drive.client_secret')),
            'code' => $code,
            'grant_type' => 'authorization_code',
            'redirect_uri' => $this->redirectUri(),
        ]);

        $data = $response->json();
        if (!$response->successful() || !is_array($data) || !is_string($data['access_token'] ?? null)) {
            Log::warning('Kyven Google Drive OAuth code exchange failed.', ['status' => $response->status()]);
            throw new RuntimeException('Google could not complete the Drive account link. Check the OAuth client and redirect URI.');
        }

        return $data;
    }

    public function verifiedEmail(string $accessToken): string
    {
        $response = Http::withToken($accessToken)->acceptJson()->connectTimeout(8)->timeout(15)->get(self::USERINFO_URL);
        $data = $response->json();
        $email = is_array($data) && is_string($data['email'] ?? null) ? trim($data['email']) : '';
        $verified = is_array($data) && (bool) ($data['verified_email'] ?? false);
        if (!$response->successful() || !$verified || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            throw new RuntimeException('Google did not return a verified account email.');
        }

        return $email;
    }

    /** Return a valid access token, refreshing and persisting it when necessary. */
    public function accessToken(int $connectionId): string
    {
        abort_unless($this->configured(), 503, 'Google Drive OAuth credentials are not configured by the panel administrator.');
        $connection = DB::table('kyven_drive_connections')->where('id', $connectionId)->first();
        abort_unless($connection && is_string($connection->refresh_token) && $connection->refresh_token !== '', 409, 'Link a Google Drive account again before running this backup.');

        try {
            $accessToken = is_string($connection->access_token) && $connection->access_token !== ''
                ? Crypt::decryptString($connection->access_token)
                : '';
            if ($accessToken !== '' && $connection->token_expires_at && now()->addMinutes(2)->lt($connection->token_expires_at)) {
                return $accessToken;
            }
        } catch (Throwable) {
            $accessToken = '';
        }

        try {
            $refreshToken = Crypt::decryptString($connection->refresh_token);
        } catch (Throwable) {
            throw new RuntimeException('The saved Google Drive credential could not be decrypted. Re-link the account after checking the panel APP_KEY.');
        }

        $response = Http::asForm()->acceptJson()->connectTimeout(8)->timeout(20)->post(self::TOKEN_URL, [
            'client_id' => trim((string) config('kyven_addons.google_drive.client_id')),
            'client_secret' => trim((string) config('kyven_addons.google_drive.client_secret')),
            'refresh_token' => $refreshToken,
            'grant_type' => 'refresh_token',
        ]);
        $data = $response->json();
        if (!$response->successful() || !is_array($data) || !is_string($data['access_token'] ?? null)) {
            Log::warning('Kyven Google Drive access-token refresh failed.', ['status' => $response->status()]);
            throw new RuntimeException('Google Drive authorization expired or was revoked. Re-link the account and retry.');
        }

        $accessToken = $data['access_token'];
        DB::table('kyven_drive_connections')->where('id', $connectionId)->update([
            'access_token' => Crypt::encryptString($accessToken),
            'token_expires_at' => now()->addSeconds(max(60, (int) ($data['expires_in'] ?? 3600))),
            'updated_at' => now(),
        ]);

        return $accessToken;
    }

    /** Find or idempotently upload an archive in the private application-owned Drive folder. */
    public function uploadArchive(int $connectionId, string $localPath, string $fileName, string $backupUuid): array
    {
        abort_unless(is_file($localPath) && is_readable($localPath), 500, 'The temporary backup archive is unavailable.');
        abort_unless((bool) preg_match('/^[0-9a-f-]{36}$/i', $backupUuid), 422, 'The temporary panel backup identifier is invalid.');
        $size = filesize($localPath);
        abort_unless(is_int($size) && $size > 0 && $size <= 5_000_000_000_000, 413, 'The archive is empty or exceeds Google Drive file limits.');
        abort_unless(basename($fileName) === $fileName && !str_contains($fileName, "\n") && !str_contains($fileName, "\r"), 422, 'The backup file name is invalid.');

        $token = $this->accessToken($connectionId);
        $folderId = $this->folderId($connectionId, $token);
        $existing = Http::withToken($token)->acceptJson()->connectTimeout(8)->timeout(15)->get(self::DRIVE_API . '/files', [
            'q' => "appProperties has { key = 'kyvenPanelBackupUuid' and value = '" . $backupUuid . "' } and trashed = false",
            'pageSize' => 1,
            'spaces' => 'drive',
            'fields' => 'files(id,name,webViewLink)',
        ]);
        $existingData = $existing->json();
        if (!$existing->successful() || !is_array($existingData)) {
            Log::warning('Kyven Google Drive could not check for an existing upload.', ['status' => $existing->status()]);
            throw new RuntimeException('Google Drive could not verify whether this backup was already uploaded. Retry the backup.');
        }
        $existingFileId = is_string($existingData['files'][0]['id'] ?? null) ? $existingData['files'][0]['id'] : '';
        if ($existingFileId !== '') {
            $existingLink = is_string($existingData['files'][0]['webViewLink'] ?? null) ? $existingData['files'][0]['webViewLink'] : null;
            if (!$existingLink) {
                $metadata = Http::withToken($token)->acceptJson()->connectTimeout(8)->timeout(15)->get(
                    self::DRIVE_API . '/files/' . rawurlencode($existingFileId),
                    ['fields' => 'id,name,webViewLink,size,createdTime'],
                );
                $metadataJson = $metadata->json();
                if ($metadata->successful() && is_array($metadataJson) && is_string($metadataJson['webViewLink'] ?? null)) {
                    $existingLink = $metadataJson['webViewLink'];
                }
            }

            return ['file_id' => $existingFileId, 'web_view_link' => $existingLink, 'size' => $size];
        }

        $init = Http::withToken($token)
            ->asJson()
            ->acceptJson()
            ->withHeaders([
                'X-Upload-Content-Type' => 'application/gzip',
                'X-Upload-Content-Length' => (string) $size,
            ])
            ->connectTimeout(8)
            ->timeout(30)
            ->post(self::DRIVE_UPLOAD_API . '/files?uploadType=resumable&fields=id,name,webViewLink,size,createdTime', [
                'name' => $fileName,
                'mimeType' => 'application/gzip',
                'parents' => [$folderId],
                'appProperties' => ['kyvenPanelBackupUuid' => $backupUuid],
            ]);

        $uploadUrl = $init->header('Location');
        $uploadHost = is_string($uploadUrl) ? strtolower((string) parse_url($uploadUrl, PHP_URL_HOST)) : '';
        $uploadPath = is_string($uploadUrl) ? (string) parse_url($uploadUrl, PHP_URL_PATH) : '';
        if (!$init->successful() || !is_string($uploadUrl)
            || parse_url($uploadUrl, PHP_URL_SCHEME) !== 'https'
            || $uploadHost !== 'www.googleapis.com'
            || !str_starts_with($uploadPath, '/upload/drive/v3/')) {
            Log::warning('Kyven Google Drive resumable upload could not be started.', ['status' => $init->status()]);
            throw new RuntimeException('Google Drive could not start the backup upload. Check the linked account and Drive quota.');
        }

        $handle = fopen($localPath, 'rb');
        if ($handle === false) {
            throw new RuntimeException('The temporary backup archive could not be opened.');
        }

        $offset = 0;
        $lastResponse = null;
        $tokenCheckedAt = microtime(true);
        try {
            while (!feof($handle)) {
                $chunk = fread($handle, self::CHUNK_SIZE);
                if ($chunk === false) {
                    throw new RuntimeException('The temporary backup archive could not be read.');
                }
                if ($chunk === '') {
                    break;
                }

                $length = strlen($chunk);
                $end = $offset + $length - 1;
                // An archive can take longer than a Google access-token lifetime. Check
                // for a refresh once per minute rather than querying the token row per chunk.
                if (microtime(true) - $tokenCheckedAt >= 60) {
                    $token = $this->accessToken($connectionId);
                    $tokenCheckedAt = microtime(true);
                }
                $lastResponse = Http::withToken($token)
                    ->withHeaders([
                        'Content-Type' => 'application/gzip',
                        'Content-Length' => (string) $length,
                        'Content-Range' => sprintf('bytes %d-%d/%d', $offset, $end, $size),
                    ])
                    ->withOptions(['allow_redirects' => false])
                    ->connectTimeout(8)
                    ->timeout(180)
                    ->send('PUT', $uploadUrl, ['body' => $chunk]);

                if ($lastResponse->status() !== 308 && !$lastResponse->successful()) {
                    Log::warning('Kyven Google Drive rejected a backup upload chunk.', ['status' => $lastResponse->status()]);
                    throw new RuntimeException('Google Drive rejected the backup upload. Check the linked account and available Drive quota.');
                }
                $offset += $length;
            }
        } finally {
            fclose($handle);
        }

        if ($offset !== $size || !$lastResponse || !$lastResponse->successful()) {
            throw new RuntimeException('Google Drive did not finish the backup upload. Retry the backup.');
        }

        $uploaded = $lastResponse->json();
        $fileId = is_array($uploaded) && is_string($uploaded['id'] ?? null) ? $uploaded['id'] : '';
        if ($fileId === '') {
            throw new RuntimeException('Google Drive completed the upload without returning a file ID.');
        }

        $viewLink = is_array($uploaded) && is_string($uploaded['webViewLink'] ?? null) ? $uploaded['webViewLink'] : null;
        if (!$viewLink) {
            $metadata = Http::withToken($this->accessToken($connectionId))->acceptJson()->connectTimeout(8)->timeout(15)->get(
                self::DRIVE_API . '/files/' . rawurlencode($fileId),
                ['fields' => 'id,name,webViewLink,size,createdTime'],
            );
            $metadataJson = $metadata->json();
            if ($metadata->successful() && is_array($metadataJson) && is_string($metadataJson['webViewLink'] ?? null)) {
                $viewLink = $metadataJson['webViewLink'];
            }
        }

        return ['file_id' => $fileId, 'web_view_link' => $viewLink, 'size' => $size];
    }

    public function deleteFile(int $connectionId, string $fileId): void
    {
        $this->deleteFileWithToken($this->accessToken($connectionId), $fileId);
    }

    /** Delete using a token checked before the caller begins its database transaction. */
    public function deleteFileWithToken(string $accessToken, string $fileId): void
    {
        abort_unless($accessToken !== '', 500, 'A Google Drive access token is unavailable.');
        abort_unless($fileId !== '' && strlen($fileId) <= 255, 422, 'The saved Google Drive file ID is invalid.');
        $response = Http::withToken($accessToken)->connectTimeout(8)->timeout(20)->delete(
            self::DRIVE_API . '/files/' . rawurlencode($fileId),
        );

        if ($response->status() === 404 || $response->status() === 410) {
            return;
        }
        if (!$response->successful()) {
            Log::warning('Kyven Google Drive could not delete a retained backup.', ['status' => $response->status()]);
            throw new RuntimeException('Google Drive could not delete an expired backup. Check the linked account.');
        }
    }

    private function folderId(int $connectionId, string $token): string
    {
        $connection = DB::table('kyven_drive_connections')->where('id', $connectionId)->first();
        abort_unless($connection, 404, 'Google Drive account connection not found.');

        if (is_string($connection->folder_id) && $connection->folder_id !== '') {
            $existing = Http::withToken($token)->acceptJson()->connectTimeout(8)->timeout(15)->get(
                self::DRIVE_API . '/files/' . rawurlencode($connection->folder_id),
                ['fields' => 'id,mimeType,trashed'],
            );
            $data = $existing->json();
            if ($existing->successful() && is_array($data) && ($data['mimeType'] ?? null) === self::FOLDER_MIME && !($data['trashed'] ?? false)) {
                return $connection->folder_id;
            }
            if ($existing->status() !== 404 && $existing->successful() === false) {
                Log::warning('Kyven Google Drive backup folder could not be read.', ['status' => $existing->status()]);
                throw new RuntimeException('Google Drive could not access the Kyven Backups folder. Re-link the account or check its Drive permissions.');
            }
        }

        $query = "name = 'Kyven Backups' and mimeType = '" . self::FOLDER_MIME . "' and trashed = false";
        $listed = Http::withToken($token)->acceptJson()->connectTimeout(8)->timeout(15)->get(self::DRIVE_API . '/files', [
            'q' => $query,
            'pageSize' => 1,
            'spaces' => 'drive',
            'fields' => 'files(id,name,mimeType)',
            'orderBy' => 'name',
        ]);
        $listedData = $listed->json();
        if (!$listed->successful() || !is_array($listedData)) {
            Log::warning('Kyven Google Drive backup folder listing failed.', ['status' => $listed->status()]);
            throw new RuntimeException('Google Drive could not locate the Kyven Backups folder. Check the linked account.');
        }

        $folderId = is_string($listedData['files'][0]['id'] ?? null) ? $listedData['files'][0]['id'] : '';
        if ($folderId === '') {
            $created = Http::withToken($token)->asJson()->acceptJson()->connectTimeout(8)->timeout(20)->post(self::DRIVE_API . '/files?fields=id,name,mimeType', [
                'name' => 'Kyven Backups',
                'mimeType' => self::FOLDER_MIME,
            ]);
            $createdData = $created->json();
            if (!$created->successful() || !is_array($createdData) || !is_string($createdData['id'] ?? null)) {
                Log::warning('Kyven Google Drive backup folder creation failed.', ['status' => $created->status()]);
                throw new RuntimeException('Google Drive could not create the Kyven Backups folder. Check the linked account and Drive quota.');
            }
            $folderId = $createdData['id'];
        }

        DB::table('kyven_drive_connections')->where('id', $connectionId)->update([
            'folder_id' => $folderId,
            'updated_at' => now(),
        ]);

        return $folderId;
    }
}
