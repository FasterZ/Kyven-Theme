<?php

namespace Pterodactyl\Providers;

use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;
use Pterodactyl\Http\Middleware\AdminAuthenticate;
use Pterodactyl\Http\Middleware\RequireTwoFactorAuthentication;

class KyvenBillingServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        if ($this->app->routesAreCached()) {
            return;
        }

        Route::middleware(['web', 'auth', 'auth.session', RequireTwoFactorAuthentication::class])
            ->prefix('billing')
            ->group(base_path('routes/kyven-billing.php'));

        Route::middleware(['web', 'auth', 'auth.session', RequireTwoFactorAuthentication::class, AdminAuthenticate::class])
            ->prefix('admin/billing')
            ->group(base_path('routes/kyven-billing-admin.php'));

        // Provider callbacks are authenticated by signature over the raw body. They
        // must not use the browser session or CSRF middleware.
        Route::group([], base_path('routes/kyven-billing-webhooks.php'));
    }
}
