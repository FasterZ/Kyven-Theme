<?php

return [
    'enabled' => env('KYVEN_ADDONS_ENABLED', true),

    'hangar' => [
        'enabled' => env('KYVEN_HANGAR_ENABLED', true),
    ],

    'rcon' => [
        'enabled' => env('KYVEN_RCON_ENABLED', true),
        'timeout' => max(1, min(8, (int) env('KYVEN_RCON_TIMEOUT', 3))),
    ],

    'subdomains' => [
        'enabled' => env('KYVEN_SUBDOMAINS_ENABLED', false),
        'domain' => strtolower(trim((string) env('KYVEN_DNS_DOMAIN', ''), '.')),
        'zone_id' => trim((string) env('KYVEN_CLOUDFLARE_ZONE_ID', '')),
        'api_token' => trim((string) env('KYVEN_CLOUDFLARE_API_TOKEN', '')),
        'record_type' => in_array(strtoupper((string) env('KYVEN_DNS_RECORD_TYPE', 'AUTO')), ['AUTO', 'A', 'CNAME'], true) ? strtolower((string) env('KYVEN_DNS_RECORD_TYPE', 'auto')) : 'auto',
        'ttl' => max(1, min(86400, (int) env('KYVEN_DNS_TTL', 1))),
    ],

    // Google OAuth credentials are panel secrets and must be injected by the
    // operator. User Drive refresh/access tokens are stored encrypted in the DB.
    'google_drive' => [
        // Default on to preserve existing installations; the admin add-on manager
        // can disable all new Drive operations without disconnecting user-owned files.
        'enabled' => env('KYVEN_GOOGLE_DRIVE_ENABLED', true),
        'client_id' => trim((string) env('KYVEN_GOOGLE_DRIVE_CLIENT_ID', '')),
        'client_secret' => trim((string) env('KYVEN_GOOGLE_DRIVE_CLIENT_SECRET', '')),
        'redirect_uri' => trim((string) env('KYVEN_GOOGLE_DRIVE_REDIRECT_URI', '')),
    ],

    // SEO settings are persisted in the existing encrypted kyven_addon_settings row.
    'seo' => [],
];
