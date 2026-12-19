<?php

namespace Pterodactyl\Providers;

use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;
use Pterodactyl\Http\Middleware\AdminAuthenticate;
use Pterodactyl\Http\Middleware\KyvenLicenseMiddleware;
use Pterodactyl\Http\Middleware\RequireTwoFactorAuthentication;

class KyvenBillingServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        if ($this->app->routesAreCached()) {
            return;
        }

        Route::middleware(['web', 'auth', 'auth.session', RequireTwoFactorAuthentication::class, KyvenLicenseMiddleware::class])
            ->prefix('billing')
            ->group(base_path('routes/kyven-billing.php'));

        Route::middleware(['web', 'auth', 'auth.session', RequireTwoFactorAuthentication::class, AdminAuthenticate::class, KyvenLicenseMiddleware::class])
            ->prefix('admin/billing')
            ->group(base_path('routes/kyven-billing-admin.php'));

        // Signed payment callbacks remain available so paid orders, refunds, and
        // billing state can be reconciled even while a panel license is offline.
        // They have no customer-facing Kyven feature surface and must not use the
        // browser session or CSRF middleware.
        Route::group([], base_path('routes/kyven-billing-webhooks.php'));
    }
}
