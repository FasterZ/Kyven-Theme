<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="robots" content="noindex,nofollow">
    <title>Kyven theme preview</title>
    <style>
        :root{--accent:#7f50f2;--bg:#09090b;--surface:#111113;--sidebar:#0d0d10;--text:#f4f4f5;--muted:#9999a4;--border:#2b2b30;--radius:12px;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color-scheme:dark}
        *{box-sizing:border-box}html,body{margin:0;min-height:100%;background:var(--bg);color:var(--text)}body{min-height:100vh;background-image:var(--wallpaper,none);background-position:center;background-size:cover}.shell{min-height:100vh;display:grid;grid-template-columns:230px minmax(0,1fr);background:color-mix(in srgb,var(--bg) 93%,transparent)}.sidebar{background:var(--sidebar);border-right:1px solid var(--border);padding:18px}.brand{display:flex;align-items:center;gap:10px;min-height:48px;font-weight:750;overflow:hidden}.brand img{width:34px;height:34px;object-fit:contain}.brand span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nav{display:grid;gap:6px;margin-top:26px}.nav div{padding:11px 12px;border-radius:8px;color:var(--muted);font-size:13px}.nav .active{color:var(--text);border-left:2px solid var(--accent);background:color-mix(in srgb,var(--accent) 14%,transparent)}main{min-width:0;padding:0 28px 35px}.top{height:66px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);color:var(--muted);font-size:12px}.account{display:flex;align-items:center;gap:10px}.avatar{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,var(--accent),#453078)}.links{display:flex;justify-content:flex-end;gap:14px;padding:16px 0 4px;font-size:12px}.links a{color:var(--accent);text-decoration:none}.announcement{display:none;margin:18px 0;padding:12px 14px;border-left:4px solid var(--accent);border-radius:var(--radius);background:var(--surface);font-size:13px}.heading{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin:20px 0 22px}.eyebrow{color:var(--muted);font-size:10px;letter-spacing:.12em;text-transform:uppercase}.heading h1{margin:5px 0;font-size:28px;letter-spacing:-.04em}.heading p{margin:0;color:var(--muted);font-size:13px}.button{border:1px solid color-mix(in srgb,var(--accent) 55%,var(--border));border-radius:8px;padding:10px 14px;color:white;background:var(--accent);font-weight:650}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.card{min-width:0;padding:16px;border:1px solid var(--border);border-radius:var(--radius);background:var(--surface)}.card h2,.card h3{margin:0 0 10px;font-size:14px}.card p{margin:6px 0;color:var(--muted);font-size:12px;line-height:1.5}.metric{font-size:24px;font-weight:750}.wide{grid-column:1/-1}.bar{height:8px;border-radius:10px;background:#25242a;overflow:hidden}.bar i{display:block;width:67%;height:100%;background:var(--accent)}.table{width:100%;border-collapse:collapse;font-size:12px}.table td{padding:10px 6px;border-bottom:1px solid var(--border)}.table tr:last-child td{border-bottom:0}.terminal{height:260px;overflow:hidden;background:#050607;border:1px solid var(--border);border-radius:var(--radius);padding:16px;color:#b7f2c5;font:12px/1.9 ui-monospace,SFMono-Regular,monospace}.footer{margin-top:24px;padding-top:15px;border-top:1px solid var(--border);color:var(--muted);font-size:11px;text-align:center}.console-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(210px,.8fr);gap:14px}.mini{display:grid;gap:14px}.preview-logo{max-width:100%;max-height:34px;object-fit:contain}@media(max-width:700px){.shell{grid-template-columns:66px minmax(0,1fr)}.sidebar{padding:12px 8px}.brand{justify-content:center}.brand span,.nav div:not(.active){display:none}.nav .active{font-size:0;text-align:center}.nav .active:after{content:'●';font-size:13px}main{padding:0 14px 24px}.top{height:54px}.links{justify-content:flex-start}.heading{align-items:flex-start;flex-direction:column}.heading h1{font-size:23px}.grid,.console-grid{grid-template-columns:minmax(0,1fr)}.wide{grid-column:auto}.terminal{height:220px}}
        .announcement:not([hidden]){display:flex;align-items:center;gap:10px}.announcement-text{flex:1;min-width:0}.announcement button{border:0;border-radius:6px;padding:3px 7px;background:transparent;color:var(--text);cursor:pointer}.announcement .button{white-space:nowrap}.footer-link{margin-left:8px}.card{transition:background-color .15s,border-color .15s,box-shadow .15s}html[data-card-style="banner"] .card{border-top:3px solid var(--accent)}html[data-card-style="flat"] .card{box-shadow:none;border-left:3px solid var(--accent)}html[data-card-style="compact"] .card{padding:10px}html[data-nav-style="filled"] .nav .active{border-left:0;background:var(--accent);color:#fff}html[data-nav-style="minimal"] .nav .active{border-left:0;background:transparent;color:var(--accent);padding-left:12px}html[data-density="compact"] .grid{gap:8px}html[data-density="compact"] .console-grid{gap:8px}html[data-stats-style="minimal"] .bar{display:none}html[data-stats-style="reversed"] .metric{color:var(--accent);text-align:right}.companion[hidden]{display:none}
    </style>
</head>
<body>
<div class="shell">
    <aside class="sidebar">
        <div class="brand"><img id="brand-logo" src="{{ $theme['logo'] }}" alt=""><span id="brand-name">{{ $theme['name'] }}</span></div>
        <nav class="nav" aria-label="Preview navigation"><div class="active">{{ $page === 'console' ? 'Console' : ($page === 'account' ? 'Account' : 'Dashboard') }}</div><div>Servers</div><div>Backups</div><div>Support</div></nav>
    </aside>
    <main>
        <header class="top"><span>Kyven Cloud · Live editor preview</span><span class="account"><span>Faster Z</span><i class="avatar companion" id="theme-companion"></i></span></header>
        <nav class="links"><a id="theme-support-link" href="#" hidden>Support ↗</a><a id="theme-discord-link" href="#" hidden>Discord ↗</a></nav>
        <div class="announcement" id="theme-announcement" hidden><span id="theme-announcement-icon" aria-hidden="true"></span><span class="announcement-text" id="theme-announcement-text"></span><a class="button" id="theme-cta" href="#" target="_blank" rel="noopener noreferrer" hidden></a><button type="button" id="theme-announcement-dismiss" aria-label="Dismiss announcement" hidden>×</button></div>
        @if($page === 'console')
            <section class="heading"><div><span class="eyebrow">Minecraft · Online</span><h1>Server console</h1><p>Watch activity and manage your game server.</p></div><button class="button">Restart</button></section>
            <div class="console-grid"><div class="terminal">[Server thread/INFO]: Starting Kyven preview server<br>[Server thread/INFO]: Done (2.41s)! For help, type "help"<br>[Server thread/INFO]: There are 4 of a max of 20 players online<br><br><span style="color:#a879ff">&gt;</span> say Welcome to Kyven</div><div class="mini"><div class="card"><h2>Resources</h2><p>CPU usage</p><div class="bar"><i style="width:32%"></i></div><p>Memory · 3.2 GB / 8 GB</p><div class="bar"><i style="width:40%"></i></div></div><div class="card"><h2>Server address</h2><p>mc.example.net:25565</p><button class="button">Copy address</button></div></div></div>
        @elseif($page === 'account')
            <section class="heading"><div><span class="eyebrow">Account workspace</span><h1>Account</h1><p>Manage profile details and security preferences.</p></div><button class="button">Edit profile</button></section>
            <div class="grid"><div class="card"><h2>Profile</h2><table class="table"><tr><td>Name</td><td>Faster Z</td></tr><tr><td>Email</td><td>user@example.com</td></tr></table></div><div class="card"><h2>Security</h2><p>Two-factor authentication</p><p style="color:#86efac">Enabled</p><button class="button">Manage security</button></div></div>
        @else
            <section class="heading"><div><span class="eyebrow">Your control room</span><h1>Dashboard</h1><p>Manage your game servers, console, files and backups.</p></div><button class="button">Create server</button></section>
            <div class="grid"><article class="card"><div class="eyebrow">Running · Minecraft</div><h2>Survival Realm</h2><p>mc.example.net:25565</p><div class="metric">18 / 40</div><p>Players online</p><div class="bar"><i style="width:46%"></i></div></article><article class="card"><div class="eyebrow">Running · Paper</div><h2>Community Hub</h2><p>hub.example.net:25565</p><div class="metric">2.8 GB</div><p>Memory in use</p><div class="bar"><i style="width:35%"></i></div></article><article class="card wide"><h2>Recent activity</h2><table class="table"><tr><td>Backup completed</td><td>Survival Realm</td><td>Just now</td></tr><tr><td>Server started</td><td>Community Hub</td><td>12 minutes ago</td></tr><tr><td>Plugin installed</td><td>Survival Realm</td><td>Today</td></tr></table></article></div>
        @endif
        <footer class="footer"><span id="theme-footer">{{ $theme['footer'] ?: ('Powered by ' . $theme['name']) }}</span><a class="footer-link" id="theme-footer-link" href="#" target="_blank" rel="noopener noreferrer" hidden>↗</a></footer>
    </main>
</div>
<script>
(() => {
    const initial = {!! json_encode($theme, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) !!};
    const safeExternalUrl = (value) => {
        if (typeof value !== 'string' || !value.trim()) return '';
        try {
            const url = new URL(value, window.location.origin);
            return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
        } catch (_) {
            return '';
        }
    };
    const apply = (theme) => {
        const t = { ...initial, ...(theme || {}) };
        const root = document.documentElement;
        const vars = { accent: '--accent', background: '--bg', surface: '--surface', sidebar: '--sidebar', text: '--text', muted: '--muted', border: '--border' };
        Object.keys(vars).forEach((key) => { if (/^#[0-9a-f]{6}$/i.test(t[key] || '')) root.style.setProperty(vars[key], t[key]); });
        root.style.setProperty('--radius', `${Math.max(0, Math.min(24, Number(t.radius || 0)))}px`);
        root.style.setProperty('--wallpaper', t.wallpaper ? `url("${String(t.wallpaper).replace(/["\\\n\r]/g, '')}")` : 'none');
        root.dataset.cardStyle = ['banner', 'flat', 'compact'].includes(t.card_style) ? t.card_style : 'banner';
        root.dataset.navStyle = ['outline', 'filled', 'minimal'].includes(t.nav_style) ? t.nav_style : 'outline';
        root.dataset.density = ['comfortable', 'compact'].includes(t.density) ? t.density : 'comfortable';
        root.dataset.statsStyle = ['default', 'reversed', 'minimal'].includes(t.stats_style) ? t.stats_style : 'default';
        document.title = `${t.name || 'Kyven'} · Theme preview`;
        document.getElementById('brand-name').textContent = t.name || 'Kyven';
        document.getElementById('brand-logo').src = t.logo || '/assets/kyven_cube_logo.png';
        document.getElementById('theme-footer').textContent = t.footer || `Powered by ${t.name || 'Kyven'}`;
        const footerLink = document.getElementById('theme-footer-link');
        const footerUrl = safeExternalUrl(t.footer_url);
        footerLink.href = footerUrl || '#';
        footerLink.hidden = !footerUrl;
        const supportLink = document.getElementById('theme-support-link');
        const supportUrl = safeExternalUrl(t.support_url);
        supportLink.textContent = `${t.support_label || 'Support'} ↗`;
        supportLink.href = supportUrl || '#';
        supportLink.hidden = !supportUrl;
        const discordLink = document.getElementById('theme-discord-link');
        const discordUrl = safeExternalUrl(t.discord_url);
        discordLink.href = discordUrl || '#';
        discordLink.hidden = !discordUrl;
        const companion = document.getElementById('theme-companion');
        companion.hidden = !t.companion;
        const announcement = document.getElementById('theme-announcement');
        const announcementText = document.getElementById('theme-announcement-text');
        const announcementIcon = document.getElementById('theme-announcement-icon');
        const dismiss = document.getElementById('theme-announcement-dismiss');
        const cta = document.getElementById('theme-cta');
        const hasAnnouncement = !!t.announcement_enabled && !!String(t.announcement || '').trim();
        announcementText.textContent = t.announcement || '';
        announcement.style.borderLeftColor = /^#[0-9a-f]{6}$/i.test(t.announcement_color || '') ? t.announcement_color : 'var(--accent)';
        announcementIcon.textContent = ({ info: 'ⓘ', megaphone: '⚑', check: '✓', warning: '⚠', fire: '🔥' })[t.announcement_icon] || 'ⓘ';
        announcement.hidden = !hasAnnouncement;
        dismiss.hidden = !hasAnnouncement || !t.announcement_dismissible;
        cta.textContent = t.cta_label || '';
        cta.href = safeExternalUrl(t.cta_url) || '#';
        cta.hidden = !hasAnnouncement || !t.cta_label || !safeExternalUrl(t.cta_url);
        const iconUrl = t.icon || t.logo || '/assets/kyven_cube_logo.png';
        let icon = document.querySelector('link[data-preview-icon]');
        if (!icon) { icon = document.createElement('link'); icon.rel = 'icon'; icon.dataset.previewIcon = '1'; document.head.appendChild(icon); }
        icon.href = iconUrl;
    };
    document.getElementById('theme-announcement-dismiss').addEventListener('click', () => {
        document.getElementById('theme-announcement').hidden = true;
    });
    window.addEventListener('message', (event) => {
        if (window.parent === window || event.source !== window.parent || event.origin !== window.location.origin || event.data?.type !== 'panel-theme-preview') return;
        apply(event.data.theme);
    });
    apply(initial);
    if (window.parent !== window) window.parent.postMessage({ type: 'panel-theme-ready' }, window.location.origin);
})();
</script>
</body>
</html>
