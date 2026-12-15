<?php

namespace Pterodactyl\Http\Controllers\Admin;

use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Log;
use Pterodactyl\Http\Controllers\Controller;
use Pterodactyl\Services\Kyven\CloudflareDnsService;
use Pterodactyl\Services\Kyven\KyvenAddonSettings;
use Throwable;

class KyvenAddonsController extends Controller
{
    public function index(KyvenAddonSettings $settings): View
    {
        $values = $settings->load();
        $auth = $settings->authSettings();
        $orphans = Schema::hasTable('kyven_subdomains')
            ? DB::table('kyven_subdomains')->whereNull('server_id')->orderBy('created_at')->get()
            : collect();

        return view('admin.kyven-addons', [
            'config' => [
                'enabled' => (bool) ($values['enabled'] ?? true),
                'hangar_enabled' => (bool) ($values['hangar']['enabled'] ?? true),
                'rcon_enabled' => (bool) ($values['rcon']['enabled'] ?? true),
                'rcon_timeout' => (int) ($values['rcon']['timeout'] ?? 3),
                'subdomains_enabled' => (bool) ($values['subdomains']['enabled'] ?? false),
                'domain' => (string) ($values['subdomains']['domain'] ?? ''),
                'zone_id' => (string) ($values['subdomains']['zone_id'] ?? ''),
                'ttl' => (int) ($values['subdomains']['ttl'] ?? 1),
                'token_configured' => (string) ($values['subdomains']['api_token'] ?? '') !== '',
                'registration_enabled' => $auth['registration_enabled'],
                'discord_enabled' => $auth['discord_enabled'],
            ],
            'orphans' => $orphans,
        ]);
    }

    public function update(Request $request, KyvenAddonSettings $settings): RedirectResponse
    {
        $request->validate([
            'cloudflare_domain' => ['nullable', 'string', 'max:253', 'regex:/\A(?=.{1,253}\z)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\z/i'],
            'cloudflare_zone_id' => ['nullable', 'string', 'regex:/\A[a-f0-9]{32}\z/i'],
            'cloudflare_api_token' => ['nullable', 'string', 'max:512'],
            'dns_ttl' => ['required', 'integer', 'min:1', 'max:86400', function (string $attribute, mixed $value, \Closure $fail): void {
                if ((int) $value !== 1 && (int) $value < 60) {
                    $fail('DNS TTL must be 1 (automatic) or between 60 and 86400 seconds.');
                }
            }],
            'rcon_timeout' => ['required', 'integer', 'min:1', 'max:8'],
            'enabled' => ['sometimes', 'boolean'],
            'hangar_enabled' => ['sometimes', 'boolean'],
            'rcon_enabled' => ['sometimes', 'boolean'],
            'subdomains_enabled' => ['sometimes', 'boolean'],
            'registration_enabled' => ['sometimes', 'boolean'],
            'discord_enabled' => ['sometimes', 'boolean'],
            'clear_cloudflare_token' => ['sometimes', 'boolean'],
        ]);

        $current = $settings->load();
        $token = (string) ($current['subdomains']['api_token'] ?? '');
        if ($request->boolean('clear_cloudflare_token')) {
            $token = '';
        } elseif (is_string($request->input('cloudflare_api_token')) && trim($request->input('cloudflare_api_token')) !== '') {
            $token = trim($request->input('cloudflare_api_token'));
        }

        $values = [
            'enabled' => $request->boolean('enabled'),
            'hangar' => [
                'enabled' => $request->boolean('hangar_enabled'),
            ],
            'rcon' => [
                'enabled' => $request->boolean('rcon_enabled'),
                'timeout' => (int) $request->input('rcon_timeout'),
            ],
            'subdomains' => [
                'enabled' => $request->boolean('subdomains_enabled'),
                'domain' => strtolower(trim((string) $request->input('cloudflare_domain', ''), " .\t\n\r\0\x0B")),
                'zone_id' => trim((string) $request->input('cloudflare_zone_id', '')),
                'api_token' => $token,
                'ttl' => (int) $request->input('dns_ttl'),
            ],
            'auth' => [
                'registration_enabled' => $request->boolean('registration_enabled'),
                'discord_enabled' => $request->boolean('discord_enabled'),
            ],
        ];

        $settings->save($values);
        $settings->apply();

        return redirect()->route('admin.kyven-addons')->with('status', 'Kyven add-on settings saved.');
    }

    public function testCloudflare(CloudflareDnsService $dns): RedirectResponse
    {
        try {
            $status = $dns->testConfiguration();
            return redirect()->route('admin.kyven-addons')->with('status', 'Cloudflare read access verified for zone ' . $status['zone'] . '. DNS Write is used when Kyven creates or removes records.');
        } catch (Throwable $exception) {
            Log::warning('Kyven Cloudflare settings test failed.', ['exception' => $exception::class]);
            return redirect()->route('admin.kyven-addons')->withErrors(['cloudflare' => 'Cloudflare could not verify this configuration. Check Zone Read, DNS Read and DNS Write permissions, the zone ID, and the managed domain, then save and test again.']);
        }
    }

    public function deleteOrphan(int $subdomain, CloudflareDnsService $dns): RedirectResponse
    {
        $row = DB::table('kyven_subdomains')->where('id', $subdomain)->whereNull('server_id')->first();
        abort_unless($row, 404, 'Orphaned Kyven DNS record not found.');

        $dns->deleteProvisioned($row);
        DB::table('kyven_subdomains')->where('id', $row->id)->delete();

        return redirect()->route('admin.kyven-addons')->with('status', 'Orphaned Cloudflare records removed for ' . $row->hostname . '.');
    }
}
