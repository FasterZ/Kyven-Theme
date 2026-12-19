<?php

namespace Pterodactyl\Services\Billing;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Pterodactyl\Models\KyvenBillingInvoice;
use Pterodactyl\Models\KyvenBillingOrder;
use Pterodactyl\Models\KyvenBillingPlan;
use Pterodactyl\Models\KyvenBillingSubscription;
use Pterodactyl\Models\KyvenBillingPayment;
use Pterodactyl\Models\User;
use RuntimeException;

class BillingOrderService
{
    public function __construct(private WalletService $wallets)
    {
    }

    public function createPlanOrder(User $user, KyvenBillingPlan $plan, string $serverName): KyvenBillingOrder
    {
        if (!$plan->is_active || !$plan->egg_id || !$plan->location_id) {
            throw new RuntimeException('This hosting plan is not currently available.');
        }

        return DB::transaction(function () use ($user, $plan, $serverName) {
            $order = KyvenBillingOrder::query()->create([
                'uuid' => (string) Str::uuid(),
                'user_id' => $user->id,
                'plan_id' => $plan->id,
                'kind' => 'plan_purchase',
                'status' => 'pending',
                'description' => $plan->name,
                'amount' => $plan->amount,
                'currency' => 'USD',
                'metadata' => ['server_name' => $serverName],
            ]);

            $this->createInvoice($order, [[
                'description' => $plan->name . ' hosting (' . $plan->cycle_label . ')',
                'quantity' => 1,
                'unit_amount' => (string) $plan->amount,
                'total' => (string) $plan->amount,
            ]]);

            return $order;
        });
    }

    public function createWalletTopUp(User $user, string $amount, string $provider): KyvenBillingOrder
    {
        return DB::transaction(function () use ($user, $amount, $provider) {
            $order = KyvenBillingOrder::query()->create([
                'uuid' => (string) Str::uuid(),
                'user_id' => $user->id,
                'kind' => 'wallet_topup',
                'status' => 'pending',
                'description' => 'Wallet top-up',
                'amount' => $amount,
                'currency' => 'USD',
                'payment_provider' => $provider,
                'metadata' => ['wallet_topup' => true],
            ]);

            $this->createInvoice($order, [[
                'description' => 'Kyven wallet credit',
                'quantity' => 1,
                'unit_amount' => $amount,
                'total' => $amount,
            ]]);

            return $order;
        });
    }

    public function createRenewalOrder(KyvenBillingSubscription $subscription): KyvenBillingOrder
    {
        $subscription->loadMissing('plan');
        if (!$subscription->plan || !$subscription->user_id) {
            throw new RuntimeException('The subscription is missing its owner or plan.');
        }

        $periodKey = optional($subscription->next_billing_at)->toIso8601String() ?: now()->toIso8601String();
        $idempotencyKey = 'renewal:' . $subscription->id . ':' . sha1($periodKey);

        return DB::transaction(function () use ($subscription, $idempotencyKey, $periodKey) {
            $existing = KyvenBillingOrder::query()->where('idempotency_key', $idempotencyKey)->first();
            if ($existing) {
                return $existing;
            }

            $plan = $subscription->plan;
            $order = KyvenBillingOrder::query()->create([
                'uuid' => (string) Str::uuid(),
                'user_id' => $subscription->user_id,
                'plan_id' => $plan->id,
                'server_id' => $subscription->server_id,
                'kind' => 'renewal',
                'status' => 'pending',
                'description' => $plan->name . ' renewal',
                'amount' => $plan->amount,
                'currency' => 'USD',
                'payment_provider' => $subscription->gateway_provider,
                'idempotency_key' => $idempotencyKey,
                'metadata' => ['subscription_id' => $subscription->id, 'period_key' => $periodKey],
            ]);

            $this->createInvoice($order, [[
                'description' => $plan->name . ' hosting renewal (' . $plan->cycle_label . ')',
                'quantity' => 1,
                'unit_amount' => (string) $plan->amount,
                'total' => (string) $plan->amount,
            ]]);

            return $order;
        });
    }

    public function createInvoice(KyvenBillingOrder $order, array $lineItems): KyvenBillingInvoice
    {
        $invoice = KyvenBillingInvoice::query()->where('order_id', $order->id)->first();
        if ($invoice) {
            return $invoice;
        }

        $amount = (string) $order->amount;
        return KyvenBillingInvoice::query()->create([
            'order_id' => $order->id,
            'user_id' => $order->user_id,
            'invoice_number' => 'KV' . now()->format('ym') . '-' . strtoupper(Str::random(8)),
            'status' => 'pending',
            'currency' => $order->currency,
            'subtotal' => $amount,
            'tax_amount' => '0.00',
            'total' => $amount,
            'line_items' => $lineItems,
            'issued_at' => now(),
            'due_at' => now()->addDays(3),
        ]);
    }

    public function createPaymentAttempt(
        KyvenBillingOrder $order,
        string $provider,
        array $details,
    ): KyvenBillingPayment {
        return KyvenBillingPayment::query()->create([
            'order_id' => $order->id,
            'provider' => $provider,
            'status' => 'created',
            'provider_order_id' => $details['provider_order_id'] ?? null,
            'provider_payment_id' => $details['provider_payment_id'] ?? null,
            'provider_subscription_id' => $details['provider_subscription_id'] ?? null,
            'checkout_url' => $details['checkout_url'] ?? null,
            'amount' => (string) $order->amount,
            'currency' => 'USD',
            'metadata' => $details['metadata'] ?? null,
        ]);
    }

    public function settleWithWallet(KyvenBillingOrder $order, User $user): array
    {
        return DB::transaction(function () use ($order, $user): array {
            $locked = KyvenBillingOrder::query()->whereKey($order->id)->lockForUpdate()->firstOrFail();
            if (!in_array($locked->kind, ['plan_purchase', 'renewal'], true)) {
                throw new RuntimeException('This order cannot be paid from the wallet.');
            }
            if (in_array($locked->status, ['paid', 'provisioning', 'provisioned', 'provision_failed'], true)) {
                return ['order' => $locked, 'should_provision' => $locked->kind === 'plan_purchase' && !$locked->server_id];
            }
            if ($locked->kind === 'plan_purchase') {
                $locked->loadMissing('plan');
                if ($locked->plan?->renewal_mode === 'gateway') {
                    throw new RuntimeException('This plan requires its configured gateway subscription checkout so recurring billing is authorized.');
                }
            }
            if (!in_array($locked->status, ['pending', 'past_due'], true)) {
                throw new RuntimeException('This order is not payable.');
            }
            if ((int) $locked->user_id !== (int) $user->id) {
                throw new RuntimeException('This order does not belong to the signed-in customer.');
            }

            $this->wallets->debit(
                $user,
                (string) $locked->amount,
                $locked->kind === 'renewal' ? 'renewal' : 'order_payment',
                ($locked->kind === 'renewal' ? 'wallet-renewal:' : 'order-wallet-payment:') . $locked->uuid,
                $locked->uuid,
                $locked->description ?: 'Kyven billing order ' . $locked->uuid,
                ['order_kind' => $locked->kind],
            );

            return $this->settleOrder($locked, 'wallet', null, ['wallet' => true]);
        }, 5);
    }

    public function settleOrder(
        KyvenBillingOrder $order,
        string $provider,
        ?string $providerPaymentId,
        array $metadata = [],
    ): array {
        return DB::transaction(function () use ($order, $provider, $providerPaymentId, $metadata) {
            $locked = KyvenBillingOrder::query()->whereKey($order->id)->lockForUpdate()->firstOrFail();
            if (in_array($locked->status, ['paid', 'provisioning', 'provisioned', 'provision_failed'], true)) {
                return ['order' => $locked, 'should_provision' => $locked->kind === 'plan_purchase' && !$locked->server_id];
            }
            if (!in_array($locked->status, ['pending', 'past_due'], true)) {
                throw new RuntimeException('This order is not payable.');
            }

            $locked->payment_provider = $provider;
            $locked->provider_reference = $providerPaymentId;
            if ($metadata !== []) {
                $locked->metadata = array_merge(is_array($locked->metadata) ? $locked->metadata : [], ['settlement' => $metadata]);
            }
            $locked->status = 'paid';
            $locked->paid_at = now();
            $locked->save();

            if ($providerPaymentId) {
                // A newly captured payment ID is not known when the provider order or
                // subscription attempt is first created. Mark the matching pending
                // attempt for this order/provider rather than comparing the new ID to
                // the provider order ID.
                $payment = KyvenBillingPayment::query()
                    ->where('order_id', $locked->id)
                    ->where('provider', $provider)
                    ->whereIn('status', ['created', 'pending', 'processing', 'failed', 'expired'])
                    ->latest('id')
                    ->first();
                if ($payment) {
                    $payment->status = 'paid';
                    $payment->provider_payment_id = $providerPaymentId;
                    $payment->paid_at = now();
                    $payment->save();
                }
            }

            $invoice = KyvenBillingInvoice::query()->where('order_id', $locked->id)->lockForUpdate()->first();
            if ($invoice) {
                $invoice->status = 'paid';
                $invoice->paid_at = now();
                $invoice->save();
            }

            $subscription = KyvenBillingSubscription::query()
                ->where('initial_order_id', $locked->id)
                ->lockForUpdate()
                ->first();

            if ($locked->kind === 'wallet_topup') {
                if (!$locked->user_id) {
                    throw new RuntimeException('The wallet top-up has no customer account.');
                }

                $this->wallets->credit(
                    $locked->user,
                    (string) $locked->amount,
                    $provider === 'admin' ? 'admin_adjustment' : 'gateway_topup',
                    'wallet-topup:' . $locked->uuid,
                    $locked->uuid,
                    'Wallet top-up ' . $locked->uuid,
                    ['provider' => $provider, 'payment_id' => $providerPaymentId],
                );
            } elseif ($locked->kind === 'renewal') {
                $subscriptionId = (int) ($locked->metadata['subscription_id'] ?? 0);
                $subscription = KyvenBillingSubscription::query()->whereKey($subscriptionId)->lockForUpdate()->first();
                if (!$subscription || !$subscription->plan) {
                    throw new RuntimeException('The renewal is not linked to an active subscription.');
                }
                $base = $subscription->current_period_end_at && $subscription->current_period_end_at->isFuture()
                    ? $subscription->current_period_end_at
                    : now();
                $subscription->current_period_start_at = $base;
                $subscription->current_period_end_at = BillingPeriod::add($base, $subscription->plan, $subscription->gateway_provider);
                $subscription->next_billing_at = $subscription->current_period_end_at;
                $subscription->grace_until = null;
                $subscription->status = 'active';
                $subscription->save();
            } else {
                $plan = $locked->plan;
                if (!$plan || !$locked->user_id) {
                    throw new RuntimeException('The order is missing its customer or hosting plan.');
                }

                $subscription = $subscription ?: KyvenBillingSubscription::query()->create([
                    'uuid' => (string) Str::uuid(),
                    'user_id' => $locked->user_id,
                    'server_id' => $locked->server_id,
                    'plan_id' => $plan->id,
                    'initial_order_id' => $locked->id,
                    'renewal_mode' => $plan->renewal_mode,
                    'gateway_provider' => $plan->gateway_provider,
                    'status' => 'pending',
                ]);

                $base = now();
                $subscription->user_id = $locked->user_id;
                $subscription->server_id = $locked->server_id;
                $subscription->plan_id = $plan->id;
                $subscription->renewal_mode = $plan->renewal_mode;
                $subscription->gateway_provider = $plan->renewal_mode === 'gateway' ? $plan->gateway_provider : null;
                $subscription->status = $locked->server_id ? 'active' : 'pending';
                $subscription->current_period_start_at = $base;
                $subscription->current_period_end_at = BillingPeriod::add($base, $plan, $subscription->gateway_provider);
                $subscription->next_billing_at = $subscription->current_period_end_at;
                $subscription->grace_until = null;
                $subscription->save();
            }

            $locked->setRelation('subscription', $subscription);
            return ['order' => $locked, 'should_provision' => $locked->kind === 'plan_purchase' && !$locked->server_id];
        }, 5);
    }

    public function createGatewayRenewal(KyvenBillingSubscription $subscription, string $providerPaymentId, array $details = []): KyvenBillingOrder
    {
        $subscription->loadMissing('plan', 'user');
        if (!$subscription->plan || !$subscription->user_id) {
            throw new RuntimeException('The subscription is missing its owner or plan.');
        }

        $idempotencyKey = 'gateway-renewal:' . $subscription->gateway_provider . ':' . $providerPaymentId;
        return DB::transaction(function () use ($subscription, $providerPaymentId, $details, $idempotencyKey) {
            $existing = KyvenBillingOrder::query()->where('idempotency_key', $idempotencyKey)->first();
            if ($existing) {
                return $existing;
            }

            $plan = $subscription->plan;
            $order = KyvenBillingOrder::query()->create([
                'uuid' => (string) Str::uuid(),
                'user_id' => $subscription->user_id,
                'plan_id' => $plan->id,
                'server_id' => $subscription->server_id,
                'kind' => 'renewal',
                'status' => 'paid',
                'description' => $plan->name . ' gateway renewal',
                'amount' => (string) $plan->amount,
                'currency' => 'USD',
                'payment_provider' => $subscription->gateway_provider,
                'provider_reference' => $providerPaymentId,
                'idempotency_key' => $idempotencyKey,
                'metadata' => ['subscription_id' => $subscription->id, 'gateway' => $details],
                'paid_at' => now(),
            ]);

            $this->createInvoice($order, [[
                'description' => $plan->name . ' gateway renewal (' . $plan->cycle_label . ')',
                'quantity' => 1,
                'unit_amount' => (string) $plan->amount,
                'total' => (string) $plan->amount,
            ]])->update(['status' => 'paid', 'paid_at' => now()]);

            $base = $subscription->current_period_end_at && $subscription->current_period_end_at->isFuture()
                ? $subscription->current_period_end_at
                : now();
            $subscription->current_period_start_at = $base;
            $subscription->current_period_end_at = BillingPeriod::add($base, $plan, $subscription->gateway_provider);
            $subscription->next_billing_at = $subscription->current_period_end_at;
            $subscription->grace_until = null;
            $subscription->status = 'active';
            $subscription->save();

            KyvenBillingPayment::query()->firstOrCreate(
                ['provider' => $subscription->gateway_provider, 'provider_payment_id' => $providerPaymentId],
                [
                    'order_id' => $order->id,
                    'status' => 'paid',
                    'provider_subscription_id' => $subscription->external_subscription_id,
                    'amount' => (string) $plan->amount,
                    'currency' => 'USD',
                    'metadata' => $details,
                    'paid_at' => now(),
                ],
            );

            return $order;
        }, 5);
    }
}
