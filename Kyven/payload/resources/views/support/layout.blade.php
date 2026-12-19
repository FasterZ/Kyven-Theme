@php($supportBrand = app(\Pterodactyl\Services\Theme\PanelTheme::class)->get())
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="robots" content="noindex,nofollow">
    <title>@yield('title', 'Support') · {{ $supportBrand['name'] }}</title>
    <link rel="icon" href="{{ $supportBrand['icon'] ?: $supportBrand['logo'] }}">
    <style>
        :root{--accent:{{ $supportBrand['accent'] }};--bg:{{ $supportBrand['background'] }};--surface:{{ $supportBrand['surface'] }};--sidebar:{{ $supportBrand['sidebar'] }};--border:{{ $supportBrand['border'] }};--text:{{ $supportBrand['text'] }};--muted:{{ $supportBrand['muted'] }};--radius:{{ (int)$supportBrand['radius'] }}px;color-scheme:dark}
        *{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:15px/1.55 Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}button,input,select,textarea{font:inherit}
        .topbar{position:sticky;top:0;z-index:5;background:var(--sidebar);border-bottom:1px solid var(--border)}.topbar-inner{max-width:1180px;margin:auto;display:flex;align-items:center;gap:18px;padding:12px 22px}.brand{display:flex;align-items:center;gap:10px;color:var(--text);font-weight:800;font-size:16px}.brand img{width:32px;height:32px;object-fit:contain}.navlinks{display:flex;flex-wrap:wrap;gap:15px;margin-left:auto;font-size:13px}.navlinks a{color:var(--muted)}.navlinks a:hover{color:var(--text)}
        main{max-width:1180px;margin:0 auto;padding:30px 22px 64px}.page-head{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;margin:0 0 24px}.page-head h1{font-size:clamp(25px,4vw,34px);line-height:1.15;margin:0 0 8px;letter-spacing:-.03em}.page-head p{margin:0;color:var(--muted)}.actions{display:flex;flex-wrap:wrap;gap:9px}.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:19px;box-shadow:0 18px 50px #00000010;margin-bottom:16px}.card h2,.card h3{margin:0 0 12px;line-height:1.25}.muted{color:var(--muted)}
        .button,button{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:9px 14px;border:1px solid var(--border);border-radius:9px;background:var(--surface);color:var(--text);cursor:pointer;text-decoration:none;font-weight:650}.button.primary,button.primary{background:var(--accent);border-color:var(--accent);color:#08080b}.button.danger,button.danger{color:#fecaca;border-color:#ef444455}.button:hover,button:hover{filter:brightness(1.08);text-decoration:none}.table-wrap{width:100%;overflow:auto}table{width:100%;border-collapse:collapse;min-width:720px}th,td{text-align:left;vertical-align:middle;border-bottom:1px solid var(--border);padding:11px 10px}th{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}tr:last-child td{border-bottom:0}
        .status,.priority,.unread{display:inline-flex;align-items:center;border:1px solid var(--border);border-radius:99px;padding:3px 9px;font-size:12px;font-weight:700;white-space:nowrap}.status.open,.status.in_progress{color:#fde68a;border-color:#f59e0b55}.status.waiting_customer{color:#93c5fd;border-color:#3b82f655}.status.resolved,.status.closed{color:#86efac;border-color:#22c55e55}.priority.urgent{color:#fca5a5;border-color:#ef444477}.priority.high{color:#fdba74;border-color:#f9731677}.unread{color:#fff;background:#8d7abb;border-color:#8d7abb}.empty{text-align:center;color:var(--muted);padding:32px 16px}
        .filters,.form-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px;align-items:end}.field{grid-column:span 3;display:flex;flex-direction:column;gap:6px}.field.wide{grid-column:span 6}.field.full{grid-column:1/-1}.field label{font-size:13px;font-weight:700}.field input,.field select,.field textarea{width:100%;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:9px;padding:10px 12px}.field textarea{min-height:150px;resize:vertical}.field input:focus,.field select:focus,.field textarea:focus{outline:2px solid color-mix(in srgb,var(--accent) 45%,transparent);border-color:var(--accent)}.help{font-size:12px;color:var(--muted);margin:0}.notice{border:1px solid var(--border);border-radius:10px;padding:12px 14px;background:color-mix(in srgb,var(--accent) 8%,var(--surface));margin:0 0 16px}.notice.success{border-color:#22c55e66}.notice.error{border-color:#ef444466}.footer{max-width:1180px;margin:auto;padding:0 22px 28px;color:var(--muted);font-size:12px}
        .ticket-meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;color:var(--muted);font-size:13px}.conversation{display:grid;gap:14px}.reply{border:1px solid var(--border);border-radius:12px;padding:16px;background:var(--surface)}.reply.internal{border-color:#d97706;background:color-mix(in srgb,#f59e0b 7%,var(--surface))}.reply-head{display:flex;justify-content:space-between;gap:12px;margin-bottom:10px;font-size:13px}.reply-body{white-space:pre-wrap;overflow-wrap:anywhere}.attachments{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.attachment{display:inline-flex;gap:8px;border:1px solid var(--border);border-radius:8px;padding:7px 10px;font-size:12px}.toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
        @media(max-width:760px){.topbar-inner{flex-wrap:wrap;gap:10px;padding:12px 14px}.navlinks{width:100%;margin-left:0;gap:12px}.page-head{flex-direction:column}main{padding:22px 14px 48px}.field,.field.wide{grid-column:1/-1}.reply-head{flex-direction:column;gap:3px}.footer{padding:0 14px 24px}}
    </style>
</head>
<body>
<header class="topbar"><div class="topbar-inner">
    <a class="brand" href="{{ route('support.tickets.index') }}"><img src="{{ $supportBrand['logo'] }}" alt=""><span>{{ $supportBrand['name'] }} Support</span></a>
    <nav class="navlinks" aria-label="Support navigation">
        <a href="{{ route('support.tickets.index') }}">My tickets</a>
        <a href="{{ route('support.tickets.create') }}">New ticket</a>
        <a href="{{ route('billing.index') }}">Billing</a>
        <a href="{{ route('index') }}">Panel</a>
    </nav>
</div></header>
<main>
    @if(session('status'))<div class="notice success" role="status">{{ session('status') }}</div>@endif
    @if($errors->any())<div class="notice error" role="alert"><strong>Please check this:</strong><ul style="margin:6px 0 0;padding-left:20px">@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif
    @yield('content')
</main>
<footer class="footer">Support messages and attachments are visible only to the ticket owner and panel root administrators. Email notifications are disabled.</footer>
</body>
</html>
