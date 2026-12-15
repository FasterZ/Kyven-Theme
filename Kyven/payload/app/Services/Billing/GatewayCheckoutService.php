<?php

namespace Pterodactyl\Services\Billing;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Pterodactyl\Models\KyvenBillingOrder;
use Pterodactyl\Models\KyvenBillingPayment;
use Pterodactyl\Models\KyvenBillingPlan;
use Pterodactyl\Models\KyvenBillingSubscription;
use Pterodactyl\Services\Billing\Payments\NowPaymentsGateway;
use Pterodactyl\Services\Billing\Payments\RazorpayGateway;
use RuntimeException;

class GatewayCheckoutService
{
    public function __construct(
        private BillingSettings $settings,
        private BillingOrderService $orders,
        private RazorpayGateway $razorpay,
        private NowPaymentsGateway $nowPayments,
    ) {
    }

    /** Start a one-time payment attempt for a plan purchase or wallet top-up. */
    public function startPayment(KyvenBillingOrder $order, string $provider): array
    {
        $order->loadMissing('plan');
        if (!in_array($order->kind, ['plan_purchase', 'wallet_topup'], true) || $order->status !== 'pending') {
            throw new RuntimeException('This order is not awaiting a one-time payment.');
        }
        if ($order->kind === 'plan_purchase' && $order->plan?->renewal_mode === 'gateway') {
            throw new RuntimeException('This plan requires its configured gateway subscription checkout.');
        }
        if (!$this->settings->providerEnabled($provider)) {
            throw new RuntimeException('The selected payment provider is not enabled in Kyven Billing settings.');
        }

        $lock = Cache::lock('kyven-billing-checkout:' . $order->id . ':' . $provider, 90);
        if (!$lock->get()) {
            throw new RuntimeException('A checkout is already being prepared for this order. Please wait a moment.');
        }

        try {
            $existing = $order->payments()
                ->where('provider', $provider)
                ->where('status', 'created')
                ->latest('id')
                ->first();

            if ($provider === 'razorpay') {
                if ($existing && $existing->provider_order_id) {
                    return $this->razorpayOrderResponse(
                        $order,
                        $existing->provider_order_id,
                        WalletService::toCents((string) $existing->amount),
                    );
                }

                $external = $this->razorpay->createOrder((string) $order->amount, $order->uuid, [
                    'kyven_order' => $order->uuid,
                    'kyven_kind' => $order->kind,
                ]);
                $externalId = (string) ($external['id'] ?? '');
                if ($externalId === '') {
                    throw new RuntimeException('Razorpay did not return an order ID.');
                }

                DB::transaction(function () use ($order, $externalId, $external): void {
                    $order->payment_provider = 'razorpay';
                    $order->save();
                    $this->orders->createPaymentAttempt($order, 'razorpay', [
                        'provider_order_id' => $externalId,
                        'metadata' => ['remote_status' => $external['status'] ?? null],
                    ]);
                }, 5);

                return $this->razorpayOrderResponse(
                    $order,
                    $externalId,
                    (int) ($external['amount'] ?? WalletService::toCents((string) $order->amount)),
                    (string) ($external['currency'] ?? 'USD'),
                );
            }

            if ($provider === 'nowpayments') {
                if ($existing && $existing->checkout_url) {
                    return ['type' => 'redirect', 'url' => $existing->checkout_url];
                }

                $external = $this->nowPayments->createInvoice($order);
                $checkoutUrl = (string) ($external['invoice_url'] ?? '');
                $invoiceId = (string) ($external['id'] ?? '');
                if ($checkoutUrl === '' || $invoiceId === '') {
                    throw new RuntimeException('NOWPayments did not return a usable invoice URL and invoice ID.');
                }

                DB::transaction(function () use ($order, $invoiceId, $checkoutUrl, $external): void {
                    $order->payment_provider = 'nowpayments';
                    $order->save();
                    $this->orders->createPaymentAttempt($order, 'nowpayments', [
                        'provider_order_id' => $invoiceId,
                        'checkout_url' => $checkoutUrl,
                        'metadata' => ['invoice_id' => $invoiceId, 'remote_status' => $external['payment_status'] ?? null],
                    ]);
                }, 5);

                return ['type' => 'redirect', 'url' => $checkoutUrl];
            }

            throw new RuntimeException('Unsupported payment provider.');
        } finally {
            $lock->release();
        }
    }

    /** Create or resume a provider-managed recurring subscription. */
    public function startSubscription(KyvenBillingOrder $order): array
    {
        $order->loadMissing('plan', 'user');
        $plan = $order->plan;
        if (!$plan || $plan->renewal_mode !== 'gateway' || !in_array($plan->gateway_provider, ['razorpay', 'nowpayments'], true)) {
            throw new RuntimeException('This plan is not configured for gateway subscription billing.');
        }
        if ($order->status !== 'pending') {
            throw new RuntimeException('This order is not awaiting payment.');
        }
        if (!$this->settings->subscriptionsEnabled($plan->gateway_provider)) {
            throw new RuntimeException('Gateway subscriptions are not enabled or fully configured for this provider.');
        }

        $lock = Cache::lock('kyven-billing-subscription-checkout:' . $order->id . ':' . $plan->gateway_provider, 90);
        if (!$lock->get()) {
            throw new RuntimeException('A subscription checkout is already being prepared. Please wait a moment.');
        }

        try {
            $existingSubscription = KyvenBillingSubscription::query()
                ->where('initial_order_id', $order->id)
                ->where('gateway_provider', $plan->gateway_provider)
                ->whereNotNull('external_subscription_id')
                ->first();
            if ($existingSubscription) {
                if ($plan->gateway_provider === 'razorpay') {
                    return [
                        'type' => 'razorpay_subscription',
                        'key_id' => $this->razorpay->keyId(),
                        'subscription_id' => $existingSubscription->external_subscription_id,
                        'order_uuid' => $order->uuid,
                        'amount' => WalletService::toCents((string) $order->amount),
                        'currency' => 'USD',
                        'description' => $plan->name,
                    ];
                }

                $attempt = $order->payments()->where('provider', 'nowpayments')->whereNotNull('checkout_url')->latest('id')->first();
                if ($attempt && $attempt->checkout_url && in_array($attempt->status, ['created', 'pending', 'processing'], true)) {
                    return ['type' => 'redirect', 'url' => $attempt->checkout_url];
                }
                if ($attempt && in_array($attempt->status, ['failed', 'expired'], true) && $existingSubscription->external_subscription_id) {
                    try {
                        $this->nowPayments->cancelSubscription($existingSubscription->external_subscription_id);
                    } catch (RuntimeException $exception) {
                        throw new RuntimeException('The previous NOWPayments subscription could not be cancelled safely. Check the merchant dashboard before retrying.');
                    }
                }
            }

            $providerPlanId = $this->ensureProviderPlan($plan);
            if ($plan->gateway_provider === 'razorpay') {
                $external = $this->razorpay->createSubscription($plan, $providerPlanId, $order->uuid);
                $subscriptionId = (string) ($external['id'] ?? '');
                if ($subscriptionId === '') {
                    throw new RuntimeException('Razorpay did not return a subscription ID.');
                }

                DB::transaction(function () use ($order, $plan, $subscriptionId, $external): void {
                    KyvenBillingSubscription::query()->firstOrCreate(
                        ['gateway_provider' => 'razorpay', 'external_subscription_id' => $subscriptionId],
                        [
                            'uuid' => (string) Str::uuid(),
                            'user_id' => $order->user_id,
                            'server_id' => $order->server_id,
                            'plan_id' => $plan->id,
                            'initial_order_id' => $order->id,
                            'renewal_mode' => 'gateway',
                            'status' => 'pending',
                            'metadata' => ['razorpay_status' => $external['status'] ?? null],
                        ],
                    );
                    $order->payment_provider = 'razorpay';
                    $order->save();
                    $this->orders->createPaymentAttempt($order, 'razorpay', [
                        'provider_subscription_id' => $subscriptionId,
                        'metadata' => ['remote_status' => $external['status'] ?? null],
                    ]);
                }, 5);

                return [
                    'type' => 'razorpay_subscription',
                    'key_id' => $this->razorpay->keyId(),
                    'subscription_id' => $subscriptionId,
                    'order_uuid' => $order->uuid,
                    'amount' => WalletService::toCents((string) $order->amount),
                    'currency' => 'USD',
                    'description' => $plan->name,
                ];
            }

            $external = $this->nowPayments->createSubscription($providerPlanId, (string) $order->user->email);
            $subscriptionId = (string) ($external['id'] ?? '');
            $checkoutUrl = (string) ($external['invoice_url'] ?? '');
            if ($subscriptionId === '' || $checkoutUrl === '') {
                throw new RuntimeException('NOWPayments did not return a subscriber checkout link.');
            }

            DB::transaction(function () use ($order, $plan, $subscriptionId, $checkoutUrl, $external): void {
                $subscription = KyvenBillingSubscription::query()
                    ->where('initial_order_id', $order->id)
                    ->where('gateway_provider', 'nowpayments')
                    ->lockForUpdate()
                    ->first();
                if (!$subscription) {
                    $subscription = new KyvenBillingSubscription();
                    $subscription->uuid = (string) Str::uuid();
                    $subscription->initial_order_id = $order->id;
                }
                $subscription->user_id = $order->user_id;
                $subscription->server_id = $order->server_id;
                $subscription->plan_id = $plan->id;
                $subscription->renewal_mode = 'gateway';
                $subscription->gateway_provider = 'nowpayments';
                $subscription->external_subscription_id = $subscriptionId;
                $subscription->status = 'pending';
                $subscription->cancel_at_period_end = false;
                $subscription->metadata = ['nowpayments_status' => $external['status'] ?? null];
                $subscription->save();

                $order->payment_provider = 'nowpayments';
                $order->save();
                $this->orders->createPaymentAttempt($order, 'nowpayments', [
                    'provider_subscription_id' => $subscriptionId,
                    'provider_order_id' => !empty($external['invoice_id']) ? (string) $external['invoice_id'] : null,
                    'checkout_url' => $checkoutUrl,
                    'metadata' => ['remote_status' => $external['status'] ?? null],
                ]);
            }, 5);

            return ['type' => 'redirect', 'url' => $checkoutUrl];
        } finally {
            $lock->release();
        }
    }

    private function ensureProviderPlan(KyvenBillingPlan $plan): string
    {
        if ($plan->gateway_plan_id) {
            return $plan->gateway_plan_id;
        }

        if ($plan->gateway_provider === 'razorpay') {
            $response = $this->razorpay->createPlan($plan);
        } elseif ($plan->gateway_provider === 'nowpayments') {
            $response = $this->nowPayments->createPlan($plan);
        } else {
            throw new RuntimeException('Unsupported subscription provider.');
        }

        $id = (string) ($response['id'] ?? '');
        if ($id === '') {
            throw new RuntimeException('The payment provider did not return a subscription plan ID.');
        }

        $plan->gateway_plan_id = $id;
        $plan->save();

        return $id;
    }

    private function razorpayOrderResponse(KyvenBillingOrder $order, string $providerOrderId, int $amount, string $currency = 'USD'): array
    {
        return [
            'type' => 'razorpay_order',
            'key_id' => $this->razorpay->keyId(),
            'provider_order_id' => $providerOrderId,
            'amount' => $amount,
            'currency' => $currency,
            'order_uuid' => $order->uuid,
            'description' => $order->description,
        ];
    }
}
