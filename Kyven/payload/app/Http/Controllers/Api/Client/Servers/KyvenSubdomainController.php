<?php

namespace Pterodactyl\Http\Controllers\Api\Client\Servers;

use Pterodactyl\Facades\Activity;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Pterodactyl\Http\Controllers\Api\Client\ClientApiController;
use Pterodactyl\Http\Requests\Api\Client\Servers\GetServerRequest;
use Pterodactyl\Models\Server;
use Pterodactyl\Services\Kyven\CloudflareDnsService;
use Throwable;

class KyvenSubdomainController extends ClientApiController
{
    public function __construct(private CloudflareDnsService $dns)
    {
        parent::__construct();
    }

    public function index(GetServerRequest $request, Server $server): array
    {
        $this->requirePermission($request, $server, 'allocation.read');
        $row = DB::table('kyven_subdomains')->where('server_id', $server->id)->first();

        return [
            ...$this->dns->publicSettings(),
            'record' => $row ? [
                'id' => (int) $row->id,
                'label' => $row->label,
                'hostname' => $row->hostname,
                'domain' => substr((string) $row->hostname, strlen((string) $row->label) + 1),
                'target' => $row->target,
                'port' => (int) $row->port,
                'created_at' => $row->created_at,
            ] : null,
        ];
    }

    public function store(GetServerRequest $request, Server $server): array
    {
        $this->requirePermission($request, $server, 'allocation.create');
        abort_unless(config('kyven_addons.enabled') && config('kyven_addons.subdomains.enabled'), 404, 'Kyven subdomains are disabled by the administrator.');

        $values = $request->validate([
            'label' => ['required', 'string', 'max:63', 'regex:/\A[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\z/'],
            'domain_id' => ['nullable', 'integer', 'min:1'],
        ]);
        $label = strtolower($values['label']);
        $domainId = isset($values['domain_id']) ? (int) $values['domain_id'] : null;
        $lock = Cache::lock('kyven-subdomain:' . $server->id, 120);
        abort_unless($lock->get(), 409, 'A subdomain request is already being processed for this server.');

        try {
            abort_if(DB::table('kyven_subdomains')->where('server_id', $server->id)->exists(), 409, 'This server already has a Kyven subdomain. Remove it before requesting another.');

            $records = $this->dns->provision($server, $label, $domainId);
            try {
                $id = DB::table('kyven_subdomains')->insertGetId([
                    'server_id' => $server->id,
                    'user_id' => $request->user()->id,
                    'label' => $records['label'],
                    'hostname' => $records['hostname'],
                    'zone_id' => $records['zone_id'],
                    'dns_record_id' => $records['dns_record_id'],
                    'srv_record_id' => $records['srv_record_id'],
                    'target' => $records['target'],
                    'port' => $records['port'],
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            } catch (Throwable $exception) {
                $this->dns->deleteProvisioned($records);
                throw $exception;
            }

            Activity::event('server:kyven.subdomain.create')
                ->subject($server)
                ->property(['hostname' => $records['hostname'], 'port' => $records['port']])
                ->log();

            return [
                'record' => [
                    'id' => (int) $id,
                    'label' => $records['label'],
                    'hostname' => $records['hostname'],
                    'domain' => substr((string) $records['hostname'], strlen((string) $records['label']) + 1),
                    'target' => $records['target'], 
                    'port' => $records['port'],
                    'created_at' => now()->toISOString(),
                ],
            ];
        } finally {
            $lock->release();
        }
    }

    public function destroy(GetServerRequest $request, Server $server, int $subdomain): array
    {
        $this->requirePermission($request, $server, 'allocation.update');
        $row = DB::table('kyven_subdomains')
            ->where('server_id', $server->id)
            ->where('id', $subdomain)
            ->first();
        abort_unless($row, 404, 'Kyven subdomain not found.');

        $this->dns->deleteProvisioned($row);
        DB::table('kyven_subdomains')->where('id', $row->id)->delete();

        Activity::event('server:kyven.subdomain.delete')
            ->subject($server)
            ->property('hostname', $row->hostname)
            ->log();

        return ['message' => 'Kyven DNS records removed.'];
    }

    private function requirePermission(GetServerRequest $request, Server $server, string $permission): void
    {
        abort_unless($request->user()->can($permission, $server), 403, 'You do not have permission to manage this server allocation.');
    }
}
