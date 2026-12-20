@extends('layouts.admin')
@section('title', 'SEO Manager')
@section('content-header')
    <h1>SEO Manager <small>Public metadata, crawler rules, and technical checks</small></h1>
    <ol class="breadcrumb"><li><a href="{{ route('admin.index') }}">Admin</a></li><li class="active">SEO Manager</li></ol>
@endsection
@section('content')
@php
    $pageForm = $editing ?? [
        'id' => '', 'page_name' => '', 'route' => '', 'enabled' => true,
        'title' => '', 'description' => '', 'keywords' => '', 'canonical_url' => '',
        'robots_index' => false, 'robots_follow' => true, 'og_title' => '',
        'og_description' => '', 'og_image' => '', 'twitter_card' => 'summary_large_image',
        'twitter_title' => '', 'twitter_description' => '', 'twitter_image' => '', 'json_ld' => '',
    ];
    $pageFormAction = $editing
        ? route('admin.seo.pages.update', ['id' => $editing['id']])
        : route('admin.seo.pages.store');
    $enabledPageCount = count(array_filter($pages, static fn (array $page): bool => (bool) ($page['enabled'] ?? false)));
    $warningCount = count(array_filter($analysis, static fn (array $issue): bool => in_array($issue['severity'], ['warning', 'error'], true)));
@endphp
<style>
    .kyven-seo { --seo-accent: var(--ba-accent, #4d35eb); --seo-muted: var(--ba-muted, #7b7895); }
    .kyven-seo .seo-box { border-radius: 11px; border-top: 2px solid var(--seo-accent); overflow: hidden; }
    .kyven-seo .seo-box > .box-body { padding: 18px; }
    .kyven-seo .seo-hero { display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:18px; margin-bottom:18px; }
    .kyven-seo .seo-hero p { max-width:850px; color:var(--seo-muted); margin:7px 0 0; }
    .kyven-seo .seo-tabs { display:flex; flex-wrap:wrap; gap:8px; margin:14px 0 20px; }
    .kyven-seo .seo-tabs a { display:inline-block; padding:8px 12px; border:1px solid var(--ba-border, #d8d5e8); border-radius:8px; background:rgba(127,127,127,.045); color:inherit; }
    .kyven-seo .seo-tabs a:hover { border-color:var(--seo-accent); text-decoration:none; }
    .kyven-seo .seo-stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:12px; }
    .kyven-seo .seo-stat { padding:15px; border:1px solid var(--ba-border, #ddd); border-radius:9px; background:rgba(127,127,127,.035); min-height:82px; }
    .kyven-seo .seo-stat strong { display:block; font-size:22px; line-height:1.25; }
    .kyven-seo .seo-stat span { display:block; color:var(--seo-muted); margin-top:4px; }
    .kyven-seo .seo-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(235px,1fr)); gap:14px; }
    .kyven-seo .seo-grid .form-group { margin-bottom:12px; }
    .kyven-seo .seo-grid .form-control { width:100%; max-width:none; }
    .kyven-seo .seo-grid .wide { grid-column:1/-1; }
    .kyven-seo .seo-help { color:var(--seo-muted); margin:5px 0 0; font-size:12px; line-height:1.5; }
    .kyven-seo .seo-switch { display:flex; align-items:flex-start; gap:10px; padding:12px; border:1px solid var(--ba-border, #ddd); border-radius:8px; min-height:66px; background:rgba(127,127,127,.03); }
    .kyven-seo .seo-switch input { margin:3px 0 0; accent-color:var(--seo-accent); width:17px; height:17px; flex:0 0 auto; }
    .kyven-seo .seo-switch strong { display:block; }
    .kyven-seo .seo-switch small { display:block; color:var(--seo-muted); margin-top:3px; font-weight:400; }
    .kyven-seo .seo-callout { border-left:4px solid var(--seo-accent); padding:11px 14px; background:rgba(127,127,127,.055); border-radius:5px; margin:12px 0 16px; }
    .kyven-seo .seo-preview-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:14px; }
    .kyven-seo .seo-preview { border:1px solid var(--ba-border, #ddd); border-radius:9px; padding:15px; background:#fff; color:#1c1b21; min-height:140px; }
    .kyven-seo .seo-preview .preview-url { color:#188038; font-size:12px; overflow-wrap:anywhere; }
    .kyven-seo .seo-preview .preview-title { color:#1a0dab; font-size:18px; margin:5px 0; overflow-wrap:anywhere; }
    .kyven-seo .seo-preview .preview-description { color:#4d5156; font-size:13px; line-height:1.45; }
    .kyven-seo .seo-social { border:1px solid var(--ba-border, #ddd); border-radius:9px; overflow:hidden; background:#f4f4f5; color:#24232a; min-height:140px; }
    .kyven-seo .seo-social .social-image { min-height:68px; display:flex; align-items:center; justify-content:center; color:#777; background:linear-gradient(135deg,#eee,#ddd); font-size:12px; overflow-wrap:anywhere; padding:10px; text-align:center; }
    .kyven-seo .seo-social .social-copy { padding:12px; }
    .kyven-seo .seo-social strong { display:block; margin-bottom:5px; }
    .kyven-seo .seo-social p { margin:0; color:#62616a; font-size:13px; }
    .kyven-seo .seo-table-wrap { overflow-x:auto; }
    .kyven-seo .seo-table { min-width:760px; }
    .kyven-seo .seo-table td { vertical-align:middle; }
    .kyven-seo .seo-badge { display:inline-block; padding:3px 8px; border-radius:999px; background:rgba(127,127,127,.12); font-size:12px; }
    .kyven-seo .seo-issue { padding:10px 12px; border-radius:7px; margin:8px 0; border:1px solid var(--ba-border, #ddd); }
    .kyven-seo .seo-issue.warning { border-left:4px solid #e8a32e; }
    .kyven-seo .seo-issue.error { border-left:4px solid #d9534f; }
    .kyven-seo .seo-issue.info { border-left:4px solid #3c8dbc; }
    .kyven-seo .seo-issue code { margin-right:8px; }
    .kyven-seo .seo-route-list { margin:0; padding-left:18px; }
    .kyven-seo pre { max-height:300px; overflow:auto; white-space:pre-wrap; overflow-wrap:anywhere; }
    .kyven-seo textarea.form-control { min-height:96px; font-family:inherit; }
    .kyven-seo textarea.code-editor { min-height:170px; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:12px; }
    .kyven-seo .counter { color:var(--seo-muted); float:right; font-size:12px; font-weight:400; }
    .kyven-seo .seo-actions { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .kyven-seo .seo-actions form { display:inline-flex; gap:6px; align-items:center; margin:0; }
    .kyven-seo .seo-subtitle { margin-top:0; }
    .kyven-seo .seo-save-row { position:sticky; bottom:0; z-index:2; background:rgba(255,255,255,.96); padding:12px 0 4px; border-top:1px solid var(--ba-border, #ddd); }
    @media(max-width:767px) { .kyven-seo .seo-box > .box-body { padding:13px; } .kyven-seo .seo-grid { grid-template-columns:1fr; } .kyven-seo .seo-grid .wide { grid-column:auto; } }
</style>
<div class="kyven-seo">
    @if(session('status'))<div class="alert alert-success" role="status">{{ session('status') }}</div>@endif
    @if($errors->any())<div class="alert alert-danger" role="alert"><strong>Please fix the following:</strong><ul style="margin:7px 0 0">@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif

    <div class="seo-hero">
        <div>
            <h2 style="margin:0">Technical SEO for public Kyven pages</h2>
            <p>Metadata is rendered in Laravel's initial HTML response before React loads. SEO records are limited to <code>/auth/login</code> and, only when available, <code>/auth/register</code>. The authenticated dashboard, account/server pages, admin area, and APIs are hard-excluded and remain protected by their existing routes.</p>
        </div>
        <span class="label label-default">No ranking score or guarantees</span>
    </div>

    <nav class="seo-tabs" aria-label="SEO Manager sections">
        <a href="#seo-overview">Overview &amp; analysis</a><a href="#seo-global">Global settings</a><a href="#seo-pages">Page metadata</a><a href="#seo-sitemap">Sitemap &amp; robots</a><a href="#seo-structured">Structured data</a><a href="#seo-verification">Verification</a>
    </nav>

    <section id="seo-overview" class="box seo-box">
        <div class="box-header with-border"><h3 class="box-title">Overview</h3></div>
        <div class="box-body">
            <div class="seo-stats">
                <div class="seo-stat"><strong>{{ $global['enabled'] ? 'Enabled' : 'Disabled' }}</strong><span>Global SEO output</span></div>
                <div class="seo-stat"><strong>{{ $global['indexing_enabled'] ? 'Allowed' : 'Blocked' }}</strong><span>Search indexing</span></div>
                <div class="seo-stat"><strong>{{ $enabledPageCount }}</strong><span>Enabled page records</span></div>
                <div class="seo-stat"><strong>{{ $warningCount }}</strong><span>Warnings and errors</span></div>
            </div>
            <div class="seo-callout"><strong>Security boundary:</strong> The SEO manager never changes route authorization or renders protected content. Unknown, authenticated, and sensitive paths receive <code>noindex, nofollow</code> regardless of saved metadata. <code>robots.txt</code> is only a crawler hint, not access control.</div>
            <h4 class="seo-subtitle">Actionable analysis</h4>
            @if(count($analysis) === 0)
                <div class="alert alert-success" role="status">No SEO issues were found in the supported public routes.</div>
            @else
                @foreach($analysis as $issue)
                    <div class="seo-issue {{ $issue['severity'] }}"><code>{{ strtoupper($issue['severity']) }}</code>@if($issue['route'])<strong>{{ $issue['route'] }}</strong> · @endif{{ $issue['message'] }}</div>
                @endforeach
            @endif
            <p class="seo-help">Analysis is a set of technical checks only. It does not query search engines, estimate rankings, or promise indexing.</p>
        </div>
    </section>

    <section id="seo-global" class="box seo-box">
        <div class="box-header with-border"><h3 class="box-title">Global SEO settings</h3></div>
        <div class="box-body">
            <form method="POST" action="{{ route('admin.seo.settings') }}">
                @csrf
                <div class="seo-grid">
                    <label class="seo-switch"><input type="hidden" name="enabled" value="0"><input type="checkbox" name="enabled" value="1" {{ old('enabled', $global['enabled'] ? '1' : '0') ? 'checked' : '' }}><span><strong>Enable SEO metadata</strong><small>Render configured metadata on eligible public routes.</small></span></label>
                    <label class="seo-switch"><input type="hidden" name="indexing_enabled" value="0"><input type="checkbox" name="indexing_enabled" value="1" {{ old('indexing_enabled', $global['indexing_enabled'] ? '1' : '0') ? 'checked' : '' }}><span><strong>Allow search indexing</strong><small>Global off always forces noindex/nofollow and an empty sitemap.</small></span></label>
                    <label class="seo-switch"><input type="hidden" name="sitemap_enabled" value="0"><input type="checkbox" name="sitemap_enabled" value="1" {{ old('sitemap_enabled', $global['sitemap_enabled'] ? '1' : '0') ? 'checked' : '' }}><span><strong>Publish sitemap URLs</strong><small>Only enabled, indexable public routes are listed.</small></span></label>
                    <div class="form-group"><label for="seo-default-title">Default website title</label><input class="form-control" id="seo-default-title" name="default_title" maxlength="255" value="{{ old('default_title', $global['default_title']) }}" data-preview-global-title><span class="counter" data-counter-for="seo-default-title"></span><p class="seo-help">Used when a page has no individual title.</p></div>
                    <div class="form-group"><label for="seo-title-suffix">Title suffix</label><input class="form-control" id="seo-title-suffix" name="title_suffix" maxlength="100" value="{{ old('title_suffix', $global['title_suffix']) }}" data-preview-suffix><p class="seo-help">Optional brand suffix appended to page titles.</p></div>
                    <div class="form-group"><label for="seo-title-separator">Title separator</label><select class="form-control" id="seo-title-separator" name="title_separator">@foreach(['|' => 'Vertical bar', '-' => 'Hyphen', '·' => 'Middle dot', '—' => 'Em dash', ':' => 'Colon'] as $separator => $label)<option value="{{ $separator }}" {{ old('title_separator', $global['title_separator']) === $separator ? 'selected' : '' }}>{{ $label }} ({{ $separator }})</option>@endforeach</select></div>
                    <div class="form-group"><label for="seo-default-description">Default meta description</label><textarea class="form-control" id="seo-default-description" name="default_description" maxlength="320" data-preview-global-description>{{ old('default_description', $global['default_description']) }}</textarea><span class="counter" data-counter-for="seo-default-description"></span><p class="seo-help">Suggested length: around 160 characters. Characters are counted locally.</p></div>
                    <div class="form-group"><label for="seo-default-keywords">Default keywords</label><input class="form-control" id="seo-default-keywords" name="default_keywords" maxlength="1000" value="{{ old('default_keywords', $global['default_keywords']) }}"><p class="seo-help">Optional comma-separated terms; search engines may ignore this tag.</p></div>
                    <div class="form-group"><label for="seo-canonical-base">Canonical base URL</label><input class="form-control" id="seo-canonical-base" name="canonical_base_url" maxlength="2048" value="{{ old('canonical_base_url', $global['canonical_base_url']) }}" placeholder="https://panel.example.com"><p class="seo-help">Enter only the site origin (scheme + host + optional port), with no path, query, or fragment.</p></div>
                    <div class="form-group"><label for="seo-default-image">Default SEO image</label><input class="form-control" id="seo-default-image" name="default_image" maxlength="2048" value="{{ old('default_image', $global['default_image']) }}" placeholder="/assets/seo-share.png or https://..."><p class="seo-help">Use HTTPS or a safe root-relative image. Root-relative images need the canonical base URL to become absolute.</p></div>
                    <div class="form-group"><label for="seo-language">Website language</label><input class="form-control" id="seo-language" name="language" maxlength="35" value="{{ old('language', $global['language']) }}" placeholder="en or bn-BD" required></div>
                    <div class="form-group"><label for="seo-locale">Open Graph locale</label><input class="form-control" id="seo-locale" name="locale" maxlength="20" value="{{ old('locale', $global['locale']) }}" placeholder="en_US or bn_BD" required></div>
                    <label class="seo-switch"><input type="hidden" name="default_index" value="0"><input type="checkbox" name="default_index" value="1" {{ old('default_index', $global['default_index'] ? '1' : '0') ? 'checked' : '' }}><span><strong>Default robots: index</strong><small>Page records may override this unless global indexing is disabled.</small></span></label>
                    <label class="seo-switch"><input type="hidden" name="default_follow" value="0"><input type="checkbox" name="default_follow" value="1" {{ old('default_follow', $global['default_follow'] ? '1' : '0') ? 'checked' : '' }}><span><strong>Default robots: follow</strong><small>Does not make private routes public.</small></span></label>
                    <div class="form-group wide"><label for="seo-robots-rules">Additional robots.txt directives</label><textarea id="seo-robots-rules" class="form-control code-editor" name="robots_rules" maxlength="4000" spellcheck="false" placeholder="User-agent: *&#10;Disallow: /private-preview/">{{ old('robots_rules', $global['robots_rules']) }}</textarea><p class="seo-help">Optional. Supported directives: User-agent, Allow, Disallow, and Crawl-delay. Kyven always appends hard-coded disallows for protected routes; Allow rules targeting protected paths are rejected. Custom rules apply only while SEO output and indexing are enabled; with indexing off, public pages remain crawlable so bots can observe noindex. Invalid legacy rules are ignored safely.</p></div>
                    <div class="form-group wide"><label for="seo-global-jsonld">Global structured data (JSON-LD)</label><textarea id="seo-global-jsonld" class="form-control code-editor" name="global_jsonld" maxlength="30000" spellcheck="false" placeholder="{&quot;@context&quot;:&quot;https://schema.org&quot;,&quot;@type&quot;:&quot;WebSite&quot;,&quot;name&quot;:&quot;Your verified site name&quot;}">{{ old('global_jsonld', $global['global_jsonld']) }}</textarea><p class="seo-help">One JSON object only, with <code>@context</code> set to <code>https://schema.org</code> and one allowed type. Use only facts you can verify.</p></div>
                    <div class="form-group"><label for="seo-google-verification">Google site-verification token</label><input id="seo-google-verification" class="form-control" name="google_verification" maxlength="255" value="{{ old('google_verification', $global['verification']['google']) }}" autocomplete="off"><p class="seo-help">Token only; do not paste a full meta tag.</p></div>
                    <div class="form-group"><label for="seo-bing-verification">Bing Webmaster token</label><input id="seo-bing-verification" class="form-control" name="bing_verification" maxlength="255" value="{{ old('bing_verification', $global['verification']['bing']) }}" autocomplete="off"><p class="seo-help">Token only; no submission is performed.</p></div>
                    <div class="form-group"><label for="seo-yandex-verification">Yandex verification token</label><input id="seo-yandex-verification" class="form-control" name="yandex_verification" maxlength="255" value="{{ old('yandex_verification', $global['verification']['yandex']) }}" autocomplete="off"><p class="seo-help">Token only; no submission is performed.</p></div>
                    <div class="form-group"><label for="seo-baidu-verification">Baidu verification token</label><input id="seo-baidu-verification" class="form-control" name="baidu_verification" maxlength="255" value="{{ old('baidu_verification', $global['verification']['baidu']) }}" autocomplete="off"><p class="seo-help">Token only; no submission is performed.</p></div>
                </div>
                <div class="seo-save-row"><button class="btn btn-primary" type="submit"><i class="fa fa-save"></i> Save global settings</button></div>
            </form>
        </div>
    </section>

    <section id="seo-pages" class="box seo-box">
        <div class="box-header with-border"><h3 class="box-title">Page-level metadata</h3></div>
        <div class="box-body">
            <p class="seo-help">Only the allowlisted guest-facing routes can be selected. The panel root is an authenticated dashboard redirect and is intentionally not indexable. Registration is available only when its feature and local license allow it.</p>
            <div class="form-group"><label for="seo-page-search">Search page records</label><input id="seo-page-search" class="form-control" type="search" placeholder="Filter by name, route, title, or status" data-seo-search></div>
            <div class="seo-table-wrap">
                <table class="table table-striped seo-table">
                    <thead><tr><th>Page</th><th>Route</th><th>Status</th><th>Meta title</th><th>Last SEO edit</th><th>Actions</th></tr></thead>
                    <tbody>
                    @forelse($pages as $id => $record)
                        @php($searchText = strtolower(($record['page_name'] ?? '') . ' ' . ($record['route'] ?? '') . ' ' . ($record['title'] ?? '') . ' ' . (($record['enabled'] ?? false) ? 'enabled' : 'disabled')))
                        <tr data-seo-row data-search="{{ $searchText }}">
                            <td><strong>{{ $record['page_name'] ?? 'Unnamed page' }}</strong><br><small>{{ $record['description'] ?? '' }}</small></td>
                            <td><code>{{ $record['route'] ?? '' }}</code></td>
                            <td><span class="seo-badge">{{ ($record['enabled'] ?? false) ? 'Enabled' : 'Disabled' }}</span><br><small>{{ ($record['robots_index'] ?? false) ? 'index' : 'noindex' }}, {{ ($record['robots_follow'] ?? false) ? 'follow' : 'nofollow' }}</small></td>
                            <td>{{ $record['title'] ?: 'Uses global fallback' }}</td>
                            <td>{{ $record['updated_at'] ?? 'Not recorded' }}</td>
                            <td>
                                <div class="seo-actions">
                                    <a class="btn btn-xs btn-default" href="{{ route('admin.seo.index', ['edit' => $id]) }}"><i class="fa fa-pencil"></i> Edit</a>
                                    @if(count($availableRoutes) > 0)
                                        <form method="POST" action="{{ route('admin.seo.pages.duplicate', ['id' => $id]) }}">
                                            @csrf
                                            <select class="form-control input-sm" name="target_route" aria-label="Duplicate metadata to route" required>@foreach($availableRoutes as $path => $routeOption)<option value="{{ $path }}">{{ $routeOption['label'] }}</option>@endforeach</select>
                                            <button class="btn btn-xs btn-default" type="submit" title="Create a disabled metadata draft"><i class="fa fa-clone"></i> Duplicate</button>
                                        </form>
                                    @endif
                                    <form method="POST" action="{{ route('admin.seo.pages.delete', ['id' => $id]) }}" onsubmit="return confirm('Delete this SEO record? The route will fall back to global metadata.');">
                                        @csrf @method('DELETE')
                                        <button class="btn btn-xs btn-danger" type="submit"><i class="fa fa-trash"></i> Delete</button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @empty
                        <tr data-seo-empty><td colspan="6">No page records yet. Use the editor below to add metadata for an eligible public route.</td></tr>
                    @endforelse
                    </tbody>
                </table>
            </div>

            <hr>
            <h4 id="seo-page-editor">{{ $editing ? 'Edit page metadata' : 'Add page metadata' }}</h4>
            @if($editing && isset($routeCatalog[$pageForm['route']]) && !$routeCatalog[$pageForm['route']]['available'])
                <div class="alert alert-warning">This route is currently unavailable. Its saved SEO record remains disabled and cannot be indexed until the route is public again.</div>
            @endif
            <form method="POST" action="{{ $pageFormAction }}">
                @csrf
                @if($editing) @method('PUT') @endif
                <div class="seo-grid">
                    <div class="form-group"><label for="seo-page-name">Page name</label><input id="seo-page-name" class="form-control" name="page_name" maxlength="120" required value="{{ old('page_name', $pageForm['page_name']) }}" placeholder="Sign-in page"></div>
                    <div class="form-group"><label for="seo-page-name">Page name</label><input id="seo-page-name" class="form-control" name="page_name" maxlength="120" required value="{{ old('page_name', $pageForm['page_name']) }}" placeholder="Sign-in page"></div>
                    <div class="form-group"><label for="seo-page-route">Supported public route</label><select id="seo-page-route" class="form-control" name="route" required>
                        <option value="">Select a public route</option>
                        @foreach($routeCatalog as $path => $routeOption)
                            @if($routeOption['available'] || ($editing && $pageForm['route'] === $path))
                                <option value="{{ $path }}" {{ old('route', $pageForm['route']) === $path ? 'selected' : '' }}>{{ $routeOption['label'] }} — {{ $path }}{{ $routeOption['available'] ? '' : ' (currently unavailable)' }}</option>
                            @endif
                        @endforeach
                    </select><p class="seo-help">Protected and unknown routes are not accepted.</p></div>
                    <label class="seo-switch"><input type="hidden" name="enabled" value="0"><input type="checkbox" name="enabled" value="1" {{ old('enabled', $pageForm['enabled'] ? '1' : '0') ? 'checked' : '' }}><span><strong>Enable this record</strong><small>Disabled records are always noindex and omitted from the sitemap.</small></span></label>
                    <div class="form-group"><label for="seo-page-title">Meta title <span class="counter" data-counter-for="seo-page-title"></span></label><input id="seo-page-title" class="form-control" name="title" maxlength="255" value="{{ old('title', $pageForm['title']) }}" data-preview-page-title><p class="seo-help">Suggested length: around 60 characters. Blank uses the global default.</p></div>
                    <div class="form-group"><label for="seo-page-description">Meta description <span class="counter" data-counter-for="seo-page-description"></span></label><textarea id="seo-page-description" class="form-control" name="description" maxlength="320" data-preview-page-description>{{ old('description', $pageForm['description']) }}</textarea><p class="seo-help">Suggested length: around 160 characters. Blank uses the global default.</p></div>
                    <div class="form-group"><label for="seo-page-keywords">Meta keywords</label><input id="seo-page-keywords" class="form-control" name="keywords" maxlength="1000" value="{{ old('keywords', $pageForm['keywords']) }}" placeholder="Comma-separated terms"></div>
                    <div class="form-group"><label for="seo-page-canonical">Canonical URL</label><input id="seo-page-canonical" class="form-control" name="canonical_url" maxlength="2048" value="{{ old('canonical_url', $pageForm['canonical_url']) }}" placeholder="Leave blank to use base URL + route"><p class="seo-help">Must be an absolute http(s) URL on the configured origin and the same allowlisted public route. Configure the canonical base first.</p></div>
                    <label class="seo-switch"><input type="hidden" name="robots_index" value="0"><input type="checkbox" name="robots_index" value="1" {{ old('robots_index', $pageForm['robots_index'] ? '1' : '0') ? 'checked' : '' }}><span><strong>Page robots: index</strong><small>Still requires global indexing and an enabled record.</small></span></label>
                    <label class="seo-switch"><input type="hidden" name="robots_follow" value="0"><input type="checkbox" name="robots_follow" value="1" {{ old('robots_follow', $pageForm['robots_follow'] ? '1' : '0') ? 'checked' : '' }}><span><strong>Page robots: follow</strong><small>Does not override protected-route exclusions.</small></span></label>
                    <div class="form-group"><label for="seo-og-title">Open Graph title</label><input id="seo-og-title" class="form-control" name="og_title" maxlength="255" value="{{ old('og_title', $pageForm['og_title']) }}" data-preview-og-title></div>
                    <div class="form-group"><label for="seo-og-description">Open Graph description</label><textarea id="seo-og-description" class="form-control" name="og_description" maxlength="320" data-preview-og-description>{{ old('og_description', $pageForm['og_description']) }}</textarea></div>
                    <div class="form-group"><label for="seo-og-image">Open Graph image</label><input id="seo-og-image" class="form-control" name="og_image" maxlength="2048" value="{{ old('og_image', $pageForm['og_image']) }}" data-preview-image placeholder="/assets/share.png or https://..."><p class="seo-help">Leave blank to use the global default image.</p></div>
                    <div class="form-group"><label for="seo-twitter-card">Twitter Card type</label><select id="seo-twitter-card" class="form-control" name="twitter_card"><option value="summary" {{ old('twitter_card', $pageForm['twitter_card']) === 'summary' ? 'selected' : '' }}>Summary</option><option value="summary_large_image" {{ old('twitter_card', $pageForm['twitter_card']) === 'summary_large_image' ? 'selected' : '' }}>Summary with large image</option></select></div>
                    <div class="form-group"><label for="seo-twitter-title">Twitter title</label><input id="seo-twitter-title" class="form-control" name="twitter_title" maxlength="255" value="{{ old('twitter_title', $pageForm['twitter_title']) }}"></div>
                    <div class="form-group"><label for="seo-twitter-description">Twitter description</label><textarea id="seo-twitter-description" class="form-control" name="twitter_description" maxlength="320">{{ old('twitter_description', $pageForm['twitter_description']) }}</textarea></div>
                    <div class="form-group"><label for="seo-twitter-image">Twitter image</label><input id="seo-twitter-image" class="form-control" name="twitter_image" maxlength="2048" value="{{ old('twitter_image', $pageForm['twitter_image']) }}" placeholder="Leave blank to use Open Graph/default image"></div>
                </div>
                <div class="seo-preview-grid" aria-live="polite">
                    <div><h5>Search-result preview</h5><div class="seo-preview"><div class="preview-url" data-preview-url>Configure a canonical base URL</div><div class="preview-title" data-preview-title>Page title preview</div><div class="preview-description" data-preview-description>Page description preview</div></div></div>
                    <div><h5>Social-sharing preview</h5><div class="seo-social"><div class="social-image" data-preview-image-label>No social image configured</div><div class="social-copy"><strong data-preview-og-title-label>Social title preview</strong><p data-preview-og-description-label>Social description preview</p></div></div></div>
                </div>
                <div class="form-group" style="margin-top:18px"><label for="seo-page-jsonld">Page-specific structured data (JSON-LD)</label><textarea id="seo-page-jsonld" class="form-control code-editor" name="json_ld" maxlength="30000" spellcheck="false">{{ old('json_ld', $pageForm['json_ld']) }}</textarea><p class="seo-help">Valid JSON object required, with <code>@context</code> set to <code>https://schema.org</code> and an allowed <code>@type</code>. Use only accurate facts. Ratings, reviews, offers, and prices are never auto-generated.</p></div>
                <div class="seo-save-row"><button class="btn btn-primary" type="submit"><i class="fa fa-save"></i> {{ $editing ? 'Save page record' : 'Create page record' }}</button>@if($editing)<a class="btn btn-default" href="{{ route('admin.seo.index') }}">Cancel edit</a>@endif</div>
            </form>
        </div>
    </section>

    <section id="seo-sitemap" class="box seo-box">
        <div class="box-header with-border"><h3 class="box-title">Dynamic sitemap.xml and robots.txt</h3></div>
        <div class="box-body">
            <div class="seo-grid">
                <div class="seo-stat"><strong>{{ $sitemapUrl ?: 'Not configured' }}</strong><span>Public sitemap URL</span></div>
                <div class="seo-stat"><strong>{{ count($sitemapEntries) }}</strong><span>Eligible URLs currently listed</span></div>
            </div>
            <p class="seo-help">The endpoints are generated dynamically, cached for five minutes, and cache-invalidated after saves. No reliable public-content modification timestamp exists in this SPA, so sitemap entries intentionally omit <code>lastmod</code>.</p>
            <h4>Current robots.txt response preview</h4><pre>{{ $robotsTxt }}</pre>
            <p class="seo-help">Hard-coded disallows cover admin, API, account, server, billing, support, password-reset, login-checkpoint, and OAuth callback paths. Custom <code>Allow</code> rules cannot target protected routes. Robots rules never replace authorization.</p>
            <h4>Current eligible sitemap URLs</h4>
            @if(count($sitemapEntries))<ul class="seo-route-list">@foreach($sitemapEntries as $entry)<li><code>{{ $entry }}</code></li>@endforeach</ul>@else<p>No URLs are currently eligible. Enable global SEO and indexing, set a canonical base URL, and enable/index a supported public page.</p>@endif
        </div>
    </section>

    <section id="seo-structured" class="box seo-box">
        <div class="box-header with-border"><h3 class="box-title">Global structured data</h3></div>
        <div class="box-body">
            <p>Save one optional site-level object such as <code>Organization</code> or <code>WebSite</code>. Page records may add <code>WebPage</code>, <code>BreadcrumbList</code>, or an applicable <code>SoftwareApplication</code>. The frontend emits one safely encoded JSON-LD graph on eligible public routes.</p>
            <p class="seo-help">Use only business and product facts you can substantiate. Kyven does not invent a company address, ratings, reviews, prices, availability, or ranking claims. JSON is validated before saving and script-sensitive characters are escaped during output.</p>
            <pre>{"@context":"https://schema.org","@type":"WebSite","name":"Your verified site name","url":"https://your-domain.example"}</pre>
            <p class="seo-help">The example is a format illustration only; replace every value with accurate site data before saving.</p>
        </div>
    </section>

    <section id="seo-verification" class="box seo-box">
        <div class="box-header with-border"><h3 class="box-title">Search-engine verification</h3></div>
        <div class="box-body">
            <p>Verification token fields are part of the Global settings form above. When SEO output is enabled, Kyven emits only the corresponding allowlisted verification meta tags on eligible public auth views.</p>
            <p class="seo-help">No Search Console, Bing Webmaster, Yandex, or Baidu API submission is implemented here. Saving a token does not verify or submit the site. Complete the external provider's verification steps yourself.</p>
        </div>
    </section>
</div>
<script>
(function () {
    'use strict';
    const manager = document.querySelector('.kyven-seo');
    if (!manager) return;

    const counters = manager.querySelectorAll('[data-counter-for]');
    const refreshCounters = function () {
        counters.forEach(function (counter) {
            const input = document.getElementById(counter.getAttribute('data-counter-for'));
            if (!input) return;
            const recommended = input.id.indexOf('description') !== -1 ? 160 : 60;
            counter.textContent = input.value.length + ' / ' + recommended + ' recommended';
        });
    };
    refreshCounters();
    manager.querySelectorAll('input[maxlength],textarea[maxlength]').forEach(function (input) {
        input.addEventListener('input', refreshCounters);
    });

    const pageSearch = manager.querySelector('[data-seo-search]');
    if (pageSearch) {
        pageSearch.addEventListener('input', function () {
            const query = pageSearch.value.trim().toLowerCase();
            manager.querySelectorAll('[data-seo-row]').forEach(function (row) {
                row.hidden = query !== '' && !(row.getAttribute('data-search') || '').includes(query);
            });
        });
    }

    const pageTitle = manager.querySelector('[data-preview-page-title]');
    const pageDescription = manager.querySelector('[data-preview-page-description]');
    const globalTitle = manager.querySelector('[data-preview-global-title]');
    const globalDescription = manager.querySelector('[data-preview-global-description]');
    const suffix = manager.querySelector('[data-preview-suffix]');
    const base = manager.querySelector('#seo-canonical-base');
    const route = manager.querySelector('#seo-page-route');
    const ogTitle = manager.querySelector('[data-preview-og-title]');
    const ogDescription = manager.querySelector('[data-preview-og-description]');
    const image = manager.querySelector('[data-preview-image]');
    const text = function (selector, value, fallback) {
        const node = manager.querySelector(selector);
        if (node) node.textContent = value || fallback;
    };
    const updatePreview = function () {
        let title = (pageTitle && pageTitle.value.trim()) || (globalTitle && globalTitle.value.trim()) || '';
        const brandSuffix = suffix ? suffix.value.trim() : '';
        if (brandSuffix && title && !title.toLowerCase().endsWith(brandSuffix.toLowerCase())) {
            title += ' ' + ((manager.querySelector('#seo-title-separator') || {}).value || '|') + ' ' + brandSuffix;
        }
        const description = (pageDescription && pageDescription.value.trim()) || (globalDescription && globalDescription.value.trim()) || '';
        const routePath = route ? route.value : '';
        const baseUrl = base ? base.value.trim().replace(/\/+$/, '') : '';
        text('[data-preview-title]', title, 'Add a page or default title');
        text('[data-preview-description]', description, 'Add a page or default description');
        text('[data-preview-url]', baseUrl && routePath ? baseUrl + routePath : 'Configure a canonical base URL');
        text('[data-preview-og-title-label]', (ogTitle && ogTitle.value.trim()) || title, 'Social title preview');
        text('[data-preview-og-description-label]', (ogDescription && ogDescription.value.trim()) || description, 'Social description preview');
        text('[data-preview-image-label]', (image && image.value.trim()) || (manager.querySelector('#seo-default-image') || {}).value || '', 'No social image configured');
    };
    [pageTitle, pageDescription, globalTitle, globalDescription, suffix, base, route, ogTitle, ogDescription, image, manager.querySelector('#seo-title-separator'), manager.querySelector('#seo-default-image')]
        .filter(Boolean).forEach(function (input) { input.addEventListener('input', updatePreview); input.addEventListener('change', updatePreview); });
    updatePreview();
})();
</script>
@endsection
