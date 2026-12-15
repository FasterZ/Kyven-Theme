<?php

namespace Pterodactyl\Services\Kyven;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Pterodactyl\Models\Server;
use Throwable;

class CloudflareDnsService
{
    private const API = 'https://api.cloudflare.com/client/v4';

    public function domain(): string
    {
        return strtolower(trim((string) config('kyven_addons.subdomains.domain', ''), '.'));
    }

    public function configured(): bool
    {
        $zone = (string) config('kyven_addons.subdomains.zone_id', '');
        $token = (string) config('kyven_addons.subdomains.api_token', '');

        return (bool) config('kyven_addons.enabled')
            && (bool) config('kyven_addons.subdomains.enabled')
            && $token !== ''
            && preg_match('/\A[a-f0-9]{32}\z/i', $zone) === 1
            && $this->validHostname($this->domain());
    }

    /** Non-secret status safe to return to the browser. */
    public function publicSettings(): array
    {
        return [
            'enabled' => $this->configured(),
            'domain' => $this->domain(),
        ];
    }

    /** Create DNS records only; the caller persists their IDs after this succeeds. */
    public function provision(Server $server, string $label): array
    {
        abort_unless($this->configured(), 503, 'The Kyven subdomain service is not configured yet.');
        abort_unless(preg_match('/\A[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\z/', $label) === 1, 422, 'Use a lowercase label containing letters, numbers, or interior hyphens.');

        $allocation = $server->allocation;
        abort_unless($allocation && (int) $allocation->port >= 1 && (int) $allocation->port <= 65535, 422, 'This server has no usable primary allocation.');

        $domain = $this->domain();
        $hostname = $label . '.' . $domain;
        abort_unless(strlen($hostname) <= 253 && $this->validHostname($hostname), 422, 'The requested hostname is invalid.');

        $rawTarget = trim((string) ($allocation->ip_alias ?: $allocation->ip), '.');
        if (filter_var($rawTarget, FILTER_VALIDATE_IP)) {
            $type = filter_var($rawTarget, FILTER_VALIDATE_IP, FILTER_FLAG_IPV6) ? 'AAAA' : 'A';
            $target = $rawTarget;
        } else {
            abort_unless($this->validHostname($rawTarget) && strtolower($rawTarget) !== $hostname, 422, 'The primary allocation needs a public IP address or a valid IP alias.');
            $type = 'CNAME';
            $target = strtolower($rawTarget);
        }

        $zoneId = (string) config('kyven_addons.subdomains.zone_id');
        $zone = $this->api('GET', '/zones/' . rawurlencode($zoneId));
        $zoneName = strtolower(trim((string) ($zone['name'] ?? ''), '.'));
        abort_unless($zoneName !== '' && ($domain === $zoneName || str_ends_with($domain, '.' . $zoneName)), 500, 'The configured Kyven DNS domain is not inside the selected Cloudflare zone.');

        $recordsPath = '/zones/' . rawurlencode($zoneId) . '/dns_records';
        $existing = $this->api('GET', $recordsPath, ['name' => $hostname]);
        abort_if(count($existing) > 0, 409, 'That hostname already has a DNS record. Choose another label or remove the existing record first.');

        $record = $this->api('POST', $recordsPath, [], [
            'type' => $type,
            'name' => $hostname,
            'content' => $target,
            'ttl' => $this->ttl(),
            // Minecraft traffic must be DNS-only; Cloudflare's HTTP proxy is not a game proxy.
            'proxied' => false,
            'comment' => 'Kyven managed server ' . $server->uuid,
        ]);
        $recordId = (string) ($record['id'] ?? '');
        abort_if($recordId === '', 502, 'Cloudflare did not return the created DNS record ID.');

        $srvId = null;
        $port = (int) $allocation->port;
        if ($port !== 25565) {
            $srvName = '_minecraft._tcp.' . $hostname;
            try {
                $existingSrv = $this->api('GET', $recordsPath, ['type' => 'SRV', 'name' => $srvName]);
                abort_if(count($existingSrv) > 0, 409, 'An SRV record already exists for this hostname. Remove it or choose another label.');
                $srv = $this->api('POST', $recordsPath, [], [
                    'type' => 'SRV',
                    'name' => $srvName,
                    'ttl' => $this->ttl(),
                    'data' => [
                        'priority' => 0,
                        'weight' => 0,
                        'port' => $port,
                        'target' => $hostname,
                    ],
                    'comment' => 'Kyven managed server ' . $server->uuid,
                ]);
                $srvId = (string) ($srv['id'] ?? '');
                abort_if($srvId === '', 502, 'Cloudflare did not return the created SRV record ID.');
            } catch (Throwable $exception) {
                $this->deleteRecordId($recordId, $zoneId);
                throw $exception;
            }
        }

        return [
            'label' => $label,
            'hostname' => $hostname,
            'zone_id' => $zoneId,
            'target' => $target,
            'port' => $port,
            'dns_record_id' => $recordId,
            'srv_record_id' => $srvId,
        ];
    }

    public function deleteProvisioned(array|object $records): void
    {
        $read = static fn (string $key): mixed => is_array($records) ? ($records[$key] ?? null) : ($records->{$key} ?? null);
        $zoneId = is_string($read('zone_id')) ? $read('zone_id') : null;
        $this->deleteRecordId((string) ($read('dns_record_id') ?? ''), $zoneId);
        $this->deleteRecordId((string) ($read('srv_record_id') ?? ''), $zoneId);
    }

    public function deleteServerRecords(Server $server): void
    {
        $rows = DB::table('kyven_subdomains')->where('server_id', $server->id)->get();
        foreach ($rows as $row) {
            try {
                $this->deleteProvisioned($row);
                DB::table('kyven_subdomains')->where('id', $row->id)->delete();
            } catch (Throwable $exception) {
                Log::warning('Kyven could not remove a Cloudflare DNS record while deleting a server.', [
                    'server_id' => $server->id,
                    'hostname' => $row->hostname,
                    'exception' => $exception::class,
                ]);
            }
        }
    }

    /** Verify the stored token can read the configured zone and that the domain belongs to it. */
    public function testConfiguration(): array
    {
        $zoneId = (string) config('kyven_addons.subdomains.zone_id', '');
        $domain = $this->domain();
        $token = (string) config('kyven_addons.subdomains.api_token', '');
        abort_unless(
            preg_match('/\A[a-f0-9]{32}\z/i', $zoneId) === 1 && $token !== '' && $this->validHostname($domain),
            503,
            'Complete the Kyven Cloudflare DNS settings first.',
        );
        $zone = $this->api('GET', '/zones/' . rawurlencode($zoneId));
        $zoneName = strtolower(trim((string) ($zone['name'] ?? ''), '.'));
        abort_unless($zoneName !== '' && ($domain === $zoneName || str_ends_with($domain, '.' . $zoneName)), 422, 'The configured domain is not inside the selected Cloudflare zone.');
        $this->api('GET', '/zones/' . rawurlencode($zoneId) . '/dns_records', ['name' => $domain, 'per_page' => 1]);

        return ['zone' => $zoneName];
    }

    private function deleteRecordId(string $recordId, ?string $recordZoneId = null): void
    {
        if ($recordId === '') {
            return;
        }

        $zoneId = (string) ($recordZoneId ?: config('kyven_addons.subdomains.zone_id', ''));
        $token = (string) config('kyven_addons.subdomains.api_token', '');
        if (preg_match('/\A[a-f0-9]{32}\z/i', $zoneId) !== 1 || $token === '') {
            abort(503, 'Cloudflare credentials are not available to remove this record.');
        }

        $url = self::API . '/zones/' . rawurlencode($zoneId) . '/dns_records/' . rawurlencode($recordId);
        $response = Http::withToken($token)
            ->acceptJson()
            ->withHeaders(['User-Agent' => 'KyvenPanel/1.5'])
            ->connectTimeout(5)
            ->timeout(12)
            ->delete($url);

        // Treat already-removed records as success so a retry is safe.
        if ($response->status() === 404) {
            return;
        }

        $json = $response->json();
        if (!$response->successful() || !($json['success'] ?? false)) {
            Log::warning('Cloudflare rejected a Kyven DNS record deletion.', ['status' => $response->status()]);
            abort(502, 'Cloudflare could not remove the DNS record. Please retry after checking the API token.');
        }
    }

    private function api(string $method, string $path, array $query = [], ?array $body = null): array
    {
        $token = (string) config('kyven_addons.subdomains.api_token', '');
        abort_unless($token !== '', 503, 'The Cloudflare API token has not been configured.');

        $request = Http::withToken($token)
            ->acceptJson()
            ->withHeaders(['User-Agent' => 'KyvenPanel/1.5'])
            ->connectTimeout(5)
            ->timeout(12);
        $url = self::API . $path;
        $response = match (strtoupper($method)) {
            'GET' => $request->get($url, $query),
            'POST' => $request->asJson()->post($url, $body ?? []),
            default => abort(500, 'Unsupported Cloudflare request.'),
        };
        $json = $response->json();

        if (!$response->successful() || !is_array($json) || !($json['success'] ?? false)) {
            Log::warning('Cloudflare rejected a Kyven DNS request.', ['status' => $response->status(), 'path' => $path]);
            abort(502, 'Cloudflare rejected the DNS request. Check the Kyven DNS settings and scoped API token.');
        }

        return is_array($json['result'] ?? null) ? $json['result'] : [];
    }

    private function ttl(): int
    {
        $ttl = (int) config('kyven_addons.subdomains.ttl', 1);

        return $ttl === 1 ? 1 : max(60, min(86400, $ttl));
    }

    private function validHostname(string $hostname): bool
    {
        if ($hostname === '' || strlen($hostname) > 253 || str_contains($hostname, '..')) {
            return false;
        }

        return preg_match('/\A(?=.{1,253}\z)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\z/i', $hostname) === 1;
    }
}
