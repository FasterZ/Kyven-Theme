<?php

declare(strict_types=1);

namespace Pterodactyl\Providers;

use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;
use Pterodactyl\Http\Middleware\AdminAuthenticate;
use Pterodactyl\Http\Middleware\RequireTwoFactorAuthentication;

final class KyvenSeoServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        if ($this->app->routesAreCached()) {
            return;
        }

        // Public responses expose metadata and allowlisted URLs only. They do not
        // change or bypass the panel's existing authentication routes.
        Route::middleware(['web'])->group(function (): void {
            Route::get('/sitemap.xml', [\Pterodactyl\Http\Controllers\Seo\PublicSeoController::class, 'sitemap'])
                ->name('kyven.seo.sitemap');
            Route::get('/robots.txt', [\Pterodactyl\Http\Controllers\Seo\PublicSeoController::class, 'robots'])
                ->name('kyven.seo.robots');
        });

        // SEO controls are available to root administrators independently of
        // optional paid modules. The normal web stack supplies session and CSRF.
        Route::middleware([
            'web',
            'auth',
            'auth.session',
            RequireTwoFactorAuthentication::class,
            AdminAuthenticate::class,
        ])->prefix('admin/seo')->name('admin.seo.')->group(base_path('routes/kyven-seo-admin.php'));
    }
}
