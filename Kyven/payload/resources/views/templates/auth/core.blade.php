@extends('templates/wrapper', [
    'css' => ['body' => 'bg-neutral-900']
])

@section('assets')
    @php($authTheme = app(\Pterodactyl\Services\Theme\PanelTheme::class)->get())
    @php($authIcon = $authTheme['icon'] ?: $authTheme['logo'])
    <title>{{ $authTheme['name'] }} · Secure panel access</title>
    <link rel="icon" sizes="any" href="{{ $authIcon }}">
    <link rel="apple-touch-icon" href="{{ $authTheme['logo'] }}">
    <meta name="theme-color" content="{{ $authTheme['sidebar'] }}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="{{ $authTheme['name'] }} · Game server control panel">
    <meta property="og:image" content="{{ url($authTheme['logo']) }}">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:image" content="{{ url($authTheme['logo']) }}">
    <style>
        html, body, #app { min-height: 100%; width: 100%; }
        html, body { margin: 0; padding: 0; }
        body { background: #0b0712; overflow-x: hidden; }
    </style>
    <script>
        window.KyvenAuthConfig = {
            brandName: @json($authTheme['name'] ?? config('app.name', 'Kyven')),
            brandLogo: @json($authTheme['logo'] ?? '/assets/kyven_logo.png'),
            registrationEnabled: @json((bool) config('kyven_auth.registration_enabled', true)),
            discordEnabled: @json((bool) (config('kyven_auth.discord.enabled', false)
                && filled(config('kyven_auth.discord.client_id'))
                && filled(config('kyven_auth.discord.client_secret'))
                && filled(config('kyven_auth.discord.redirect_uri')))),
            confirmationToken: @json(request()->is('auth/login/checkpoint')
                ? data_get(session()->get('auth_confirmation_token'), 'token_value')
                : null)
        };
    </script>
@endsection

@section('container')
    <div id="app"></div>
@endsection
