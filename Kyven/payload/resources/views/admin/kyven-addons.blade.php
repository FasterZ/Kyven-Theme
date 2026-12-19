@extends('layouts.admin')
@section('title', 'Kyven Add-ons')
@section('content-header')<h1>Kyven Add-ons</h1>@endsection
@section('content')
<style>
    .kyven-addons .box { border-radius: 10px; border-top: 2px solid var(--ba-accent, #38bdf8); overflow: hidden; }
    .kyven-addons .box-body { padding: 18px; }
    .kyven-addons .settings-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
    .kyven-addons .setting-card { border: 1px solid #d5dce3; border-radius: 8px; padding: 15px; background: rgba(127, 127, 127, .035); }
    .kyven-addons .setting-card h4 { margin: 0 0 8px; font-weight: 700; }
    .kyven-addons .setting-card p { color: #6b7280; min-height: 38px; margin-bottom: 10px; }
    .kyven-addons label.toggle { display: flex; align-items: center; justify-content: space-between; gap: 12px; font-weight: 600; }
    .kyven-addons input[type=checkbox] { width: 18px; height: 18px; accent-color: #38bdf8; }
    .kyven-addons .form-control { max-width: 760px; }
    .kyven-addons .secret-note { color: #6b7280; margin-top: 7px; }
    .kyven-addons .orphan-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 0; border-bottom: 1px solid #e5e7eb; }
    .kyven-addons .orphan-row:last-child { border-bottom: 0; }
    .kyven-addons .license-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px 18px; margin: 14px 0; }
    .kyven-addons .license-detail { min-width: 0; }
    .kyven-addons .license-detail strong { display: block; margin-bottom: 3px; }
    .kyven-addons .license-detail code { overflow-wrap: anywhere; }
    .kyven-addons .license-actions { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 10px; margin-top: 12px; }
    .kyven-addons .license-actions .form-group { flex: 1 1 280px; margin: 0; }
    .kyven-addons .license-actions .btn { margin-bottom: 0; }
    @media (max-width: 767px) { .kyven-addons .orphan-row { align-items: flex-start; flex-direction: column; } }
</style>
<div class="kyven-addons">
    @if(session('status'))<div class="alert alert-success" role="status">{{ session('status') }}</div>@endif
    @if($errors->any())<div class="alert alert-danger" role="alert"><ul style="margin-bottom:0">@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif

    <p><a class="btn btn-default" href="{{ route('admin.kyven-addons.subdomains') }}"><i class="fa fa-sitemap"></i> Open domain and subdomain manager</a></p>

    <div class="box" id="kyven-license-status">
        <div class="box-header with-border"><h3 class="box-title">Kyven license</h3></div>
        <div class="box-body">
            <div class="alert {{ $license['authorized'] ? 'alert-success' : 'alert-warning' }}" role="status">
                <strong>{{ $license['status_label'] }}</strong>
                <p style="margin:6px 0 0">{{ $license['message'] }}</p>
            </div>
            <div class="license-grid">
                <div class="license-detail"><strong>Saved key</strong>{{ $license['key_hint'] ?? 'Not activated' }}</div>
                <div class="license-detail"><strong>Panel URL domain</strong><code>{{ $license['current_domain'] ?? 'Invalid or not configured' }}</code></div>
                <div class="license-detail"><strong>Bound domain</strong><code>{{ $license['bound_domain'] ?? 'Not bound' }}</code></div>
                <div class="license-detail"><strong>Persistent installation UUID</strong><code>{{ $license['installation_id'] ?? 'Unavailable' }}</code></div>
                <div class="license-detail"><strong>Last successful verification</strong>{{ $license['last_successful_verification'] ?? 'Never' }}</div>
                <div class="license-detail"><strong>License expiry</strong>{{ $license['license_expires_at'] ?? 'No expiry reported' }}</div>
                <div class="license-detail"><strong>Offline-grace deadline</strong>{{ $license['offline_grace_expires_at'] ?? 'No signed lease cached' }}</div>
            </div>
            <form method="POST" action="{{ route('admin.kyven-addons.license.activate') }}" autocomplete="off">
                {!! csrf_field() !!}
                <div class="license-actions">
                    <div class="form-group">
                        <label for="kyven-license-key">License key</label>
                        <input id="kyven-license-key" class="form-control" type="password" name="license_key" value="" maxlength="128" autocomplete="new-password" placeholder="Paste the key supplied by the Kyven owner">
                        <p class="help-block">The submitted key is encrypted in the panel database. It is never echoed back; leave blank to retry the encrypted saved key.</p>
                    </div>
                    <button type="submit" class="btn btn-primary"><i class="fa fa-key"></i> Activate / retry</button>
                </div>
            </form>
            <div class="license-actions">
                @if($license['can_verify'])
                    <form method="POST" action="{{ route('admin.kyven-addons.license.verify') }}">
                        {!! csrf_field() !!}
                        <button type="submit" class="btn btn-default"><i class="fa fa-refresh"></i> Verify now</button>
                    </form>
                @endif
                @if($license['can_deactivate'])
                    <form method="POST" action="{{ route('admin.kyven-addons.license.deactivate') }}" onsubmit="return confirm('Release this panel activation? The saved key remains encrypted.');">
                        {!! csrf_field() !!}
                        <button type="submit" class="btn btn-warning"><i class="fa fa-unlock"></i> Deactivate this panel</button>
                    </form>
                @endif
            </div>
            @if($license['can_transfer'])
                <form method="POST" action="{{ route('admin.kyven-addons.license.transfer') }}" style="margin-top:18px">
                    {!! csrf_field() !!}
                    <h4>Transfer an existing activation</h4>
                    <p class="help-block">The API requires the previous active domain and installation UUID. For a domain move on this panel, the stored values are prefilled. For a replacement panel, use the values saved from the previous installation.</p>
                    <div class="settings-grid">
                        <div class="form-group"><label for="kyven-old-domain">Previous domain</label><input id="kyven-old-domain" class="form-control" name="old_domain" value="{{ old('old_domain', $license['pending_old_domain'] ?? $license['bound_domain'] ?? '') }}" maxlength="512" required></div>
                        <div class="form-group"><label for="kyven-old-installation">Previous installation UUID</label><input id="kyven-old-installation" class="form-control" name="old_installation_id" value="{{ old('old_installation_id', $license['pending_old_installation_id'] ?? ($license['bound_domain'] ? $license['installation_id'] : '')) }}" maxlength="36" required></div>
                    </div>
                    <button type="submit" class="btn btn-primary"><i class="fa fa-exchange"></i> Transfer activation</button>
                </form>
            @endif
            <p class="help-block" style="margin-top:14px">Activation status is verified server-side. No activation counts are estimated locally. Pterodactyl core features outside Kyven routes remain available.</p>
        </div>
    </div>

    <form method="POST" action="{{ route('admin.kyven-addons.update') }}">
        {!! csrf_field() !!}
        <div class="box">
            <div class="box-header with-border"><h3 class="box-title">Optional modules</h3></div>
            <div class="box-body">
                <p>Switch optional Kyven features on or off for the whole panel. These controls do not change Pterodactyl's own access permissions.</p>
                <div class="settings-grid">
                    @foreach([
                        'enabled' => ['Kyven add-ons', 'Master switch for Kyven RCON, Hangar, and DNS add-ons.'],
                        'hangar_enabled' => ['Hangar plugin catalog', 'Allow Paper servers to search and install stable Hangar releases.'],
                        'rcon_enabled' => ['Minecraft RCON controls', 'Allow server users with console and file-read permissions to use RCON.'],
                        'subdomains_enabled' => ['Cloudflare subdomains', 'Allow eligible server users to provision and remove DNS records.'],
                        'registration_enabled' => ['Public registration', 'Allow new panel accounts to register through the Kyven registration page.'],
                        'discord_enabled' => ['Discord sign-in', 'Enable the optional Discord login integration configured in the panel environment.'],
                    ] as $key => $item)
                        <div class="setting-card">
                            <h4>{{ $item[0] }}</h4><p>{{ $item[1] }}</p>
                            <label class="toggle" for="{{ $key }}"><span>{{ $config[$key] ? 'Enabled' : 'Disabled' }}</span><input id="{{ $key }}" type="checkbox" name="{{ $key }}" value="1" {{ $config[$key] ? 'checked' : '' }}></label>
                        </div>
                    @endforeach
                </div>
            </div>
        </div>
        <div class="box">
            <div class="box-header with-border"><h3 class="box-title">Google Drive backups</h3></div>
            <div class="box-body">
                <div class="alert {{ $config['google_drive_configured'] ? 'alert-success' : 'alert-warning' }}" role="status">
                    {{ $config['google_drive_configured'] ? 'Google OAuth client credentials are configured.' : 'Google OAuth client credentials are not configured.' }}
                </div>
                <p>Set <code>KYVEN_GOOGLE_DRIVE_CLIENT_ID</code> and <code>KYVEN_GOOGLE_DRIVE_CLIENT_SECRET</code> in the panel environment. Add this exact URI to the Google OAuth client’s authorized redirect URIs:</p>
                <p><code style="word-break:break-all">{{ $config['google_drive_redirect_uri'] }}</code></p>
                <p class="help-block">The feature requests <code>drive.file</code> and email identity scopes, uploads into a Kyven Backups folder, encrypts user refresh tokens with <code>APP_KEY</code>, and needs the panel queue worker plus scheduler running. The user’s Drive files remain theirs when a link is disconnected.</p>
            </div>
        </div>
        <div class="box">
            <div class="box-header with-border"><h3 class="box-title">Cloudflare DNS</h3></div>
            <div class="box-body">
                <p>Kyven creates DNS-only game records for the server's primary allocation. For non-default Minecraft ports, it also creates the Minecraft SRV record. Cloudflare's HTTP proxy is never enabled.</p>
                <div class="form-group"><label for="cloudflare-domain">Managed domain</label><input id="cloudflare-domain" class="form-control" name="cloudflare_domain" value="{{ old('cloudflare_domain', $config['domain']) }}" placeholder="play.example.com" autocomplete="off"><p class="help-block">Use a domain or subdomain inside the selected Cloudflare zone. Kyven creates names such as <code>server.play.example.com</code>.</p></div>
                <div class="form-group"><label for="cloudflare-zone-id">Cloudflare Zone ID</label><input id="cloudflare-zone-id" class="form-control" name="cloudflare_zone_id" value="{{ old('cloudflare_zone_id', $config['zone_id']) }}" maxlength="32" placeholder="32-character zone ID" autocomplete="off"></div>
                <div class="form-group"><label for="cloudflare-api-token">Cloudflare API token</label><input id="cloudflare-api-token" class="form-control" type="password" name="cloudflare_api_token" value="" maxlength="512" placeholder="{{ $config['token_configured'] ? 'Saved token is stored encrypted; leave blank to keep it' : 'Paste a scoped Zone Read + DNS Read/Write token' }}" autocomplete="new-password"><p class="secret-note">{{ $config['token_configured'] ? 'A token is saved. It is encrypted in the database and never shown again.' : 'No API token is saved.' }} Grant only Zone Read, DNS Read, and DNS Write for the selected zone. Do not use a Global API Key.</p></div>
                @if($config['token_configured'])<div class="form-group"><label><input type="checkbox" name="clear_cloudflare_token" value="1"> Remove the saved Cloudflare token</label></div>@endif
                <div class="form-group"><label for="dns-ttl">DNS TTL</label><input id="dns-ttl" class="form-control" type="number" name="dns_ttl" min="1" max="86400" value="{{ old('dns_ttl', $config['ttl']) }}"><p class="help-block">Use 1 for Cloudflare automatic TTL, or a value from 60 to 86400 seconds.</p></div>
                <button type="submit" class="btn btn-primary"><i class="fa fa-save"></i> Save add-on settings</button>
            </div>
        </div>
        <div class="box">
            <div class="box-header with-border"><h3 class="box-title">RCON connection timeout</h3></div>
            <div class="box-body">
                <div class="form-group"><label for="rcon-timeout">Timeout (seconds)</label><input id="rcon-timeout" class="form-control" type="number" name="rcon_timeout" min="1" max="8" value="{{ old('rcon_timeout', $config['rcon_timeout']) }}"><p class="help-block">RCON must be enabled in the Minecraft server's <code>server.properties</code>, and its RCON port must be assigned to that server.</p></div>
                <button type="submit" class="btn btn-primary"><i class="fa fa-save"></i> Save add-on settings</button>
            </div>
        </div>
    </form>
    <form method="POST" action="{{ route('admin.kyven-addons.cloudflare.test') }}" style="margin-bottom:18px">
        {!! csrf_field() !!}
        <button class="btn btn-default" type="submit" {{ !$config['token_configured'] ? 'disabled' : '' }}><i class="fa fa-cloud"></i> Test saved Cloudflare configuration</button>
        <p class="help-block">The test checks Zone Read, the domain-to-zone match, and DNS Read without creating a record. DNS Write is used for provisioning and cleanup.</p>
    </form>
    @if(count($orphans))
        <div class="box">
            <div class="box-header with-border"><h3 class="box-title">DNS cleanup needed</h3></div>
            <div class="box-body">
                <p>These DNS records belong to deleted servers and could not be removed automatically. Retry cleanup after restoring the Cloudflare token.</p>
                @foreach($orphans as $orphan)
                    <div class="orphan-row"><div><strong>{{ $orphan->hostname }}</strong><br><small>{{ $orphan->target }}:{{ $orphan->port }} · record {{ $orphan->id }}</small></div><form method="POST" action="{{ route('admin.kyven-addons.orphaned.delete', ['subdomain' => $orphan->id]) }}" onsubmit="return confirm('Remove the stored DNS records for {{ e($orphan->hostname) }}?')">{!! csrf_field() !!}{{ method_field('DELETE') }}<button class="btn btn-danger btn-sm" type="submit">Retry DNS cleanup</button></form></div>
                @endforeach
            </div>
        </div>
    @endif
    <div class="alert alert-info">Changes are stored in the panel database. The Cloudflare token is application-encrypted. Keep the panel's <code>APP_KEY</code> secure and backed up; changing it makes saved secrets unreadable.</div>
</div>
@endsection
