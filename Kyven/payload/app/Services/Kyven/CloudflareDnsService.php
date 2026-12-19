<?php

namespace Pterodactyl\Services\Kyven;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;
use Pterodactyl\Models\Server;
use Throwable;

class CloudflareDnsService
{
    private const API = 'https://api.cloudflare.com/client/v4';

    public function __construct(private readonly KyvenLicenseService $licenses)
    {
    }

    public function domain(): string
    {
        return strtolower(trim((string) config('kyven_addons.subdomains.domain', ''), '.'));
    }

    public function configured(): bool
    {
        return (bool) config('kyven_addons.enabled')
            && (bool) config('kyven_addons.subdomains.enabled')
            && (string) config('kyven_addons.subdomains.api_token', '') !== ''
            && count($this->managedDomains()) > 0;
    }

    /** Safe domain metadata; API tokens and zone IDs never leave the panel. */
    public function publicSettings(): array
    {
        $domains = array_map(static fn (array $item): array => [
            'id' => $item['id'],
            'domain' => $item['domain'],
            'record_type' => $item['record_type'],
        ], $this->managedDomains());

        return [
            'enabled' => $this->configured(),
            'domain' => $domains[0]['domain'] ?? $this->domain(),
            'domains' => $domains,
        ];
    }

    /** Return configured Cloudflare zones, retaining the legacy .env domain as fallback. */
    public function managedDomains(): array
    {
        if (Schema::hasTable('kyven_dns_domains') && DB::table('kyven_dns_domains')->exists()) {
            return DB::table('kyven_dns_domains')
                ->where('enabled', true)
                ->orderBy('id')
                ->get()
                ->map(static fn ($row): array => [
                    'id' => (int) $row->id,
                    'domain' => strtolower(trim((string) $row->domain, '.')),
                    'zone_id' => (string) $row->zone_id,
                    'record_type' => in_array($row->record_type, ['auto', 'a', 'cname'], true) ? $row->record_type : 'auto',
                ])
                ->filter(fn (array $item): bool => $this->validHostname($item['domain'])
                    && preg_match('/\A[a-f0-9]{32}\z/i', $item['zone_id']) === 1)
                ->values()
                ->all();
        }

        $zoneId = (string) config('kyven_addons.subdomains.zone_id', '');
        $domain = $this->domain();
        if (!$this->validHostname($domain) || preg_match('/\A[a-f0-9]{32}\z/i', $zoneId) !== 1) {
            return [];
        }

        $recordType = (string) config('kyven_addons.subdomains.record_type', 'auto');
        return [[
            'id' => null,
            'domain' => $domain,
            'zone_id' => $zoneId,
            'record_type' => in_array($recordType, ['auto', 'a', 'cname'], true) ? $recordType : 'auto',
        ]];
    }

    private function domainConfiguration(?int $domainId): array
    {
        $domains = $this->managedDomains();
        abort_unless(count($domains) > 0, 503, 'No Cloudflare managed domain is configured.');
        if ($domainId === null) {
            return $domains[0];
        }

        foreach ($domains as $domain) {
            if ($domain['id'] === $domainId) {
                return $domain;
            }
        }

        abort(422, 'Choose an active Kyven managed domain.');
    }

    /** Create DNS records only; the caller persists their IDs after this succeeds. */
    public function provision(Server $server, string $label, ?int $domainId = null): array
    {
        $this->assertLicensed();
        abort_unless($this->configured(), 503, 'The Kyven subdomain service is not configured yet.');
        abort_unless(preg_match('/\A[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\z/', $label) === 1, 422, 'Use a lowercase label containing letters, numbers, or interior hyphens.');
        $domainConfig = $this->domainConfiguration($domainId);

        $allocation = $server->allocation;
        abort_unless($allocation && (int) $allocation->port >= 1 && (int) $allocation->port <= 65535, 422, 'This server has no usable primary allocation.');

        $domain = $domainConfig['domain'];
        $hostname = $label . '.' . $domain;
        abort_unless(strlen($hostname) <= 253 && $this->validHostname($hostname), 422, 'The requested hostname is invalid.');

        $rawTarget = trim((string) ($allocation->ip_alias ?: $allocation->ip), '.');
        $isIp = filter_var($rawTarget, FILTER_VALIDATE_IP) !== false;
        $isIpv4 = filter_var($rawTarget, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4) !== false;
        $isIpv6 = filter_var($rawTarget, FILTER_VALIDATE_IP, FILTER_FLAG_IPV6) !== false;
        $recordPreference = $domainConfig['record_type'] ?? 'auto';

        if ($recordPreference === 'a') {
            abort_unless($isIpv4, 422, 'An A record requires an IPv4 allocation or IP alias.');
            $type = 'A';
            $target = $rawTarget;
        } elseif ($recordPreference === 'cname') {
            abort_unless(!$isIp && $this->validHostname($rawTarget) && strtolower($rawTarget) !== $hostname, 422, 'A CNAME record requires a hostname allocation alias; an IP address cannot be used as a CNAME target.');
            $type = 'CNAME';
            $target = strtolower($rawTarget);
        } elseif ($isIpv4 || $isIpv6) {
            $type = $isIpv6 ? 'AAAA' : 'A';
            $target = $rawTarget;
        } else {
            abort_unless($this->validHostname($rawTarget) && strtolower($rawTarget) !== $hostname, 422, 'The primary allocation needs a public IP address or a valid IP alias.');
            $type = 'CNAME';
            $target = strtolower($rawTarget);
        }

        $zoneId = (string) $domainConfig['zone_id'];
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
        $this->assertLicensed();
        $this->deleteProvisionedRecords($records);
    }

    private function deleteProvisionedRecords(array|object $records): void
    {
        $read = static fn (string $key): mixed => is_array($records) ? ($records[$key] ?? null) : ($records->{$key} ?? null);
        $zoneId = is_string($read('zone_id')) ? $read('zone_id') : null;
        $this->deleteRecordId((string) ($read('dns_record_id') ?? ''), $zoneId);
        $this->deleteRecordId((string) ($read('srv_record_id') ?? ''), $zoneId);
    }

    public function deleteServerRecords(Server $server): void
    {
        $this->assertLicensed();
        $rows = DB::table('kyven_subdomains')->where('server_id', $server->id)->get();
        foreach ($rows as $row) {
            try {
                $this->deleteProvisionedRecords($row);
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

    /** Verify the scoped token can read each active zone and domain mapping. */
    public function testConfiguration(): array
    {
        $this->assertLicensed();
        $domains = $this->managedDomains();
        abort_unless(count($domains) > 0 && (string) config('kyven_addons.subdomains.api_token', '') !== '', 503, 'Complete the Kyven Cloudflare DNS settings first.');

        $zones = [];
        foreach ($domains as $domain) {
            $zone = $this->api('GET', '/zones/' . rawurlencode($domain['zone_id']));
            $zoneName = strtolower(trim((string) ($zone['name'] ?? ''), '.'));
            abort_unless($zoneName !== '' && ($domain['domain'] === $zoneName || str_ends_with($domain['domain'], '.' . $zoneName)), 422, 'A managed domain is not inside its selected Cloudflare zone.');
            $this->api('GET', '/zones/' . rawurlencode($domain['zone_id']) . '/dns_records', ['name' => $domain['domain'], 'per_page' => 1]);
            $zones[] = $zoneName;
        }

        return ['zone' => $zones[0] ?? '', 'zones' => array_values(array_unique($zones))];
    }

    private function assertLicensed(): void
    {
        abort_unless(
            $this->licenses->isAuthorized(),
            423,
            'A valid Kyven license is required for this Kyven DNS operation.',
        );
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
