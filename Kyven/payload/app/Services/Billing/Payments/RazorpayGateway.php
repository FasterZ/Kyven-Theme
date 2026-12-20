<?php

namespace Pterodactyl\Services\Billing\Payments;

use Illuminate\Support\Facades\Http;
use Pterodactyl\Models\KyvenBillingPlan;
use Pterodactyl\Services\Billing\BillingPeriod;
use Pterodactyl\Services\Billing\BillingSettings;
use Pterodactyl\Services\Billing\WalletService;
use RuntimeException;

class RazorpayGateway
{
    public function __construct(private BillingSettings $settings)
    {
    }

    public function keyId(): string
    {
        return (string) ($this->settings->get()['razorpay']['key_id'] ?? '');
    }

    public function createOrder(string $amount, string $receipt, array $notes = []): array
    {
        $payload = [
            'amount' => WalletService::toCents($amount),
            'currency' => 'USD',
            'receipt' => substr($receipt, 0, 40),
            'notes' => $notes,
        ];

        return $this->request('POST', 'orders', $payload);
    }

    public function createPlan(KyvenBillingPlan $plan): array
    {
        [$period, $interval] = BillingPeriod::razorpayPeriod($plan);
        return $this->request('POST', 'plans', [
            'period' => $period,
            'interval' => $interval,
            'item' => [
                'name' => $plan->name,
                'amount' => WalletService::toCents((string) $plan->amount),
                'currency' => 'USD',
                'description' => $plan->description ?: $plan->name,
            ],
            'notes' => ['kyven_plan_id' => (string) $plan->id],
        ]);
    }

    public function createSubscription(KyvenBillingPlan $plan, string $providerPlanId, string $orderUuid): array
    {
        return $this->request('POST', 'subscriptions', [
            'plan_id' => $providerPlanId,
            'total_count' => BillingPeriod::razorpayTotalCount($plan),
            'quantity' => 1,
            'customer_notify' => 0,
            'notes' => [
                'kyven_order' => $orderUuid,
                'kyven_plan_id' => (string) $plan->id,
            ],
        ]);
    }

    public function fetchPayment(string $paymentId): array
    {
        return $this->request('GET', 'payments/' . rawurlencode($paymentId));
    }

    public function cancelSubscription(string $subscriptionId, bool $atCycleEnd = true): array
    {
        return $this->request('POST', 'subscriptions/' . rawurlencode($subscriptionId) . '/cancel', [
            'cancel_at_cycle_end' => $atCycleEnd,
        ]);
    }

    public function verifyOrderSignature(string $internalOrderId, string $paymentId, string $signature): bool
    {
        $secret = (string) ($this->settings->get()['razorpay']['key_secret'] ?? '');
        if ($secret === '' || $internalOrderId === '' || $paymentId === '' || $signature === '') {
            return false;
        }

        return hash_equals(hash_hmac('sha256', $internalOrderId . '|' . $paymentId, $secret), $signature);
    }

    public function verifySubscriptionSignature(string $paymentId, string $subscriptionId, string $signature): bool
    {
        $secret = (string) ($this->settings->get()['razorpay']['key_secret'] ?? '');
        if ($secret === '' || $paymentId === '' || $subscriptionId === '' || $signature === '') {
            return false;
        }

        return hash_equals(hash_hmac('sha256', $paymentId . '|' . $subscriptionId, $secret), $signature);
    }

    public function verifyWebhookSignature(string $rawBody, string $signature): bool
    {
        $secret = (string) ($this->settings->get()['razorpay']['webhook_secret'] ?? '');
        if ($secret === '' || $signature === '') {
            return false;
        }

        return hash_equals(hash_hmac('sha256', $rawBody, $secret), $signature);
    }

    private function request(string $method, string $path, ?array $payload = null): array
    {
        if (!$this->settings->providerEnabled('razorpay')) {
            throw new RuntimeException('Razorpay is not fully configured or enabled in Kyven Billing settings.');
        }

        $credentials = $this->settings->get()['razorpay'];
        $url = 'https://api.razorpay.com/v1/' . ltrim($path, '/');
        $request = Http::acceptJson()
            ->asJson()
            ->timeout(25)
            ->withBasicAuth((string) $credentials['key_id'], (string) $credentials['key_secret']);

        $response = match (strtoupper($method)) {
            'GET' => $request->get($url, $payload ?? []),
            'DELETE' => $request->delete($url, $payload ?? []),
            default => $request->post($url, $payload ?? []),
        };

        if (!$response->successful()) {
            throw new RuntimeException('Razorpay API request failed with HTTP ' . $response->status() . '.');
        }

        if (trim($response->body()) === '') {
            return [];
        }

        $data = $response->json();
        if (!is_array($data)) {
            throw new RuntimeException('Razorpay returned an invalid API response.');
        }

        return $data;
    }
}
