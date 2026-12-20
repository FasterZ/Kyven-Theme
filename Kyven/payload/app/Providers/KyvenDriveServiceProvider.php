<?php

namespace Pterodactyl\Providers;

use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;
use Pterodactyl\Http\Controllers\Auth\GoogleDriveOAuthController;

class KyvenDriveServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        if ($this->app->routesAreCached()) {
            return;
        }

        // OAuth state is authenticated and one-time; the callback itself cannot use
        // the API bearer header because Google returns the browser directly here.
        Route::middleware(['web', 'throttle:30,1'])
            ->get('/auth/kyven/google-drive/callback', [GoogleDriveOAuthController::class, 'callback'])
            ->name('kyven.drive.oauth.callback');
    }
}
