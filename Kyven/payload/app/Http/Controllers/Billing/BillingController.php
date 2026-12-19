<?php

namespace Pterodactyl\Http\Controllers\Billing;

use Illuminate\Contracts\View\View;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;
use Pterodactyl\Http\Controllers\Controller;
use Pterodactyl\Jobs\Billing\ProvisionBillingOrder;
use Pterodactyl\Models\KyvenBillingInvoice;
use Pterodactyl\Models\KyvenBillingOrder;
use Pterodactyl\Models\KyvenBillingPlan;
use Pterodactyl\Models\KyvenBillingSubscription;
use Pterodactyl\Models\User;
use Pterodactyl\Services\Billing\BillingOrderService;
use Pterodactyl\Services\Billing\BillingRenewalService;
use Pterodactyl\Services\Billing\BillingSettings;
use Pterodactyl\Services\Billing\GatewayCheckoutService;
use Pterodactyl\Services\Billing\Payments\NowPaymentsGateway;
use Pterodactyl\Services\Billing\Payments\RazorpayGateway;
use Pterodactyl\Services\Billing\WalletService;
use RuntimeException;
use Throwable;

class BillingController extends Controller
{
    public function index(Request $request, WalletService $wallets): View
    {
        /** @var User $user */
        $user = $request->user();
        $wallet = $wallets->getOrCreate($user);

        return view('billing.index', [
            'wallet' => $wallet,
            'orders' => KyvenBillingOrder::query()->where('user_id', $user->id)->with('plan')->latest()->limit(8)->get(),
            'invoices' => KyvenBillingInvoice::query()->where('user_id', $user->id)->latest('issued_at')->limit(6)->get(),
            'subscriptions' => KyvenBillingSubscription::query()->where('user_id', $user->id)->with(['plan', 'server'])->latest()->limit(8)->get(),
        ]);
    }

    public function plans(BillingSettings $settings): View
    {
        return view('billing.plans', [
            'plans' => KyvenBillingPlan::query()
                ->where('is_active', true)
                ->with(['egg', 'location'])
                ->orderBy('sort_order')
                ->orderBy('amount')
                ->get(),
            'settings' => $settings->publicSettings(),
            'razorpayEnabled' => $settings->providerEnabled('razorpay'),
            'nowPaymentsEnabled' => $settings->providerEnabled('nowpayments'),
            'nowPaymentsSubscriptionsEnabled' => $settings->subscriptionsEnabled('nowpayments'),
        ]);
    }

    public function createOrder(
        Request $request,
        KyvenBillingPlan $plan,
        BillingSettings $settings,
        BillingOrderService $orders,
        GatewayCheckoutService $checkouts,
    ): RedirectResponse {
        abort_unless($plan->is_active, 404, 'This plan is not available.');
        $values = $request->validate([
            'server_name' => ['required', 'string', 'min:1', 'max:191'],
        ]);

        if ($plan->renewal_mode === 'gateway' && !$settings->subscriptionsEnabled((string) $plan->gateway_provider)) {
            throw ValidationException::withMessages([
                'payment' => 'The plan\'s subscription provider is not currently enabled. Please contact the panel administrator.',
            ]);
        }

        try {
            $order = $orders->createPlanOrder($request->user(), $plan, trim($values['server_name']));
            if ($plan->renewal_mode === 'gateway') {
                $checkout = $checkouts->startSubscription($order);
                return $this->redirectToCheckoutOrOrder($checkout, $order);
            }

            return redirect()->route('billing.orders.show', ['order' => $order->uuid])
                ->with('status', 'Your order was created. Choose a payment method to continue.');
        } catch (RuntimeException $exception) {
            throw ValidationException::withMessages(['billing' => $exception->getMessage()]);
        }
    }

    public function showOrder(Request $request, string $order, WalletService $wallets, BillingSettings $settings): View
    {
        $record = KyvenBillingOrder::query()
            ->where('uuid', $order)
            ->where('user_id', $request->user()->id)
            ->with(['plan', 'invoice', 'payments', 'subscription', 'server'])
            ->firstOrFail();

        return view('billing.order', [
            'order' => $record,
            'wallet' => $wallets->getOrCreate($request->user()),
            'settings' => $settings->publicSettings(),
            'razorpayEnabled' => $settings->providerEnabled('razorpay'),
            'nowPaymentsEnabled' => $settings->providerEnabled('nowpayments'),
            'checkout' => session('checkout'),
        ]);
    }

    public function payOrderWithWallet(
        Request $request,
        string $order,
        BillingOrderService $orders,
        BillingRenewalService $renewals,
    ): RedirectResponse {
        $record = KyvenBillingOrder::query()
            ->where('uuid', $order)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        try {
            $result = $orders->settleWithWallet($record, $request->user());
            if ($record->kind === 'renewal') {
                $subscriptionId = (int) ($result['order']->metadata['subscription_id'] ?? 0);
                if ($subscriptionId > 0) {
                    $renewals->restoreIfBillingSuspended($subscriptionId);
                }
            }
            if ($result['should_provision']) {
                ProvisionBillingOrder::dispatch($result['order']->id);
            }

            return redirect()->route('billing.orders.show', ['order' => $record->uuid])
                ->with('status', 'Wallet payment confirmed. Your order is being processed.');
        } catch (RuntimeException $exception) {
            throw ValidationException::withMessages(['wallet' => $exception->getMessage()]);
        }
    }

    public function startGatewayCheckout(
        Request $request,
        string $order,
        GatewayCheckoutService $checkouts,
    ): RedirectResponse {
        $values = $request->validate(['provider' => ['nullable', 'in:razorpay,nowpayments']]);
        $record = KyvenBillingOrder::query()
            ->where('uuid', $order)
            ->where('user_id', $request->user()->id)
            ->with('plan')
            ->firstOrFail();

        try {
            if ($record->kind === 'plan_purchase' && $record->plan?->renewal_mode === 'gateway') {
                $checkout = $checkouts->startSubscription($record);
            } else {
                $provider = (string) ($values['provider'] ?? '');
                if ($provider === '') {
                    throw new RuntimeException('Choose a payment provider to continue.');
                }
                $checkout = $checkouts->startPayment($record, $provider);
            }

            return $this->redirectToCheckoutOrOrder($checkout, $record);
        } catch (RuntimeException $exception) {
            throw ValidationException::withMessages(['payment' => $exception->getMessage()]);
        }
    }

    public function verifyRazorpayPayment(
        Request $request,
        RazorpayGateway $razorpay,
        BillingOrderService $orders,
    ): JsonResponse {
        $values = $request->validate([
            'order_uuid' => ['required', 'uuid'],
            'razorpay_payment_id' => ['required', 'string', 'max:191'],
            'razorpay_order_id' => ['nullable', 'string', 'max:191'],
            'razorpay_subscription_id' => ['nullable', 'string', 'max:191'],
            'razorpay_signature' => ['required', 'string', 'max:191'],
        ]);

        $record = KyvenBillingOrder::query()
            ->where('uuid', $values['order_uuid'])
            ->where('user_id', $request->user()->id)
            ->firstOrFail();
        $attempt = $record->payments()
            ->where('provider', 'razorpay')
            ->whereIn('status', ['created', 'pending', 'processing', 'paid'])
            ->latest('id')
            ->first();
        if (!$attempt) {
            return response()->json(['message' => 'No Razorpay payment attempt is associated with this order.'], 422);
        }

        $paymentId = $values['razorpay_payment_id'];
        $subscriptionId = (string) ($attempt->provider_subscription_id ?? '');
        if ($subscriptionId !== '') {
            if (!hash_equals($subscriptionId, (string) ($values['razorpay_subscription_id'] ?? ''))
                || !$razorpay->verifySubscriptionSignature($paymentId, $subscriptionId, $values['razorpay_signature'])) {
                return response()->json(['message' => 'The Razorpay subscription signature is invalid.'], 422);
            }
        } else {
            $providerOrderId = (string) ($attempt->provider_order_id ?? '');
            if ($providerOrderId === ''
                || !hash_equals($providerOrderId, (string) ($values['razorpay_order_id'] ?? ''))
                || !$razorpay->verifyOrderSignature($providerOrderId, $paymentId, $values['razorpay_signature'])) {
                return response()->json(['message' => 'The Razorpay order signature is invalid.'], 422);
            }
        }

        try {
            $payment = $razorpay->fetchPayment($paymentId);
            if (($payment['status'] ?? null) !== 'captured'
                || strtoupper((string) ($payment['currency'] ?? '')) !== 'USD'
                || (int) ($payment['amount'] ?? -1) !== WalletService::toCents((string) $record->amount)) {
                return response()->json(['message' => 'Razorpay has not confirmed the expected captured USD amount yet.'], 422);
            }
            if ($subscriptionId !== '') {
                $remoteSubscriptionId = (string) ($payment['subscription_id'] ?? $subscriptionId);
                if (!hash_equals($subscriptionId, $remoteSubscriptionId)) {
                    return response()->json(['message' => 'The captured payment is not linked to this subscription.'], 422);
                }
            } elseif (!hash_equals((string) $attempt->provider_order_id, (string) ($payment['order_id'] ?? ''))) {
                return response()->json(['message' => 'The captured payment is not linked to this order.'], 422);
            }

            $result = $orders->settleOrder($record, 'razorpay', $paymentId, [
                'verified_by' => 'checkout',
                'subscription_id' => $subscriptionId ?: null,
            ]);
            if ($result['should_provision']) {
                ProvisionBillingOrder::dispatch($result['order']->id);
            }

            return response()->json(['status' => 'paid', 'order_url' => route('billing.orders.show', ['order' => $record->uuid])]);
        } catch (Throwable $exception) {
            Log::warning('Kyven could not verify a Razorpay checkout response.', [
                'order_uuid' => $record->uuid,
                'exception' => $exception::class,
            ]);
            return response()->json(['message' => 'Payment verification is pending. Wait a moment and refresh this order.'], 422);
        }
    }

    public function wallet(Request $request, WalletService $wallets): View
    {
        $wallet = $wallets->getOrCreate($request->user());

        return view('billing.wallet', [
            'wallet' => $wallet,
            'transactions' => $wallet->transactions()->latest('created_at')->paginate(25),
            'settings' => app(BillingSettings::class)->publicSettings(),
            'razorpayEnabled' => app(BillingSettings::class)->providerEnabled('razorpay'),
            'nowPaymentsEnabled' => app(BillingSettings::class)->providerEnabled('nowpayments'),
        ]);
    }

    public function createTopUp(
        Request $request,
        BillingSettings $settings,
        BillingOrderService $orders,
        GatewayCheckoutService $checkouts,
    ): RedirectResponse {
        $values = $request->validate([
            'amount' => ['required', 'regex:/\A\d{1,8}(?:\.\d{1,2})?\z/'],
            'provider' => ['required', 'in:razorpay,nowpayments'],
        ]);
        $configuration = $settings->get();
        $amount = number_format((float) $values['amount'], 2, '.', '');
        if (WalletService::toCents($amount) < WalletService::toCents((string) $configuration['wallet_minimum'])
            || WalletService::toCents($amount) > WalletService::toCents((string) $configuration['wallet_maximum'])) {
            throw ValidationException::withMessages([
                'amount' => 'Top-ups must be between $' . number_format((float) $configuration['wallet_minimum'], 2)
                    . ' and $' . number_format((float) $configuration['wallet_maximum'], 2) . '.',
            ]);
        }
        if (!$settings->providerEnabled($values['provider'])) {
            throw ValidationException::withMessages(['provider' => 'That payment provider is not currently available.']);
        }

        $order = $orders->createWalletTopUp($request->user(), $amount, $values['provider']);
        try {
            $checkout = $checkouts->startPayment($order, $values['provider']);
            return $this->redirectToCheckoutOrOrder($checkout, $order);
        } catch (RuntimeException $exception) {
            throw ValidationException::withMessages(['payment' => $exception->getMessage()]);
        }
    }

    public function invoices(Request $request): View
    {
        return view('billing.invoices', [
            'invoices' => KyvenBillingInvoice::query()
                ->where('user_id', $request->user()->id)
                ->with('order')
                ->latest('issued_at')
                ->paginate(25),
        ]);
    }

    public function showInvoice(Request $request, string $invoice): View
    {
        $record = KyvenBillingInvoice::query()
            ->where('invoice_number', $invoice)
            ->where('user_id', $request->user()->id)
            ->with(['order.plan', 'order.server'])
            ->firstOrFail();

        return view('billing.invoice', ['invoice' => $record]);
    }

    public function cancelSubscription(
        Request $request,
        KyvenBillingSubscription $subscription,
        RazorpayGateway $razorpay,
        NowPaymentsGateway $nowPayments,
    ): RedirectResponse {
        abort_unless((int) $subscription->user_id === (int) $request->user()->id, 404);
        if ($subscription->cancel_at_period_end || !in_array($subscription->status, ['active', 'past_due'], true)) {
            return back()->with('status', 'This subscription is already scheduled to end or is not active.');
        }

        try {
            if ($subscription->gateway_provider === 'razorpay' && $subscription->external_subscription_id) {
                $razorpay->cancelSubscription($subscription->external_subscription_id, true);
            } elseif ($subscription->gateway_provider === 'nowpayments' && $subscription->external_subscription_id) {
                $nowPayments->cancelSubscription($subscription->external_subscription_id);
            }

            $subscription->cancel_at_period_end = true;
            $subscription->save();

            return back()->with('status', 'Cancellation was requested. Service remains active until the current paid period ends.');
        } catch (Throwable $exception) {
            Log::warning('Kyven could not cancel a billing subscription.', [
                'subscription_id' => $subscription->id,
                'exception' => $exception::class,
            ]);
            throw ValidationException::withMessages(['subscription' => 'The provider could not confirm cancellation. Please try again or contact an administrator.']);
        }
    }

    private function redirectToCheckoutOrOrder(array $checkout, KyvenBillingOrder $order): RedirectResponse
    {
        if (($checkout['type'] ?? null) === 'redirect') {
            $url = (string) ($checkout['url'] ?? '');
            $parts = parse_url($url);
            $host = is_array($parts) ? strtolower((string) ($parts['host'] ?? '')) : '';
            $validHost = $host === 'nowpayments.io' || str_ends_with($host, '.nowpayments.io');
            if (!is_array($parts) || ($parts['scheme'] ?? null) !== 'https' || !$validHost) {
                throw ValidationException::withMessages(['payment' => 'The payment provider returned an invalid checkout URL.']);
            }

            return redirect()->away($url);
        }

        return redirect()->route('billing.orders.show', ['order' => $order->uuid])->with('checkout', $checkout);
    }
}
