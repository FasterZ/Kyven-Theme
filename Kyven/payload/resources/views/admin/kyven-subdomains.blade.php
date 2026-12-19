@extends('layouts.admin')
@section('title', 'Subdomain Manager')
@section('content-header')<h1>Subdomain Manager</h1>@endsection
@section('content')
<style>
    .kyven-dns{color:#e9eaf2}.kyven-dns a{color:#9b7cff}.kyven-dns .dns-layout{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(300px,.9fr);gap:16px;align-items:start}.kyven-dns .dns-stack{display:grid;gap:16px;min-width:0}.kyven-dns .dns-card{overflow:hidden;border:1px solid #2b3541;border-top:3px solid #28b6de;border-radius:11px;background:#202a34;box-shadow:0 14px 36px #0002}.kyven-dns .dns-card.green{border-top-color:#28b96b}.kyven-dns .dns-card.orange{border-top-color:#e67754}.kyven-dns .dns-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 18px;border-bottom:1px solid #34414e;background:#1c252e}.kyven-dns .dns-head h2{margin:0;font-size:15px;font-weight:700;color:#f3f5fa}.kyven-dns .dns-head small{font-size:11px;color:#9eabb9}.kyven-dns .dns-body{padding:16px 18px}.kyven-dns .dns-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.kyven-dns .field{display:flex;flex-direction:column;gap:6px;margin-bottom:14px;color:#d7e0e9;font-weight:650;font-size:12px}.kyven-dns .field input,.kyven-dns .field select{width:100%;min-height:40px;padding:9px 11px;border:1px solid #475766;border-radius:6px;background:#3d4b58;color:#edf4f8;box-shadow:none}.kyven-dns .field input::placeholder{color:#9caab6}.kyven-dns .field small{font-size:11px;color:#aab5c0;font-weight:400;line-height:1.5}.kyven-dns .dns-submit{border:0;border-radius:6px;background:#16a34a;color:white;padding:9px 14px;font-weight:700;cursor:pointer}.kyven-dns .dns-submit:hover{filter:brightness(1.1)}.kyven-dns .dns-token{background:#1d2730}.kyven-dns .dns-token .dns-head{background:#18222a}.kyven-dns .dns-token .dns-submit{background:#17a34a}.kyven-dns .dns-note{margin:10px 0 0;color:#aab7c2;font-size:11px;line-height:1.6}.kyven-dns .dns-table-wrap{overflow:auto}.kyven-dns table{width:100%;border-collapse:collapse;min-width:620px;font-size:12px}.kyven-dns th,.kyven-dns td{padding:10px 11px;border-bottom:1px solid #34414e;text-align:left;vertical-align:middle}.kyven-dns th{background:#293541;color:#d0d9e2;font-size:10px;letter-spacing:.04em;text-transform:uppercase}.kyven-dns tbody tr:last-child td{border-bottom:0}.kyven-dns td code{color:#d4c4ff;overflow-wrap:anywhere}.kyven-dns .dns-pill{display:inline-flex;align-items:center;border:1px solid #476170;border-radius:99px;padding:3px 8px;color:#a6dded;font-size:10px;white-space:nowrap}.kyven-dns .dns-pill.orphan{color:#ffd18b;border-color:#815a28}.kyven-dns .dns-delete{border:1px solid #9f4e47;border-radius:5px;padding:6px 9px;color:#ffc1b8;background:#492e31;font-size:11px;cursor:pointer}.kyven-dns .dns-empty{padding:22px;text-align:center;color:#aab5bf}.kyven-dns .dns-actions{display:flex;justify-content:flex-end;margin-top:6px}.kyven-dns .dns-top-actions{display:flex;flex-wrap:wrap;gap:8px}.kyven-dns .dns-top-actions a{display:inline-flex;align-items:center;gap:6px;border:1px solid #46525f;border-radius:6px;padding:7px 10px;color:#dfe7ee;background:#202a34;text-decoration:none;font-size:11px}.kyven-dns .dns-top-actions a:hover{border-color:#8b68ec;color:white}.kyven-dns .alert{border-radius:7px}
    @media(max-width:1000px){.kyven-dns .dns-layout{grid-template-columns:1fr}.kyven-dns .dns-aside{grid-row:1}}
    @media(max-width:600px){.kyven-dns .dns-grid{grid-template-columns:1fr}.kyven-dns .dns-head{align-items:flex-start;flex-direction:column}.kyven-dns .dns-body{padding:13px}.kyven-dns .dns-top-actions{width:100%}}
</style>
<div class="kyven-dns">
    @if(session('status'))<div class="alert alert-success" role="status">{{ session('status') }}</div>@endif
    @if($errors->any())<div class="alert alert-danger" role="alert"><ul style="margin:0;padding-left:20px">@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif
    <div class="dns-top-actions" style="margin-bottom:14px"><a href="{{ route('admin.kyven-addons') }}">← Add-on settings</a><form method="POST" action="{{ route('admin.kyven-addons.cloudflare.test') }}">{!! csrf_field() !!}<input type="hidden" name="return_to" value="subdomains"><button type="submit" {{ !$tokenConfigured ? 'disabled' : '' }} style="border:1px solid #46525f;border-radius:6px;padding:7px 10px;color:#dfe7ee;background:#202a34;cursor:pointer;font-size:11px">Test Cloudflare access</button></form></div>
    <div class="dns-layout">
        <div class="dns-stack">
            <section class="dns-card green">
                <header class="dns-head"><h2>Domains</h2><small>{{ count($domains) }} active managed domain(s)</small></header>
                <div class="dns-table-wrap"><table><thead><tr><th>ID</th><th>Domain</th><th>Cloudflare zone</th><th>New record type</th><th>Status</th><th></th></tr></thead><tbody>
                    @forelse($domains as $domain)
                        <tr><td>{{ $domain['id'] ?? 'Legacy' }}</td><td><strong>{{ $domain['domain'] }}</strong></td><td><code>{{ $domain['zone_id'] }}</code></td><td>{{ strtoupper($domain['record_type']) }}</td><td><span class="dns-pill">Active</span></td><td>@if($domain['id'])<form method="POST" action="{{ route('admin.kyven-addons.domains.destroy', ['domain' => $domain['id']]) }}" onsubmit="return confirm('Remove {{ e($domain['domain']) }} from the manager? Existing DNS records are not deleted.');">{!! csrf_field() !!}{{ method_field('DELETE') }}<button class="dns-delete" type="submit">Remove</button></form>@else<span class="text-muted">.env</span>@endif</td></tr>
                    @empty<tr><td colspan="6" class="dns-empty">No managed domains yet. Add a domain and Cloudflare zone to start.</td></tr>@endforelse
                </tbody></table></div>
            </section>
            <section class="dns-card">
                <header class="dns-head"><h2>Sub Domains</h2><small>{{ count($records) }} Kyven-managed DNS record set(s)</small></header>
                <div class="dns-table-wrap"><table><thead><tr><th>ID</th><th>Sub domain</th><th>Domain</th><th>Server</th><th>Target</th><th>Port</th><th></th></tr></thead><tbody>
                    @forelse($records as $record)
                        @php($parts = explode('.', (string) $record->hostname, 2))
                        <tr><td>{{ $record->id }}</td><td><strong>{{ $parts[0] ?? $record->label }}</strong></td><td>{{ $parts[1] ?? '—' }}</td><td>@if($record->server_id)<a href="{{ route('admin.servers.view', ['server' => $record->server_id]) }}">{{ $record->server_name ?: $record->server_uuid }}</a>@else<span class="dns-pill orphan">Orphan</span>@endif</td><td><code>{{ $record->target }}</code></td><td>{{ $record->port }}</td><td><form method="POST" action="{{ route('admin.kyven-addons.subdomains.destroy', ['subdomain' => $record->id]) }}" onsubmit="return confirm('Remove the Kyven-managed DNS record set for {{ e($record->hostname) }}?');">{!! csrf_field() !!}{{ method_field('DELETE') }}<button class="dns-delete" type="submit">Delete</button></form></td></tr>
                    @empty<tr><td colspan="7" class="dns-empty">No Kyven-managed subdomains have been created.</td></tr>@endforelse
                </tbody></table></div>
            </section>
        </div>
        <aside class="dns-stack dns-aside">
            <section class="dns-card green"><header class="dns-head"><h2>Add new domain</h2><small>DNS records created for this zone remain DNS-only.</small></header>
                <form class="dns-body" method="POST" action="{{ route('admin.kyven-addons.domains.store') }}">{!! csrf_field() !!}
                    <label class="field">Domain<input name="domain" required maxlength="253" placeholder="play.example.com" autocomplete="off"><small>Use a domain or subdomain inside the Cloudflare zone.</small></label>
                    <label class="field">Cloudflare Zone ID<input name="zone_id" required maxlength="32" pattern="[A-Fa-f0-9]{32}" placeholder="32-character zone ID" autocomplete="off"></label>
                    <label class="field">Record generation type<select name="record_type"><option value="auto">Automatic (A / AAAA / CNAME)</option><option value="a">A record (IPv4 only)</option><option value="cname">CNAME (hostname allocation alias only)</option></select><small>This setting applies to new subdomains only. Existing records are unchanged.</small></label>
                    <div class="dns-actions"><button class="dns-submit" type="submit">Add / update domain</button></div>
                </form>
            </section>
            <section class="dns-card orange dns-token"><header class="dns-head"><h2>Cloudflare API token</h2><small>Scoped token · encrypted in the panel database</small></header>
                <form class="dns-body" method="POST" action="{{ route('admin.kyven-addons.domains.token') }}">{!! csrf_field() !!}
                    <label class="field">API token<input type="password" name="cloudflare_api_token" maxlength="512" autocomplete="new-password" placeholder="{{ $tokenConfigured ? 'Saved token; leave blank to keep it' : 'Paste a scoped DNS token' }}"><small>{{ $tokenConfigured ? 'Token is configured and encrypted; it is never shown again.' : 'No API token is saved.' }} Grant Zone Read, DNS Read, and DNS Write only for the managed zones. Do not use a Global API Key.</small></label>
                    <label class="field">DNS TTL (seconds)<input type="number" name="dns_ttl" min="1" max="86400" value="{{ old('dns_ttl', $ttl) }}" required><small>Use 1 for Cloudflare automatic TTL, or a value from 60 to 86400 seconds. Applies to newly created DNS records.</small></label>
                    @if($tokenConfigured)<label class="field"><span><input type="checkbox" name="clear_cloudflare_token" value="1"> Remove saved token</span></label>@endif
                    <div class="dns-actions"><button class="dns-submit" type="submit">Save token</button></div>
                </form>
            </section>
            <section class="dns-card"><header class="dns-head"><h2>How records work</h2></header><div class="dns-body"><p class="dns-note">Automatic mode uses A or AAAA for an IP allocation and CNAME for a hostname alias. A non-default Minecraft port also gets an SRV record. Kyven only deletes record IDs it created.</p><p class="dns-note">Removing a domain is blocked while it still has Kyven-managed subdomains. Remove those rows first, then delete the domain.</p></div></section>
        </aside>
    </div>
</div>
@endsection
