<?php

namespace Pterodactyl\Jobs\Billing;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Pterodactyl\Models\Egg;
use Pterodactyl\Models\KyvenBillingOrder;
use Pterodactyl\Models\KyvenBillingSubscription;
use Pterodactyl\Models\Server;
use Pterodactyl\Models\Objects\DeploymentObject;
use Pterodactyl\Services\Billing\BillingPeriod;
use Pterodactyl\Services\Servers\ServerCreationService;
use Pterodactyl\Services\Kyven\KyvenLicenseService;
use Throwable;

class ProvisionBillingOrder implements ShouldQueue
{
    use Dispatchable;
    use InteractsWithQueue;
    use Queueable;
    use SerializesModels;

    // License deferrals must remain queued for as long as the panel is unlicensed;
    // real provisioning exceptions are still bounded separately.
    public int $tries = 0;

    public int $maxExceptions = 3;

    public array $backoff = [30, 120, 300];

    public function __construct(public int $orderId)
    {
    }

    public function handle(ServerCreationService $creationService, KyvenLicenseService $licenses): void
    {
        if (!$licenses->isAuthorized()) {
            Log::notice('Kyven billing provisioning was deferred because the panel license is not authorized; the queued job will retry.', [
                'order_id' => $this->orderId,
                'retry_in_seconds' => 300,
            ]);
            $this->release(300);
            return;
        }

        $lock = Cache::lock('kyven-billing-provision:' . $this->orderId, 1800);
        if (!$lock->get()) {
            // Do not acknowledge this paid order while another worker owns the lock.
            // If that worker dies, the lease will expire and this job must run again.
            $this->release(60);
            return;
        }

        try {
            $this->provision($creationService);
        } finally {
            $lock->release();
        }
    }

    private function provision(ServerCreationService $creationService): void
    {
        $order = KyvenBillingOrder::query()->with(['plan', 'user'])->findOrFail($this->orderId);
        if ($order->kind !== 'plan_purchase' || $order->server_id || $order->status === 'provisioned') {
            return;
        }
        if (!in_array($order->status, ['paid', 'provisioning', 'provision_failed'], true)) {
            return;
        }

        $externalId = 'kyven-billing-' . $order->uuid;
        $existing = Server::query()->where('external_id', $externalId)->first();
        if ($existing) {
            $this->complete($order, $existing);
            return;
        }

        $order->status = 'provisioning';
        $order->provisioning_error = null;
        $order->save();

        try {
            $plan = $order->plan;
            if (!$plan || !$order->user_id || !$plan->egg_id || !$plan->location_id) {
                throw new \RuntimeException('The paid order is missing its customer or provisioning settings.');
            }

            $egg = Egg::query()->findOrFail($plan->egg_id);
            $images = is_array($egg->docker_images) ? array_values($egg->docker_images) : [];
            $image = $images[0] ?? ($egg->docker_image ?? null);
            if (!is_string($image) || $image === '') {
                throw new \RuntimeException('The plan Egg does not have a container image configured.');
            }

            $environment = is_array($plan->environment) ? $plan->environment : [];
            $serverName = trim((string) data_get($order->metadata, 'server_name', ''));
            if ($serverName === '') {
                $serverName = $plan->name . ' server';
            }

            $deployment = (new DeploymentObject())
                ->setLocations([(int) $plan->location_id])
                ->setPorts([]);

            $server = $creationService->handle([
                'external_id' => $externalId,
                'name' => $serverName,
                'description' => 'Provisioned through Kyven Billing order ' . $order->uuid,
                'owner_id' => $order->user_id,
                'egg_id' => $egg->id,
                'nest_id' => $egg->nest_id,
                'memory' => (int) $plan->memory_mb,
                'swap' => (int) $plan->swap_mb,
                'disk' => (int) $plan->disk_mb,
                'io' => (int) $plan->io_weight,
                'cpu' => (int) $plan->cpu_percent,
                'threads' => $plan->threads ?: null,
                'oom_disabled' => true,
                'startup' => (string) ($egg->startup ?? ''),
                'image' => $image,
                'database_limit' => (int) $plan->database_limit,
                'allocation_limit' => (int) $plan->allocation_limit,
                'backup_limit' => (int) $plan->backup_limit,
                'skip_scripts' => (bool) $plan->skip_install_script,
                'environment' => $environment,
                'start_on_completion' => false,
            ], $deployment);

            $this->complete($order, $server);
        } catch (Throwable $exception) {
            $order->refresh();
            $order->status = 'provision_failed';
            $order->provisioning_error = mb_substr($exception->getMessage(), 0, 2000);
            $order->save();
            throw $exception;
        }
    }

    private function complete(KyvenBillingOrder $order, Server $server): void
    {
        DB::transaction(function () use ($order, $server): void {
            $locked = KyvenBillingOrder::query()->whereKey($order->id)->lockForUpdate()->firstOrFail();
            $locked->server_id = $server->id;
            $locked->status = 'provisioned';
            $locked->provisioned_at = $locked->provisioned_at ?: now();
            $locked->provisioning_error = null;
            $locked->save();

            $subscription = KyvenBillingSubscription::query()
                ->where('initial_order_id', $locked->id)
                ->lockForUpdate()
                ->first();
            if ($subscription) {
                $subscription->server_id = $server->id;
                if ($subscription->status === 'pending' && $subscription->plan) {
                    $start = now();
                    $subscription->current_period_start_at = $start;
                    $subscription->current_period_end_at = BillingPeriod::add($start, $subscription->plan, $subscription->gateway_provider);
                    $subscription->next_billing_at = $subscription->current_period_end_at;
                    $subscription->status = 'active';
                }
                $subscription->save();
            }
        }, 5);
    }
}
