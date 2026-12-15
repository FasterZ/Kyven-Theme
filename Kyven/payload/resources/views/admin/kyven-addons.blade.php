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
    @media (max-width: 767px) { .kyven-addons .orphan-row { align-items: flex-start; flex-direction: column; } }
</style>
<div class="kyven-addons">
    @if(session('status'))<div class="alert alert-success" role="status">{{ session('status') }}</div>@endif
    @if($errors->any())<div class="alert alert-danger" role="alert"><ul style="margin-bottom:0">@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif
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
