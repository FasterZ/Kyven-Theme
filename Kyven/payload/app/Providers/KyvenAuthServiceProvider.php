<?php

namespace Pterodactyl\Providers;

use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;
use Pterodactyl\Http\Middleware\KyvenLicenseMiddleware;

class KyvenAuthServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        if ($this->app->routesAreCached()) {
            return;
        }

        // Only Kyven's optional registration/Discord routes are licensed; the core
        // Pterodactyl login and password-recovery routes remain untouched.
        Route::middleware(['web', 'guest', KyvenLicenseMiddleware::class])
            ->prefix('auth')
            ->group(base_path('routes/kyven-auth.php'));
    }
}
