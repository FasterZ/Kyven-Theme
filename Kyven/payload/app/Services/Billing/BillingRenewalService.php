<?php

namespace Pterodactyl\Services\Billing;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Pterodactyl\Models\KyvenBillingOrder;
use Pterodactyl\Models\KyvenBillingSubscription;
use Pterodactyl\Models\Server;
use Pterodactyl\Services\Servers\SuspensionService;
use Pterodactyl\Services\Kyven\KyvenLicenseService;
use Pterodactyl\Models\User;
use Throwable;

class BillingRenewalService
{
    public function __construct(
        private BillingSettings $settings,
        private BillingOrderService $orders,
        private WalletService $wallets,
        private SuspensionService $suspension,
        private KyvenLicenseService $licenses,
    ) {
    }

    public function restoreIfBillingSuspended(int $subscriptionId): void
    {
        // Keep signed payment callbacks usable during a license outage, but defer
        // Kyven server side effects until the license is authorized again.
        if (!$this->licenses->isAuthorized()) {
            return;
        }

        $this->unsuspendIfBillingSuspended($subscriptionId);
    }

    public function processDue(): void
    {
        KyvenBillingSubscription::query()
            ->whereIn('status', ['active', 'past_due'])
            ->whereNotNull('next_billing_at')
            ->where('next_billing_at', '<=', now())
            ->orderBy('next_billing_at')
            ->limit(100)
            ->get()
            ->each(function (KyvenBillingSubscription $subscription): void {
                try {
                    if ($subscription->renewal_mode === 'wallet') {
                        $this->chargeWallet($subscription->id);
                    }
                } catch (Throwable $exception) {
                    Log::warning('Kyven wallet renewal failed.', [
                        'subscription_id' => $subscription->id,
                        'exception' => $exception::class,
                    ]);
                }
            });

        KyvenBillingSubscription::query()
            ->where('status', 'past_due')
            ->whereNotNull('grace_until')
            ->where('grace_until', '<=', now())
            ->orderBy('grace_until')
            ->limit(100)
            ->pluck('id')
            ->each(fn (int $id) => $this->suspendForNonPayment($id));

        // Retry Wings synchronization if a renewal succeeded but the server could
        // not be unsuspended during the original payment callback.
        KyvenBillingSubscription::query()
            ->where('status', 'active')
            ->whereNotNull('billing_suspended_at')
            ->orderBy('billing_suspended_at')
            ->limit(100)
            ->pluck('id')
            ->each(fn (int $id) => $this->unsuspendIfBillingSuspended($id));

        KyvenBillingSubscription::query()
            ->where('cancel_at_period_end', true)
            ->whereIn('status', ['active', 'past_due'])
            ->whereNotNull('current_period_end_at')
            ->where('current_period_end_at', '<=', now())
            ->pluck('id')
            ->each(fn (int $id) => $this->endCancelledSubscription($id));
    }

    private function chargeWallet(int $subscriptionId): void
    {
        $shouldUnsuspend = false;
        DB::transaction(function () use ($subscriptionId, &$shouldUnsuspend): void {
            $subscription = KyvenBillingSubscription::query()->with(['plan', 'user', 'server'])
                ->whereKey($subscriptionId)->lockForUpdate()->first();
            if (!$subscription || $subscription->renewal_mode !== 'wallet'
                || !in_array($subscription->status, ['active', 'past_due'], true)
                || !$subscription->next_billing_at || $subscription->next_billing_at->isFuture()) {
                return;
            }
            if ($subscription->cancel_at_period_end) {
                return;
            }
            if (!$subscription->plan || !$subscription->user) {
                $subscription->status = 'ended';
                $subscription->save();
                return;
            }

            $order = $this->orders->createRenewalOrder($subscription);
            try {
                $this->wallets->debit(
                    $subscription->user,
                    (string) $order->amount,
                    'renewal',
                    'wallet-renewal:' . $order->uuid,
                    $order->uuid,
                    $order->description,
                    ['subscription_id' => $subscription->id],
                );

                $base = $subscription->current_period_end_at && $subscription->current_period_end_at->isFuture()
                    ? $subscription->current_period_end_at
                    : now();
                $subscription->current_period_start_at = $base;
                $subscription->current_period_end_at = BillingPeriod::add($base, $subscription->plan, $subscription->gateway_provider);
                $subscription->next_billing_at = $subscription->current_period_end_at;
                $subscription->grace_until = null;
                $subscription->status = 'active';
                if ($subscription->billing_suspended_at) {
                    $shouldUnsuspend = true;
                }
                $subscription->save();

                $order->status = 'paid';
                $order->payment_provider = 'wallet';
                $order->paid_at = now();
                $order->save();
                $order->invoice?->update(['status' => 'paid', 'paid_at' => now()]);
            } catch (\RuntimeException $exception) {
                if (!str_contains($exception->getMessage(), 'not sufficient')) {
                    throw $exception;
                }

                $settings = $this->settings->get();
                $subscription->status = 'past_due';
                $subscription->grace_until = now()->addDays(max(0, (int) $settings['grace_days']));
                $subscription->save();
                $order->status = 'past_due';
                $order->save();
            }
        }, 5);

        if ($shouldUnsuspend) {
            $this->unsuspendIfBillingSuspended($subscriptionId);
        }
    }

    private function suspendForNonPayment(int $subscriptionId): void
    {
        if (!$this->licenses->isAuthorized()) {
            return;
        }

        $subscription = KyvenBillingSubscription::query()->with('server')->find($subscriptionId);
        if (!$subscription || !$subscription->server || $subscription->billing_suspended_at) {
            return;
        }

        try {
            if (!$subscription->server->isSuspended()) {
                $this->suspension->toggle($subscription->server, SuspensionService::ACTION_SUSPEND);
                $subscription->billing_suspended_at = now();
                $subscription->save();
            }
        } catch (Throwable $exception) {
            Log::warning('Kyven could not suspend an overdue server.', [
                'subscription_id' => $subscriptionId,
                'server_id' => $subscription->server_id,
                'exception' => $exception::class,
            ]);
        }
    }

    private function endCancelledSubscription(int $subscriptionId): void
    {
        if (!$this->licenses->isAuthorized()) {
            return;
        }

        $subscription = KyvenBillingSubscription::query()->with('server')->find($subscriptionId);
        if (!$subscription || !$subscription->current_period_end_at || $subscription->current_period_end_at->isFuture()) {
            return;
        }

        $subscription->status = 'ended';
        $subscription->next_billing_at = null;
        $subscription->save();
        if ($subscription->server && !$subscription->billing_suspended_at && !$subscription->server->isSuspended()) {
            try {
                $this->suspension->toggle($subscription->server, SuspensionService::ACTION_SUSPEND);
                $subscription->billing_suspended_at = now();
                $subscription->save();
            } catch (Throwable $exception) {
                Log::warning('Kyven could not suspend a cancelled server at period end.', [
                    'subscription_id' => $subscriptionId,
                    'exception' => $exception::class,
                ]);
            }
        }
    }

    private function unsuspendIfBillingSuspended(int $subscriptionId): void
    {
        if (!$this->licenses->isAuthorized()) {
            return;
        }

        $subscription = KyvenBillingSubscription::query()->with('server')->find($subscriptionId);
        if (!$subscription || !$subscription->server || !$subscription->billing_suspended_at) {
            return;
        }

        try {
            if ($subscription->server->isSuspended()) {
                $this->suspension->toggle($subscription->server, SuspensionService::ACTION_UNSUSPEND);
            }
            $subscription->billing_suspended_at = null;
            $subscription->save();
        } catch (Throwable $exception) {
            Log::warning('Kyven could not unsuspend a renewed server.', [
                'subscription_id' => $subscriptionId,
                'server_id' => $subscription->server_id,
                'exception' => $exception::class,
            ]);
        }
    }
}
