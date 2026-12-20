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
use Pterodactyl\Services\Kyven\KyvenLicenseService;
use Pterodactyl\Services\Kyven\Licensing\LicenseConfigurationException;
use Pterodactyl\Services\Kyven\Licensing\LicenseDenied;
use Pterodactyl\Services\Kyven\Licensing\LicenseProtocolException;
use Pterodactyl\Services\Kyven\Licensing\LicenseStorageException;
use Pterodactyl\Services\Kyven\Licensing\LicenseTransportException;
use Throwable;

class KyvenAddonsController extends Controller
{
    public function index(KyvenAddonSettings $settings, KyvenLicenseService $licenses): View
    {
        $values = $settings->load();
        $auth = $settings->authSettings();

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
                'google_drive_enabled' => (bool) ($values['google_drive']['enabled'] ?? config('kyven_addons.google_drive.enabled', true)),
                'google_drive_configured' => (string) config('kyven_addons.google_drive.client_id', '') !== ''
                    && (string) config('kyven_addons.google_drive.client_secret', '') !== '',
                'google_drive_redirect_uri' => (string) config('kyven_addons.google_drive.redirect_uri', '') !== ''
                    ? (string) config('kyven_addons.google_drive.redirect_uri')
                    : route('kyven.drive.oauth.callback'),
            ],
            'license' => $licenses->status(),
        ]);
    }

    public function activateLicense(Request $request, KyvenLicenseService $licenses): RedirectResponse
    {
        $key = $request->input('license_key', '');
        if (!is_string($key) || strlen(trim($key)) > 128) {
            return redirect()->route('admin.kyven-addons')->withErrors([
                'license' => 'The license key input is invalid. The submitted key was not saved.',
            ]);
        }

        try {
            $status = $licenses->activate($key);
            return redirect()->route('admin.kyven-addons')->with('status', $status['message']);
        } catch (Throwable $exception) {
            return $this->licenseFailure($licenses, $exception, 'activation');
        }
    }

    public function verifyLicense(KyvenLicenseService $licenses): RedirectResponse
    {
        try {
            $status = $licenses->verifyNow();
            if (!($status['authorized'] ?? false)) {
                return redirect()->route('admin.kyven-addons')->withErrors(['license' => $status['message']]);
            }

            return redirect()->route('admin.kyven-addons')->with('status', $status['message']);
        } catch (Throwable $exception) {
            return $this->licenseFailure($licenses, $exception, 'verification');
        }
    }

    public function transferLicense(Request $request, KyvenLicenseService $licenses): RedirectResponse
    {
        $oldDomain = $request->input('old_domain');
        $oldInstallationId = $request->input('old_installation_id');
        if (!is_string($oldDomain)
            || strlen(trim($oldDomain)) > 512
            || !is_string($oldInstallationId)
            || !preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i', trim($oldInstallationId))) {
            return redirect()->route('admin.kyven-addons')->withErrors([
                'license' => 'Enter the previous panel domain and its persistent installation UUID to transfer this activation.',
            ]);
        }

        try {
            $status = $licenses->transfer($oldDomain, $oldInstallationId);
            return redirect()->route('admin.kyven-addons')->with('status', $status['message']);
        } catch (Throwable $exception) {
            return $this->licenseFailure($licenses, $exception, 'transfer');
        }
    }

    public function deactivateLicense(KyvenLicenseService $licenses): RedirectResponse
    {
        try {
            $licenses->deactivate();
            return redirect()->route('admin.kyven-addons')->with('status', 'The Kyven license activation was released. The saved key remains encrypted and can be reactivated.');
        } catch (Throwable $exception) {
            return $this->licenseFailure($licenses, $exception, 'deactivation');
        }
    }

    private function licenseFailure(KyvenLicenseService $licenses, Throwable $exception, string $operation): RedirectResponse
    {
        if ($exception instanceof LicenseDenied) {
            $reason = $exception->reason;
        } elseif ($exception instanceof LicenseProtocolException) {
            $reason = $exception->reason;
        } elseif ($exception instanceof LicenseTransportException) {
            $reason = $exception->reason;
        } elseif ($exception instanceof LicenseConfigurationException) {
            $reason = $exception->reason;
        } elseif ($exception instanceof LicenseStorageException) {
            $reason = 'storage_unavailable';
        } else {
            $reason = 'verification_error';
            Log::warning('Kyven license administration action failed.', [
                'operation' => $operation,
                'exception' => $exception::class,
            ]);
        }

        return redirect()->route('admin.kyven-addons')->withErrors([
            'license' => $licenses->messageForReason($reason),
        ]);
    }

    public function update(Request $request, KyvenAddonSettings $settings): RedirectResponse
    {
        $request->validate([
            'cloudflare_domain' => ['nullable', 'string', 'max:253', 'regex:/\A(?=.{1,253}\z)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\z/i'],
            'cloudflare_zone_id' => ['nullable', 'string', 'regex:/\A[a-f0-9]{32}\z/i'],
            'cloudflare_api_token' => ['nullable', 'string', 'max:512'],
            // Legacy field retained for older cached admin forms; the current TTL control is in the Subdomain Manager.
            'dns_ttl' => ['sometimes', 'integer', 'min:1', 'max:86400', function (string $attribute, mixed $value, \Closure $fail): void {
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
            'google_drive_enabled' => ['sometimes', 'boolean'],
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
                // Keep legacy single-zone settings until an administrator deliberately
                // migrates them through the multi-domain manager.
                'domain' => array_key_exists('cloudflare_domain', $request->all())
                    ? strtolower(trim((string) $request->input('cloudflare_domain', ''), " .\t\n\r\0\x0B"))
                    : (string) ($current['subdomains']['domain'] ?? ''),
                'zone_id' => array_key_exists('cloudflare_zone_id', $request->all())
                    ? trim((string) $request->input('cloudflare_zone_id', ''))
                    : (string) ($current['subdomains']['zone_id'] ?? ''),
                'api_token' => $token,
                'ttl' => array_key_exists('dns_ttl', $request->all())
                    ? (int) $request->input('dns_ttl')
                    : (int) ($current['subdomains']['ttl'] ?? 1),
            ],
            'google_drive' => [
                'enabled' => array_key_exists('google_drive_enabled', $request->all())
                    ? $request->boolean('google_drive_enabled')
                    : (bool) ($current['google_drive']['enabled'] ?? config('kyven_addons.google_drive.enabled', true)),
            ],
            'auth' => [
                'registration_enabled' => $request->boolean('registration_enabled'),
                'discord_enabled' => $request->boolean('discord_enabled'),
            ],
        ];

        // The SEO manager stores its own section in the shared encrypted settings
        // row. Preserve it when this existing add-on form saves its fields.
        $values['seo'] = is_array($current['seo'] ?? null) ? $current['seo'] : [];
        $settings->save($values);
        $settings->apply();

        return redirect()->route('admin.kyven-addons')->with('status', 'Kyven add-on settings saved.');
    }

    public function testCloudflare(Request $request, CloudflareDnsService $dns): RedirectResponse
    {
        $destination = $request->input('return_to') === 'subdomains'
            ? 'admin.kyven-addons.subdomains'
            : 'admin.kyven-addons';
        try {
            $status = $dns->testConfiguration();
            return redirect()->route($destination)->with('status', 'Cloudflare read access verified for zone ' . $status['zone'] . '. DNS Write is used when Kyven creates or removes records.');
        } catch (Throwable $exception) {
            Log::warning('Kyven Cloudflare settings test failed.', ['exception' => $exception::class]);
            return redirect()->route($destination)->withErrors(['cloudflare' => 'Cloudflare could not verify this configuration. Check Zone Read, DNS Read and DNS Write permissions, the zone ID, and the managed domain, then save and test again.']);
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
