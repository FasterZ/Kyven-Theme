@extends('templates/wrapper', [
    'css' => ['body' => 'bg-neutral-900']
])

@section('assets')
    <style>
        html, body, #app { min-height: 100%; }
        body { margin: 0; background: #0b0712; }
    </style>
    <script>
        window.KyvenAuthConfig = {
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
