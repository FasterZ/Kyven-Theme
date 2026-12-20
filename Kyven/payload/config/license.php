<?php

return [
    // Built-in Kyven license-service origin and its matching public Ed25519 key.
    // This pair is intentionally public. Never ship the signing private key or an
    // owner's license-server secret to a customer panel. Non-empty env overrides
    // remain available for owner testing and self-hosted installations.
    'service_url' => trim((string) (env('KYVEN_LICENSE_SERVICE_URL') ?: 'https://kyven-license-staging.vercel.app')),
    // kyven_theme is the identifier used by the licensing API contract; the owner
    // must create the matching product with this exact immutable identifier.
    'product_identifier' => (string) env('KYVEN_LICENSE_PRODUCT_IDENTIFIER', 'kyven_theme'),
    // Must match the Kyven product version configured in the license owner's console.
    'product_version' => (string) env('KYVEN_PRODUCT_VERSION', '1.5.2'),
    'panel_version' => (string) config('app.version', '1.15.3'),
    'public_key_base64' => trim((string) (env('KYVEN_LICENSE_PUBLIC_KEY_B64') ?: 'JGN/3BT6t3vzO+wP+8uufwSWPOruGjeabIOm1rvqtvs=')),

    // The cache holds only a signed server lease and lives outside the public root.
    'cache_path' => storage_path('app/private/kyven-license/lease.json'),
    'allow_offline_grace' => filter_var(env('KYVEN_LICENSE_OFFLINE_GRACE', true), FILTER_VALIDATE_BOOL),
    'timeout_seconds' => max(1, min(20, (int) env('KYVEN_LICENSE_TIMEOUT', 8))),
    'verification_interval_minutes' => max(1, min(60, (int) env('KYVEN_LICENSE_VERIFY_MINUTES', 5))),
];
