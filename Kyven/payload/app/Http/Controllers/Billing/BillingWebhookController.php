<?php

namespace Pterodactyl\Http\Controllers\Billing;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Pterodactyl\Http\Controllers\Controller;
use Pterodactyl\Jobs\Billing\ProvisionBillingOrder;
use Pterodactyl\Models\KyvenBillingOrder;
use Pterodactyl\Models\KyvenBillingPayment;
use Pterodactyl\Models\KyvenBillingSubscription;
use Pterodactyl\Services\Billing\BillingOrderService;
use Pterodactyl\Services\Billing\BillingRenewalService;
use Pterodactyl\Services\Billing\BillingSettings;
use Pterodactyl\Services\Billing\Payments\NowPaymentsGateway;
use Pterodactyl\Services\Billing\Payments\RazorpayGateway;
use Pterodactyl\Services\Billing\WebhookEventService;
use Pterodactyl\Services\Billing\WalletService;
use Throwable;

class BillingWebhookController extends Controller
{
    public function razorpay(
        Request $request,
        BillingSettings $settings,
        RazorpayGateway $razorpay,
        WebhookEventService $events,
        BillingOrderService $orders,
        BillingRenewalService $renewals,
    ): JsonResponse {
        $raw = $request->getContent();
        $signature = (string) $request->header('X-Razorpay-Signature', '');
        if (!$settings->providerEnabled('razorpay') || !$razorpay->verifyWebhookSignature($raw, $signature)) {
            return response()->json(['message' => 'Invalid Razorpay webhook signature.'], 401);
        }

        try {
            $payload = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
        } catch (\JsonException) {
            return response()->json(['message' => 'Malformed webhook payload.'], 400);
        }
        if (!is_array($payload)) {
            return response()->json(['message' => 'Malformed webhook payload.'], 400);
        }

        $eventType = (string) ($payload['event'] ?? 'unknown');
        $eventId = (string) $request->header('X-Razorpay-Event-Id', '');
        if ($eventId === '') {
            $entityId = (string) data_get($payload, 'payload.payment.entity.id', data_get($payload, 'payload.subscription.entity.id', 'unknown'));
            $eventId = $eventType . ':' . $entityId . ':' . hash('sha256', $raw);
        }

        $processed = $events->process('razorpay', $eventId, $eventType, $raw, function () use ($payload, $eventType, $razorpay, $orders, $renewals): void {
            if ($eventType === 'payment.captured') {
                $payment = data_get($payload, 'payload.payment.entity');
                if (is_array($payment)) {
                    $this->processRazorpayCapturedPayment($payment, $razorpay, $orders, $renewals);
                }
                return;
            }

            if ($eventType === 'subscription.charged') {
                $payment = data_get($payload, 'payload.payment.entity');
                $subscription = data_get($payload, 'payload.subscription.entity');
                if (is_array($payment)) {
                    $this->processRazorpayCapturedPayment($payment, $razorpay, $orders, $renewals, is_array($subscription) ? $subscription : []);
                }
                return;
            }

            if ($eventType === 'payment.failed') {
                $payment = data_get($payload, 'payload.payment.entity');
                $subscriptionId = is_array($payment) ? (string) ($payment['subscription_id'] ?? '') : '';
                if ($subscriptionId !== '') {
                    $this->markSubscriptionPastDue('razorpay', $subscriptionId, 'payment_failed');
                }
                return;
            }

            if (in_array($eventType, ['subscription.activated', 'subscription.cancelled', 'subscription.halted', 'subscription.paused', 'subscription.resumed'], true)) {
                $this->processRazorpaySubscriptionState($eventType, data_get($payload, 'payload.subscription.entity'));
            }
        });

        return response()->json(['status' => $processed ? 'processed' : 'duplicate']);
    }

    public function nowpayments(
        Request $request,
        BillingSettings $settings,
        NowPaymentsGateway $nowPayments,
        WebhookEventService $events,
        BillingOrderService $orders,
        BillingRenewalService $renewals,
    ): JsonResponse {
        $raw = $request->getContent();
        try {
            $payload = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
        } catch (\JsonException) {
            return response()->json(['message' => 'Malformed webhook payload.'], 400);
        }
        if (!is_array($payload) || !$settings->providerEnabled('nowpayments')
            || !$nowPayments->verifyIpnSignature($payload, (string) $request->header('x-nowpayments-sig', ''))) {
            return response()->json(['message' => 'Invalid NOWPayments webhook signature.'], 401);
        }

        $eventType = (string) ($payload['payment_status'] ?? 'unknown');
        $paymentId = (string) ($payload['payment_id'] ?? $payload['id'] ?? 'unknown');
        $eventId = $paymentId . ':' . $eventType;

        $processed = $events->process('nowpayments', $eventId, $eventType, $raw, function () use ($payload, $nowPayments, $orders, $renewals): void {
            $this->processNowPaymentsIpn($payload, $nowPayments, $orders, $renewals);
        });

        return response()->json(['status' => $processed ? 'processed' : 'duplicate']);
    }

    private function processRazorpayCapturedPayment(
        array $payment,
        RazorpayGateway $gateway,
        BillingOrderService $orders,
        BillingRenewalService $renewals,
        array $subscriptionEntity = [],
    ): void {
        $paymentId = (string) ($payment['id'] ?? '');
        if ($paymentId === '') {
            return;
        }

        // Razorpay can emit both payment.captured and subscription.charged for one
        // subscription charge. Once its provider payment ID is attached to any
        // Kyven payment row, a second event must not be mistaken for a renewal.
        if (KyvenBillingPayment::query()
            ->where('provider', 'razorpay')
            ->where('provider_payment_id', $paymentId)
            ->exists()) {
            return;
        }

        try {
            $remote = $gateway->fetchPayment($paymentId);
        } catch (Throwable $exception) {
            Log::warning('Kyven could not verify a Razorpay payment through the API.', [
                'payment_id' => $paymentId,
                'exception' => $exception::class,
            ]);
            throw $exception;
        }
        if (($remote['status'] ?? null) !== 'captured') {
            return;
        }

        $subscriptionId = (string) ($remote['subscription_id'] ?? $payment['subscription_id'] ?? $subscriptionEntity['id'] ?? '');
        if ($subscriptionId !== '') {
            $subscription = KyvenBillingSubscription::query()
                ->where('gateway_provider', 'razorpay')
                ->where('external_subscription_id', $subscriptionId)
                ->first();
            if (!$subscription || !$subscription->plan) {
                return;
            }
            if (!$this->razorpayAmountMatches($remote, (string) $subscription->plan->amount)) {
                Log::warning('Kyven ignored a Razorpay subscription payment with a mismatched amount or currency.', [
                    'subscription_id' => $subscriptionId,
                    'payment_id' => $paymentId,
                ]);
                return;
            }

            $initialOrder = $subscription->initialOrder;
            if ($initialOrder && in_array($initialOrder->status, ['pending', 'past_due'], true)) {
                $result = $orders->settleOrder($initialOrder, 'razorpay', $paymentId, [
                    'subscription_id' => $subscriptionId,
                    'remote_status' => $remote['status'] ?? null,
                ]);
                if ($result['should_provision']) {
                    ProvisionBillingOrder::dispatch($result['order']->id);
                }
                return;
            }

            $orders->createGatewayRenewal($subscription, $paymentId, [
                'amount' => $remote['amount'] ?? null,
                'currency' => $remote['currency'] ?? null,
                'subscription_id' => $subscriptionId,
            ]);
            $renewals->restoreIfBillingSuspended($subscription->id);
            return;
        }

        $externalOrderId = (string) ($remote['order_id'] ?? $payment['order_id'] ?? '');
        if ($externalOrderId === '') {
            return;
        }

        $attempt = KyvenBillingPayment::query()
            ->where('provider', 'razorpay')
            ->where('provider_order_id', $externalOrderId)
            ->with('order')
            ->first();
        if (!$attempt || !$attempt->order || !$this->razorpayAmountMatches($remote, (string) $attempt->order->amount)) {
            return;
        }

        $result = $orders->settleOrder($attempt->order, 'razorpay', $paymentId, [
            'provider_order_id' => $externalOrderId,
            'remote_status' => $remote['status'] ?? null,
        ]);
        if ($result['should_provision']) {
            ProvisionBillingOrder::dispatch($result['order']->id);
        }
    }

    private function processRazorpaySubscriptionState(string $eventType, mixed $entity): void
    {
        if (!is_array($entity) || empty($entity['id'])) {
            return;
        }

        $subscription = KyvenBillingSubscription::query()
            ->where('gateway_provider', 'razorpay')
            ->where('external_subscription_id', (string) $entity['id'])
            ->first();
        if (!$subscription) {
            return;
        }

        $metadata = is_array($subscription->metadata) ? $subscription->metadata : [];
        $metadata['razorpay_status'] = $entity['status'] ?? $eventType;
        $subscription->metadata = $metadata;

        if ($eventType === 'subscription.cancelled') {
            $subscription->cancel_at_period_end = true;
        } elseif ($eventType === 'subscription.halted' || $eventType === 'subscription.paused') {
            $subscription->status = 'past_due';
            $subscription->grace_until = now()->addDays(max(0, (int) app(BillingSettings::class)->get()['grace_days']));
        } elseif ($eventType === 'subscription.activated' || $eventType === 'subscription.resumed') {
            // Do not activate or extend a subscription before the first captured charge.
            if ($subscription->current_period_end_at) {
                $subscription->status = 'active';
                $subscription->grace_until = null;
            }
        }

        $subscription->save();
    }

    private function processNowPaymentsIpn(
        array $payload,
        NowPaymentsGateway $gateway,
        BillingOrderService $orders,
        BillingRenewalService $renewals,
    ): void {
        $paymentId = (string) ($payload['payment_id'] ?? '');
        if ($paymentId === '') {
            return;
        }

        $status = strtolower((string) ($payload['payment_status'] ?? ''));
        $orderUuid = (string) ($payload['order_id'] ?? '');
        $invoiceId = (string) ($payload['invoice_id'] ?? '');
        $attempt = null;
        if ($orderUuid !== '') {
            $order = KyvenBillingOrder::query()->where('uuid', $orderUuid)->first();
            if ($order) {
                $attempt = $order->payments()->where('provider', 'nowpayments')->latest('id')->first();
            }
        }
        if (!$attempt && $invoiceId !== '') {
            $attempt = KyvenBillingPayment::query()
                ->where('provider', 'nowpayments')
                ->where('provider_order_id', $invoiceId)
                ->with('order')
                ->latest('id')
                ->first();
        }

        if ($status !== 'finished') {
            if ($attempt && in_array($status, ['failed', 'expired', 'refunded'], true)) {
                $attempt->status = $status;
                $attempt->save();
            } elseif ($attempt && in_array($status, ['waiting', 'confirming', 'confirmed', 'sending', 'partially_paid'], true)) {
                $attempt->status = 'pending';
                $attempt->save();
            }
            if (in_array($status, ['failed', 'expired'], true)) {
                $subscriptionId = (string) ($payload['subscription_id'] ?? $attempt?->provider_subscription_id ?? '');
                if ($subscriptionId !== '') {
                    $this->markSubscriptionPastDue('nowpayments', $subscriptionId, $status);
                }
            }
            return;
        }

        // Treat a provider payment ID as exactly one settlement, even if NOWPayments
        // redelivers a finished IPN with a different status spelling or event shape.
        if (KyvenBillingPayment::query()
            ->where('provider', 'nowpayments')
            ->where('provider_payment_id', $paymentId)
            ->exists()) {
            return;
        }

        $remote = $gateway->fetchPayment($paymentId);
        if (strtolower((string) ($remote['payment_status'] ?? '')) !== 'finished') {
            return;
        }

        $subscriptionId = (string) ($payload['subscription_id'] ?? $remote['subscription_id'] ?? $attempt?->provider_subscription_id ?? '');
        $subscription = $subscriptionId !== ''
            ? KyvenBillingSubscription::query()
                ->where('gateway_provider', 'nowpayments')
                ->where('external_subscription_id', $subscriptionId)
                ->first()
            : null;

        $order = $attempt?->order;
        if (!$order && $orderUuid !== '') {
            $order = KyvenBillingOrder::query()->where('uuid', $orderUuid)->first();
        }
        if (!$order && $subscription?->initialOrder) {
            $initial = $subscription->initialOrder;
            if (in_array($initial->status, ['pending', 'past_due'], true)) {
                $order = $initial;
            }
        }
        if ($subscription && $order && (int) $subscription->initial_order_id === (int) $order->id
            && in_array($order->status, ['paid', 'provisioning', 'provisioned'], true)) {
            // NOWPayments may continue to include the original Kyven order ID in
            // recurring IPNs. Do not treat a later charge as the already-settled
            // initial purchase; advance the linked subscription period instead.
            $order = null;
        }

        if ($order) {
            if (!$this->nowPaymentsAmountMatches($remote, (string) $order->amount)) {
                Log::warning('Kyven ignored a NOWPayments invoice with a mismatched amount or currency.', [
                    'order_uuid' => $order->uuid,
                    'payment_id' => $paymentId,
                ]);
                return;
            }

            $result = $orders->settleOrder($order, 'nowpayments', $paymentId, [
                'payment_status' => $status,
                'pay_currency' => $remote['pay_currency'] ?? $payload['pay_currency'] ?? null,
            ]);
            if ($result['should_provision']) {
                ProvisionBillingOrder::dispatch($result['order']->id);
            }
            return;
        }

        if ($subscription && $subscription->plan) {
            if (!$this->nowPaymentsAmountMatches($remote, (string) $subscription->plan->amount)) {
                Log::warning('Kyven ignored a NOWPayments subscription payment with a mismatched amount or currency.', [
                    'subscription_id' => $subscriptionId,
                    'payment_id' => $paymentId,
                ]);
                return;
            }

            $orders->createGatewayRenewal($subscription, $paymentId, [
                'payment_status' => $status,
                'pay_currency' => $remote['pay_currency'] ?? $payload['pay_currency'] ?? null,
                'subscription_id' => $subscriptionId,
            ]);
            $renewals->restoreIfBillingSuspended($subscription->id);
        }
    }

    private function markSubscriptionPastDue(string $provider, string $externalId, string $providerStatus): void
    {
        $subscription = KyvenBillingSubscription::query()
            ->where('gateway_provider', $provider)
            ->where('external_subscription_id', $externalId)
            ->first();
        if (!$subscription) {
            return;
        }

        $settings = app(BillingSettings::class)->get();
        $subscription->status = 'past_due';
        $subscription->grace_until = now()->addDays(max(0, (int) ($settings['grace_days'] ?? 7)));
        $metadata = is_array($subscription->metadata) ? $subscription->metadata : [];
        $metadata[$provider . '_status'] = $providerStatus;
        $subscription->metadata = $metadata;
        $subscription->save();
    }

    private function razorpayAmountMatches(array $payment, string $expectedAmount): bool
    {
        return strtoupper((string) ($payment['currency'] ?? '')) === 'USD'
            && isset($payment['amount'])
            && (int) $payment['amount'] === WalletService::toCents($expectedAmount);
    }

    private function nowPaymentsAmountMatches(array $payment, string $expectedAmount): bool
    {
        return strtolower((string) ($payment['price_currency'] ?? '')) === 'usd'
            && isset($payment['price_amount'])
            && WalletService::toCents((string) $payment['price_amount']) === WalletService::toCents($expectedAmount);
    }
}
