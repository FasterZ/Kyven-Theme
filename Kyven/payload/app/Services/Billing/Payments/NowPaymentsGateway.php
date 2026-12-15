<?php

namespace Pterodactyl\Services\Billing\Payments;

use Illuminate\Support\Facades\Http;
use Pterodactyl\Models\KyvenBillingOrder;
use Pterodactyl\Models\KyvenBillingPlan;
use Pterodactyl\Services\Billing\BillingPeriod;
use Pterodactyl\Services\Billing\BillingSettings;
use RuntimeException;

class NowPaymentsGateway
{
    public function __construct(private BillingSettings $settings)
    {
    }

    public function createInvoice(KyvenBillingOrder $order): array
    {
        $response = $this->request('POST', 'invoice', [
            'price_amount' => (float) $order->amount,
            'price_currency' => 'usd',
            'order_id' => $order->uuid,
            'order_description' => $order->description ?: ('Kyven billing order ' . $order->uuid),
            'ipn_callback_url' => url('/billing/webhooks/nowpayments'),
            'success_url' => route('billing.index', ['payment' => 'success']),
            'cancel_url' => route('billing.orders.show', ['order' => $order->uuid]),
        ]);

        if (empty($response['invoice_url']) || empty($response['id'])) {
            throw new RuntimeException('NOWPayments did not return a usable invoice URL.');
        }

        return $response;
    }

    public function fetchPayment(string $paymentId): array
    {
        return $this->request('GET', 'payment/' . rawurlencode($paymentId));
    }

    public function createPlan(KyvenBillingPlan $plan): array
    {
        $response = $this->request('POST', 'subscriptions/plans', [
            'title' => $plan->name,
            'interval_day' => BillingPeriod::nowPaymentsIntervalDays($plan),
            'amount' => (float) $plan->amount,
            'currency' => 'usd',
            'ipn_callback_url' => url('/billing/webhooks/nowpayments'),
            'success_url' => route('billing.index', ['subscription' => 'success']),
            'cancel_url' => route('billing.plans'),
            'partially_paid_url' => route('billing.index', ['payment' => 'partial']),
        ]);

        $result = $response['result'] ?? $response;
        if (!is_array($result) || empty($result['id'])) {
            throw new RuntimeException('NOWPayments did not return a usable subscription plan ID.');
        }

        return $result;
    }

    public function createSubscription(string $providerPlanId, string $email): array
    {
        $response = $this->request('POST', 'subscriptions', [
            'subscription_plan_id' => $providerPlanId,
            'email' => $email,
        ]);

        $result = $response['result'] ?? $response;
        if (!is_array($result) || empty($result['id'])) {
            throw new RuntimeException('NOWPayments did not return a usable subscription.');
        }

        if (empty($result['invoice_url'])) {
            throw new RuntimeException('NOWPayments did not return the subscriber invoice URL.');
        }

        return $result;
    }

    public function fetchSubscription(string $subscriptionId): array
    {
        return $this->request('GET', 'subscriptions/' . rawurlencode($subscriptionId));
    }

    public function cancelSubscription(string $subscriptionId): array
    {
        return $this->request('DELETE', 'subscriptions/' . rawurlencode($subscriptionId));
    }

    public function verifyIpnSignature(array $payload, string $signature): bool
    {
        $secret = (string) ($this->settings->get()['nowpayments']['ipn_secret'] ?? '');
        if ($secret === '' || $signature === '') {
            return false;
        }

        $canonical = json_encode($this->sortRecursively($payload), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        if (!is_string($canonical)) {
            return false;
        }

        return hash_equals(hash_hmac('sha512', $canonical, $secret), strtolower($signature));
    }

    private function sortRecursively(array $value): array
    {
        if (array_is_list($value)) {
            return array_map(fn ($item) => is_array($item) ? $this->sortRecursively($item) : $item, $value);
        }

        ksort($value, SORT_STRING);
        foreach ($value as $key => $item) {
            if (is_array($item)) {
                $value[$key] = $this->sortRecursively($item);
            }
        }

        return $value;
    }

    private function request(string $method, string $path, ?array $payload = null): array
    {
        if (!$this->settings->providerEnabled('nowpayments')) {
            throw new RuntimeException('NOWPayments is not fully configured or enabled in Kyven Billing settings.');
        }

        $settings = $this->settings->get()['nowpayments'];
        $baseUrl = !empty($settings['sandbox'])
            ? 'https://api-sandbox.nowpayments.io/v1/'
            : 'https://api.nowpayments.io/v1/';
        $request = Http::acceptJson()
            ->asJson()
            ->timeout(25)
            ->withHeaders(['x-api-key' => (string) $settings['api_key']]);
        $url = $baseUrl . ltrim($path, '/');

        $response = match (strtoupper($method)) {
            'GET' => $request->get($url, $payload ?? []),
            'DELETE' => $request->delete($url, $payload ?? []),
            'PATCH' => $request->patch($url, $payload ?? []),
            default => $request->post($url, $payload ?? []),
        };

        if (!$response->successful()) {
            throw new RuntimeException('NOWPayments API request failed with HTTP ' . $response->status() . '.');
        }

        if (trim($response->body()) === '') {
            return [];
        }

        $data = $response->json();
        if (!is_array($data)) {
            throw new RuntimeException('NOWPayments returned an invalid API response.');
        }

        return $data;
    }
}
