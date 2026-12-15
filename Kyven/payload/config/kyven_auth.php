<?php

return [
    // Public registration is enabled by default to match Kyven's registration UI.
    // Set KYVEN_AUTH_REGISTRATION_ENABLED=false in .env to close it.
    'registration_enabled' => env('KYVEN_AUTH_REGISTRATION_ENABLED', true),

    'discord' => [
        'enabled' => env('KYVEN_DISCORD_ENABLED', false),
        'client_id' => env('KYVEN_DISCORD_CLIENT_ID', ''),
        'client_secret' => env('KYVEN_DISCORD_CLIENT_SECRET', ''),
        'redirect_uri' => env(
            'KYVEN_DISCORD_REDIRECT_URI',
            rtrim((string) env('APP_URL', 'http://localhost'), '/') . '/auth/discord/callback'
        ),
    ],
];
