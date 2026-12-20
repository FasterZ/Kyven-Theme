<?php

namespace Pterodactyl\Providers;

use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;
use Pterodactyl\Http\Middleware\AdminAuthenticate;
use Pterodactyl\Http\Middleware\KyvenLicenseMiddleware;
use Pterodactyl\Http\Middleware\RequireTwoFactorAuthentication;

class KyvenSupportServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        if ($this->app->routesAreCached()) {
            return;
        }

        Route::middleware(['web', 'auth', 'auth.session', RequireTwoFactorAuthentication::class, KyvenLicenseMiddleware::class])
            ->prefix('support')
            ->group(base_path('routes/kyven-support.php'));

        Route::middleware(['web', 'auth', 'auth.session', RequireTwoFactorAuthentication::class, AdminAuthenticate::class, KyvenLicenseMiddleware::class])
            ->prefix('admin')
            ->group(base_path('routes/kyven-support-admin.php'));
    }
}
