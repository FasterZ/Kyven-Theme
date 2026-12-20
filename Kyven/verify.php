<?php
declare(strict_types=1);
$package = __DIR__;
$panel = $argv[1] ?? '--package';
$packageOnly = $panel === '--package';
$root = $packageOnly ? $package.'/payload' : realpath($panel);
if (!$root || !is_dir($root)) { fwrite(STDERR, "Invalid panel directory.\n"); exit(1); }
$manifest = json_decode(file_get_contents($package.'/package-manifest.json'), true, 512, JSON_THROW_ON_ERROR);
$errors = [];
$manifestFiles = $manifest['files'] ?? null;
if (!is_array($manifestFiles)) {
    $errors[] = 'Package manifest has no file index';
    $manifestFiles = [];
}
$indexPath = $package.'/payload-files.txt';
$indexLines = is_file($indexPath) ? file($indexPath, FILE_IGNORE_NEW_LINES) : false;
$indexedFiles = [];
if ($indexLines === false) {
    $errors[] = 'Package payload file index is missing or unreadable';
} else {
    foreach ($indexLines as $relative) {
        $segments = explode('/', $relative);
        if ($relative === '' || str_starts_with($relative, '/') || str_contains($relative, chr(92))
            || str_contains($relative, chr(13)) || in_array('', $segments, true)
            || in_array('.', $segments, true) || in_array('..', $segments, true)
            || in_array('node_modules', $segments, true)) {
            $errors[] = 'Unsafe or excluded payload index path: '.$relative;
            continue;
        }
        if (isset($indexedFiles[$relative])) {
            $errors[] = 'Duplicate payload index path: '.$relative;
            continue;
        }
        $indexedFiles[$relative] = true;
    }
}
$manifestPaths = array_keys($manifestFiles);
$indexPaths = array_keys($indexedFiles);
sort($manifestPaths, SORT_STRING);
sort($indexPaths, SORT_STRING);
if ($manifestPaths !== $indexPaths) $errors[] = 'Payload file index does not match the package manifest';
foreach ($manifestFiles as $relative => $hash) {
    $segments = explode('/', (string) $relative);
    if ($relative === '' || str_starts_with((string) $relative, '/') || str_contains((string) $relative, chr(92))
        || in_array('', $segments, true) || in_array('.', $segments, true) || in_array('..', $segments, true)
        || in_array('node_modules', $segments, true)) { $errors[] = 'Unsafe manifest path'; continue; }
    $file = $root.'/'.$relative;
    if (!is_file($file) || !is_string($hash) || !hash_equals($hash, hash_file('sha256', $file))) $errors[] = 'Missing or changed: '.$relative;
}
$assets = json_decode(file_get_contents($root.'/public/assets/manifest.json'), true, 512, JSON_THROW_ON_ERROR);
foreach ($assets as $asset) {
    $src = $asset['src'] ?? '';
    if (!str_starts_with($src, '/assets/') || str_contains($src, '..')) { $errors[] = 'Invalid asset path'; continue; }
    $file = $root.'/public'.$src;
    if (!is_file($file)) { $errors[] = 'Missing frontend asset: '.$src; continue; }
    if (!empty($asset['integrity'])) {
        [$algorithm, $expected] = explode('-', $asset['integrity'], 2);
        if (!in_array($algorithm, ['sha256','sha384','sha512'], true) || !hash_equals($expected, base64_encode(hash_file($algorithm, $file, true)))) $errors[] = 'Frontend integrity mismatch: '.$src;
    }
}
$themeEditorScript = $root.'/public/assets/theme-editor-admin.js';
if (!is_file($themeEditorScript)) $errors[] = 'Missing live theme editor script';
$themeEditorView = $root.'/resources/views/admin/theme.blade.php';
if (!is_file($themeEditorView) || strpos(file_get_contents($themeEditorView), '/assets/theme-editor-admin.js') === false) {
    $errors[] = 'Theme editor view does not load its browser script';
}
$seoView = $root.'/resources/views/admin/seo/index.blade.php';
$seoWrapper = $root.'/resources/views/templates/wrapper.blade.php';
$seoAdminLayout = $root.'/resources/views/layouts/admin.blade.php';
$seoService = $root.'/app/Services/Kyven/SeoManager.php';
$seoAdminController = $root.'/app/Http/Controllers/Admin/SeoManagerController.php';
$seoPublicController = $root.'/app/Http/Controllers/Seo/PublicSeoController.php';
$seoProvider = $root.'/app/Providers/KyvenSeoServiceProvider.php';
$seoRoutes = $root.'/routes/kyven-seo-admin.php';
if (!is_file($seoView) || !is_file($seoWrapper) || !is_file($seoAdminLayout)
    || !is_file($seoService) || !is_file($seoAdminController) || !is_file($seoPublicController)
    || !is_file($seoProvider) || !is_file($seoRoutes)) {
    $errors[] = 'SEO service, controllers, provider/routes, server-rendered wrapper, or protected admin view is missing';
} else {
    if (!str_contains(file_get_contents($seoWrapper), 'metadataForRequest(request())')) $errors[] = 'Server-rendered SEO metadata hook is missing from the public HTML wrapper';
    if (!str_contains(file_get_contents($seoAdminLayout), 'noindex, nofollow')) $errors[] = 'Admin layout is missing its noindex protection';
    $seoViewContents = file_get_contents($seoView);
    foreach (['robots_rules', 'global_jsonld', 'google_verification', 'bing_verification', 'yandex_verification', 'baidu_verification'] as $field) {
        if (!str_contains($seoViewContents, 'name="'.$field.'"')) $errors[] = 'SEO management form is missing field: '.$field;
    }
    if (!str_contains(file_get_contents($root.'/config/app.php'), 'KyvenSeoServiceProvider::class')) $errors[] = 'SEO service provider is not registered';
}
$dashboardSrc = $assets['dashboard.js']['src'] ?? '';
if (!str_starts_with($dashboardSrc, '/assets/') || str_contains($dashboardSrc, '..')) {
    $errors[] = 'Missing dashboard bundle entry';
} else {
    $dashboardFile = $root.'/public'.$dashboardSrc;
    if (!is_file($dashboardFile)) {
        $errors[] = 'Missing dashboard bundle: '.$dashboardSrc;
    } else {
        $dashboardBundle = file_get_contents($dashboardFile);
        foreach (['/billing', '/support/tickets', '/admin/support/tickets'] as $navigationPath) {
            if (strpos($dashboardBundle, $navigationPath) === false) $errors[] = 'Dashboard navigation link missing: '.$navigationPath;
        }
    }
}
if (!$packageOnly && !$errors) {
    require $root.'/vendor/autoload.php';
    $app = require $root.'/bootstrap/app.php';
    $app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
    foreach ([
        'admin.theme', 'admin.theme.preview', 'admin.kyven-addons', 'admin.kyven-addons.update', 'admin.kyven-addons.cloudflare.test', 'admin.kyven-addons.orphaned.delete', 'kyven.drive.oauth.callback',
        'admin.seo.index', 'admin.seo.settings', 'admin.seo.pages.store', 'admin.seo.pages.update', 'admin.seo.pages.delete', 'admin.seo.pages.duplicate',
        'kyven.seo.sitemap', 'kyven.seo.robots',
        'billing.index', 'billing.plans', 'billing.orders.create', 'billing.orders.show', 'billing.orders.wallet',
        'billing.orders.gateway', 'billing.payments.razorpay.verify', 'billing.wallet', 'billing.wallet.topups',
        'billing.invoices', 'billing.invoices.show', 'billing.subscriptions.cancel', 'billing.webhooks.razorpay',
        'billing.webhooks.nowpayments', 'admin.billing.index', 'admin.billing.settings', 'admin.billing.plans',
        'admin.billing.orders', 'admin.billing.subscriptions',
        'support.tickets.index', 'support.tickets.create', 'support.tickets.store', 'support.tickets.show',
        'support.tickets.reply', 'support.tickets.close', 'support.tickets.reopen', 'support.tickets.unread-count',
        'support.tickets.attachments.download', 'admin.support.tickets.index', 'admin.support.tickets.show',
        'admin.support.tickets.update', 'admin.support.tickets.reply', 'admin.support.tickets.note',
        'admin.support.tickets.unread-count', 'admin.support.tickets.attachments.download',
    ] as $route) {
        if (!Illuminate\Support\Facades\Route::has($route)) $errors[] = 'Required Kyven route missing: '.$route;
    }
    $driveRoutes = array_filter(Illuminate\Support\Facades\Route::getRoutes()->getRoutes(), static fn ($route): bool => str_contains($route->uri(), 'kyven/drive'));
    if (count($driveRoutes) < 5) $errors[] = 'Google Drive server backup routes are missing';
    if (!str_contains(file_get_contents($root.'/app/Console/Kernel.php'), 'ScheduleGoogleDriveBackupsCommand')) {
        $errors[] = 'Google Drive backup scheduler is not registered';
    }
    foreach ([
        'admin.support.tickets.index', 'admin.support.tickets.show', 'admin.support.tickets.update',
        'admin.support.tickets.reply', 'admin.support.tickets.note', 'admin.support.tickets.unread-count',
        'admin.support.tickets.attachments.download',
    ] as $routeName) {
        $registeredRoute = Illuminate\Support\Facades\Route::getRoutes()->getByName($routeName);
        if ($registeredRoute && !in_array(Pterodactyl\Http\Middleware\AdminAuthenticate::class, $registeredRoute->gatherMiddleware(), true)) {
            $errors[] = 'Support management route is missing root-admin authorization: '.$routeName;
        }
    }
    foreach ([
        'admin.seo.index', 'admin.seo.settings', 'admin.seo.pages.store',
        'admin.seo.pages.update', 'admin.seo.pages.delete', 'admin.seo.pages.duplicate',
    ] as $routeName) {
        $registeredRoute = Illuminate\Support\Facades\Route::getRoutes()->getByName($routeName);
        if (!$registeredRoute || !in_array(Pterodactyl\Http\Middleware\AdminAuthenticate::class, $registeredRoute->gatherMiddleware(), true)) {
            $errors[] = 'SEO administration route is missing root-admin authorization: '.$routeName;
        }
        if ($registeredRoute && !in_array('web', (array) $registeredRoute->getAction('middleware'), true)) {
            $errors[] = 'SEO administration route is missing the web/CSRF middleware group: '.$routeName;
        }
    }
    foreach (['kyven.seo.sitemap' => 'sitemap.xml', 'kyven.seo.robots' => 'robots.txt'] as $routeName => $uri) {
        $registeredRoute = Illuminate\Support\Facades\Route::getRoutes()->getByName($routeName);
        if (!$registeredRoute || $registeredRoute->uri() !== $uri || !in_array('web', (array) $registeredRoute->getAction('middleware'), true)) {
            $errors[] = 'Public SEO endpoint is missing or has an unexpected URI/web middleware group: '.$routeName;
        }
    }
    foreach ([
        'kyven_subdomains', 'kyven_addon_settings',
        'kyven_billing_plans', 'kyven_billing_wallets', 'kyven_billing_orders', 'kyven_billing_invoices',
        'kyven_billing_wallet_transactions', 'kyven_billing_payments', 'kyven_billing_subscriptions', 'kyven_billing_webhook_events',
        'kyven_support_tickets', 'kyven_support_ticket_replies', 'kyven_support_ticket_attachments', 'kyven_support_ticket_reads',
        'kyven_dns_domains', 'kyven_drive_connections', 'kyven_drive_backups',
    ] as $table) {
        if (!Illuminate\Support\Facades\Schema::hasTable($table)) $errors[] = 'Kyven add-on table missing: '.$table;
    }
    foreach (['banner_image','icon_image'] as $column) {
        if (!Illuminate\Support\Facades\Schema::hasColumn('eggs', $column)) $errors[] = 'Egg artwork column missing: '.$column;
    }
    $theme = app(Pterodactyl\Services\Theme\PanelTheme::class)->get();
    foreach (['logo','icon','wallpaper'] as $key) {
        $url = $theme[$key] ?? '';
        if (str_starts_with($url, '/assets/') && !is_file($root.'/public'.$url)) $errors[] = 'Configured theme image missing: '.$key;
    }
}
if ($errors) { fwrite(STDERR, implode("\n", $errors)."\n"); exit(1); }
echo 'PASS: '.count($manifest['files']).' files, '.count($assets).' frontend assets'.($packageOnly ? ', package integrity and Billing/Support navigation' : ', Laravel boot, Kyven routes/tables and Egg artwork schema').".\n";
