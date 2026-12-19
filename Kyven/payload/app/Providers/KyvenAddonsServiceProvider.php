<?php

namespace Pterodactyl\Providers;

use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\ServiceProvider;
use Pterodactyl\Events\Server\Deleting;
use Pterodactyl\Services\Kyven\CloudflareDnsService;
use Pterodactyl\Services\Kyven\KyvenAddonSettings;
use Throwable;

class KyvenAddonsServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        app(KyvenAddonSettings::class)->apply();

        Event::listen(Deleting::class, function (Deleting $event): void {
            try {
                app(CloudflareDnsService::class)->deleteServerRecords($event->server);
            } catch (Throwable $exception) {
                // The DNS row uses null-on-delete, so admins can retry cleanup after server deletion.
                Log::warning('Kyven could not clean up DNS records during server deletion.', [
                    'server_id' => $event->server->id,
                    'exception' => $exception::class,
                ]);
            }
        });
    }
}
