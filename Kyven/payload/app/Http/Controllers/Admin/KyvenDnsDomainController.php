<?php

namespace Pterodactyl\Http\Controllers\Admin;

use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Pterodactyl\Http\Controllers\Controller;
use Pterodactyl\Services\Kyven\CloudflareDnsService;
use Pterodactyl\Services\Kyven\KyvenAddonSettings;

class KyvenDnsDomainController extends Controller
{
    public function index(CloudflareDnsService $dns, KyvenAddonSettings $settings): View
    {
        $records = Schema::hasTable('kyven_subdomains')
            ? DB::table('kyven_subdomains as d')
                ->leftJoin('servers as s', 's.id', '=', 'd.server_id')
                ->select([
                    'd.id', 'd.server_id', 'd.label', 'd.hostname', 'd.zone_id', 'd.target', 'd.port', 'd.created_at',
                    's.name as server_name', 's.uuidShort as server_uuid',
                ])
                ->orderByDesc('d.created_at')
                ->get()
            : collect();

        return view('admin.kyven-subdomains', [
            'domains' => $dns->managedDomains(),
            'records' => $records,
            'tokenConfigured' => (string) data_get($settings->load(), 'subdomains.api_token', '') !== '',
            'ttl' => (int) data_get($settings->load(), 'subdomains.ttl', 1),
        ]);
    }

    public function storeDomain(Request $request, CloudflareDnsService $dns): RedirectResponse
    {
        abort_unless(Schema::hasTable('kyven_dns_domains'), 503, 'Run the Kyven database migrations before managing DNS domains.');

        $values = $request->validate([
            'domain' => ['required', 'string', 'max:253', 'regex:/\A(?=.{1,253}\z)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\z/i'],
            'zone_id' => ['required', 'string', 'regex:/\A[a-f0-9]{32}\z/i'],
            'record_type' => ['required', 'in:auto,a,cname'],
        ]);

        // Preserve the previous single-domain .env configuration when the new
        // multi-domain manager is first used.
        if (!DB::table('kyven_dns_domains')->exists()) {
            foreach ($dns->managedDomains() as $legacy) {
                if ($legacy['id'] === null) {
                    DB::table('kyven_dns_domains')->insert([
                        'domain' => $legacy['domain'],
                        'zone_id' => $legacy['zone_id'],
                        'record_type' => $legacy['record_type'],
                        'enabled' => true,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }
        }

        $domain = strtolower(trim($values['domain'], '.'));
        $existing = DB::table('kyven_dns_domains')->where('domain', $domain)->first();
        $record = [
            'domain' => $domain,
            'zone_id' => strtolower($values['zone_id']),
            'record_type' => $values['record_type'],
            'enabled' => true,
            'updated_at' => now(),
        ];
        if ($existing) {
            DB::table('kyven_dns_domains')->where('id', $existing->id)->update($record);
            $message = 'Managed domain settings updated. Existing DNS records were not changed.';
        } else {
            $record['created_at'] = now();
            DB::table('kyven_dns_domains')->insert($record);
            $message = 'Managed domain added. Test Cloudflare access before asking users to create records.';
        }

        return redirect()->route('admin.kyven-addons.subdomains')->with('status', $message);
    }

    public function destroyDomain(int $domain): RedirectResponse
    {
        $row = DB::table('kyven_dns_domains')->where('id', $domain)->first();
        abort_unless($row, 404, 'Managed domain not found.');
        $suffix = '.' . strtolower($row->domain);
        $inUse = Schema::hasTable('kyven_subdomains') && DB::table('kyven_subdomains')
            ->where(function ($query) use ($row, $suffix): void {
                $query->whereRaw('LOWER(hostname) = ?', [strtolower($row->domain)])
                    ->orWhereRaw('LOWER(hostname) LIKE ?', ['%' . $suffix]);
            })
            ->exists();
        abort_if($inUse, 409, 'Remove this domain’s Kyven-managed subdomains before deleting the domain.');

        DB::table('kyven_dns_domains')->where('id', $row->id)->delete();

        return redirect()->route('admin.kyven-addons.subdomains')->with('status', 'Managed domain removed. No Cloudflare records were changed.');
    }

    public function updateToken(Request $request, KyvenAddonSettings $settings): RedirectResponse
    {
        $request->validate([
            'cloudflare_api_token' => ['nullable', 'string', 'max:512'],
            'clear_cloudflare_token' => ['nullable', 'boolean'],
            'dns_ttl' => ['sometimes', 'integer', 'min:1', 'max:86400', function (string $attribute, mixed $value, \Closure $fail): void {
                if ((int) $value !== 1 && (int) $value < 60) {
                    $fail('DNS TTL must be 1 (automatic) or between 60 and 86400 seconds.');
                }
            }],
        ]);

        $values = $settings->load();
        $current = (string) data_get($values, 'subdomains.api_token', '');
        $tokenChanged = false;
        if ($request->boolean('clear_cloudflare_token')) {
            $current = '';
            $tokenChanged = true;
        } elseif (is_string($request->input('cloudflare_api_token')) && trim($request->input('cloudflare_api_token')) !== '') {
            $current = trim($request->input('cloudflare_api_token'));
            $tokenChanged = true;
        }

        $values['subdomains']['api_token'] = $current;
        if (array_key_exists('dns_ttl', $request->all())) {
            $values['subdomains']['ttl'] = (int) $request->input('dns_ttl');
        }
        $settings->save($values);
        $settings->apply();

        $message = $tokenChanged
            ? ($current === '' ? 'Cloudflare token removed; DNS settings saved.' : 'Cloudflare token saved encrypted; DNS settings saved.')
            : 'Cloudflare DNS settings saved.';

        return redirect()->route('admin.kyven-addons.subdomains')->with('status', $message);
    }

    public function destroySubdomain(int $subdomain, CloudflareDnsService $dns): RedirectResponse
    {
        $row = DB::table('kyven_subdomains')->where('id', $subdomain)->first();
        abort_unless($row, 404, 'Kyven-managed DNS record not found.');

        $dns->deleteProvisioned($row);
        DB::table('kyven_subdomains')->where('id', $row->id)->delete();

        return redirect()->route('admin.kyven-addons.subdomains')->with('status', 'Kyven-managed DNS records removed for ' . $row->hostname . '.');
    }
}
