<?php

namespace Pterodactyl\Services\Billing;

use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Throwable;

class BillingSettings
{
    private const STORAGE_KEY = 'billing';

    public function defaults(): array
    {
        return [
            'currency' => 'USD',
            'grace_days' => 7,
            'wallet_minimum' => 5,
            'wallet_maximum' => 5000,
            'razorpay' => [
                'enabled' => false,
                'mode' => 'test',
                'key_id' => '',
                'key_secret' => '',
                'webhook_secret' => '',
            ],
            'nowpayments' => [
                'enabled' => false,
                'sandbox' => false,
                'subscriptions_enabled' => false,
                'api_key' => '',
                'ipn_secret' => '',
            ],
        ];
    }

    public function get(): array
    {
        $stored = [];
        try {
            if (Schema::hasTable('kyven_addon_settings')) {
                $value = DB::table('kyven_addon_settings')->where('key', self::STORAGE_KEY)->value('value');
                if (is_string($value) && $value !== '') {
                    $decoded = json_decode(Crypt::decryptString($value), true, 512, JSON_THROW_ON_ERROR);
                    $stored = is_array($decoded) ? $decoded : [];
                }
            }
        } catch (Throwable) {
            // Missing migration or an invalid old value is treated as unconfigured.
        }

        return array_replace_recursive($this->defaults(), $stored);
    }

    public function save(array $settings): void
    {
        $encoded = json_encode($settings, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES);
        DB::table('kyven_addon_settings')->updateOrInsert(
            ['key' => self::STORAGE_KEY],
            ['value' => Crypt::encryptString($encoded), 'updated_at' => now()],
        );
    }

    public function publicSettings(): array
    {
        $settings = $this->get();

        return [
            'currency' => 'USD',
            'grace_days' => (int) $settings['grace_days'],
            'wallet_minimum' => (float) $settings['wallet_minimum'],
            'wallet_maximum' => (float) $settings['wallet_maximum'],
            'razorpay' => [
                'enabled' => (bool) $settings['razorpay']['enabled'],
                'mode' => $settings['razorpay']['mode'],
                'key_id' => $settings['razorpay']['key_id'],
                'key_secret_set' => $settings['razorpay']['key_secret'] !== '',
                'webhook_secret_set' => $settings['razorpay']['webhook_secret'] !== '',
            ],
            'nowpayments' => [
                'enabled' => (bool) $settings['nowpayments']['enabled'],
                'sandbox' => (bool) $settings['nowpayments']['sandbox'],
                'subscriptions_enabled' => (bool) $settings['nowpayments']['subscriptions_enabled'],
                'api_key_set' => $settings['nowpayments']['api_key'] !== '',
                'ipn_secret_set' => $settings['nowpayments']['ipn_secret'] !== '',
            ],
        ];
    }

    public function providerEnabled(string $provider): bool
    {
        $settings = $this->get();
        if (!isset($settings[$provider]) || !is_array($settings[$provider])) {
            return false;
        }

        $gateway = $settings[$provider];
        if ($provider === 'razorpay') {
            return (bool) ($gateway['enabled'] ?? false)
                && filled($gateway['key_id'] ?? '')
                && filled($gateway['key_secret'] ?? '')
                && filled($gateway['webhook_secret'] ?? '');
        }

        if ($provider === 'nowpayments') {
            return (bool) ($gateway['enabled'] ?? false)
                && filled($gateway['api_key'] ?? '')
                && filled($gateway['ipn_secret'] ?? '');
        }

        return false;
    }

    public function subscriptionsEnabled(string $provider): bool
    {
        if (!$this->providerEnabled($provider)) {
            return false;
        }

        if ($provider === 'razorpay') {
            return true;
        }

        return $provider === 'nowpayments'
            && (bool) ($this->get()['nowpayments']['subscriptions_enabled'] ?? false);
    }
}
