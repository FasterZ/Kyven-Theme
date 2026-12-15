@php($billingBrand = app(\Pterodactyl\Services\Theme\PanelTheme::class)->get())
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="robots" content="noindex,nofollow">
    <title>@yield('title', 'Billing') · {{ $billingBrand['name'] }}</title>
    <link rel="icon" href="{{ $billingBrand['icon'] ?: $billingBrand['logo'] }}">
    <style>
        :root{--accent:{{ $billingBrand['accent'] }};--bg:{{ $billingBrand['background'] }};--surface:{{ $billingBrand['surface'] }};--sidebar:{{ $billingBrand['sidebar'] }};--border:{{ $billingBrand['border'] }};--text:{{ $billingBrand['text'] }};--muted:{{ $billingBrand['muted'] }};--radius:{{ (int) $billingBrand['radius'] }}px;color-scheme:dark}
        *{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:15px/1.55 Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
        a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}button,input,select{font:inherit}button,.button{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 15px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:var(--text);cursor:pointer;text-decoration:none;font-weight:650}.button.primary,button.primary{background:var(--accent);border-color:var(--accent);color:#061018}.button.danger{color:#fecaca;border-color:#ef444455}.button:hover,button:hover{filter:brightness(1.08);text-decoration:none}.button[aria-disabled=true],button:disabled{opacity:.55;cursor:not-allowed}
        .topbar{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--sidebar) 94%,transparent);border-bottom:1px solid var(--border);backdrop-filter:blur(14px)}.topbar-inner{max-width:1180px;margin:auto;display:flex;align-items:center;gap:20px;padding:12px 22px}.brand{display:flex;align-items:center;gap:10px;color:var(--text);font-weight:800;font-size:16px}.brand img{width:32px;height:32px;object-fit:contain}.navlinks{display:flex;flex-wrap:wrap;gap:15px;margin-left:auto;font-size:13px}.navlinks a{color:var(--muted)}.navlinks a:hover{color:var(--text)}
        main{max-width:1180px;margin:0 auto;padding:30px 22px 64px}.page-head{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;margin:0 0 24px}.page-head h1{font-size:clamp(27px,4vw,36px);line-height:1.1;margin:0 0 8px;letter-spacing:-.03em}.page-head p{margin:0;color:var(--muted)}.actions{display:flex;flex-wrap:wrap;gap:9px}
        .grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px}.card{grid-column:span 12;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:19px;box-shadow:0 18px 50px #00000010}.card.half{grid-column:span 6}.card.third{grid-column:span 4}.card h2,.card h3{margin:0 0 10px;line-height:1.25}.muted,.help{color:var(--muted)}.big-number{font-size:34px;font-weight:800;letter-spacing:-.04em}.eyebrow{text-transform:uppercase;letter-spacing:.12em;font-size:11px;color:var(--muted);font-weight:750}.card-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}.card-head h2{margin:0}
        .table-wrap{width:100%;overflow:auto}table{width:100%;border-collapse:collapse;min-width:600px}th,td{text-align:left;vertical-align:middle;border-bottom:1px solid var(--border);padding:11px 10px}th{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}tr:last-child td{border-bottom:0}.status{display:inline-flex;align-items:center;border:1px solid var(--border);border-radius:99px;padding:3px 9px;font-size:12px;font-weight:700;text-transform:capitalize}.status.paid,.status.active,.status.provisioned{color:#86efac;border-color:#22c55e55}.status.pending,.status.provisioning,.status.past_due{color:#fde68a;border-color:#f59e0b55}.status.failed,.status.provision_failed,.status.ended{color:#fca5a5;border-color:#ef444455}
        .form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.field{display:flex;flex-direction:column;gap:6px}.field.full{grid-column:1/-1}.field label{font-weight:700}.field input,.field select,.field textarea{width:100%;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:9px;padding:10px 12px}.field input:focus,.field select:focus,.field textarea:focus{outline:2px solid color-mix(in srgb,var(--accent) 45%,transparent);border-color:var(--accent)}.notice{border:1px solid var(--border);border-radius:10px;padding:12px 14px;background:color-mix(in srgb,var(--accent) 8%,var(--surface));margin:12px 0;color:var(--text)}.notice.success{border-color:#22c55e66}.notice.error{border-color:#ef444466}.line{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:10px 0;border-bottom:1px solid var(--border)}.line:last-child{border-bottom:0}.empty{padding:28px;text-align:center;color:var(--muted)}.plan-card{display:flex;flex-direction:column;gap:12px}.plan-price{font-size:30px;font-weight:850;letter-spacing:-.04em}.plan-meta{display:flex;flex-wrap:wrap;gap:8px}.pill{border:1px solid var(--border);border-radius:99px;padding:3px 9px;font-size:12px;color:var(--muted)}.footer{max-width:1180px;margin:auto;padding:0 22px 28px;color:var(--muted);font-size:12px}
        @media(max-width:760px){.topbar-inner{flex-wrap:wrap;gap:10px}.navlinks{width:100%;margin-left:0;gap:12px}.page-head{flex-direction:column}.card.half,.card.third{grid-column:span 12}.form-grid{grid-template-columns:1fr}main{padding:22px 14px 48px}.topbar-inner{padding:12px 14px}}
    </style>
</head>
<body>
<header class="topbar"><div class="topbar-inner">
    <a class="brand" href="{{ route('billing.index') }}"><img src="{{ $billingBrand['logo'] }}" alt=""><span>{{ $billingBrand['name'] }} Billing</span></a>
    <nav class="navlinks" aria-label="Billing navigation">
        <a href="{{ route('billing.index') }}">Overview</a>
        <a href="{{ route('billing.plans') }}">Hosting plans</a>
        <a href="{{ route('billing.wallet') }}">Wallet</a>
        <a href="{{ route('billing.invoices') }}">Invoices</a>
        <a href="{{ route('index') }}">Panel</a>
    </nav>
</div></header>
<main>
    @if(session('status'))<div class="notice success" role="status">{{ session('status') }}</div>@endif
    @if($errors->any())<div class="notice error" role="alert"><strong>Please check this:</strong><ul style="margin:6px 0 0;padding-left:20px">@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif
    @yield('content')
</main>
<footer class="footer">Payments are confirmed server-side. A successful payment-provider redirect alone does not activate an order. Need help? Contact the panel administrator.</footer>
</body>
</html>
