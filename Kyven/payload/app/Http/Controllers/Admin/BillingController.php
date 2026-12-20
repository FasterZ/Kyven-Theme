<?php

namespace Pterodactyl\Http\Controllers\Admin;

use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;
use Pterodactyl\Http\Controllers\Controller;
use Pterodactyl\Jobs\Billing\ProvisionBillingOrder;
use Pterodactyl\Models\Egg;
use Pterodactyl\Models\KyvenBillingInvoice;
use Pterodactyl\Models\KyvenBillingOrder;
use Pterodactyl\Models\KyvenBillingPlan;
use Pterodactyl\Models\KyvenBillingSubscription;
use Pterodactyl\Models\Location;
use Pterodactyl\Models\Server;
use Pterodactyl\Models\User;
use Pterodactyl\Services\Billing\BillingPeriod;
use Pterodactyl\Services\Billing\BillingSettings;
use Pterodactyl\Services\Billing\Payments\NowPaymentsGateway;
use Pterodactyl\Services\Billing\Payments\RazorpayGateway;
use Pterodactyl\Services\Billing\WalletService;
use Pterodactyl\Services\Servers\VariableValidatorService;
use Throwable;

class BillingController extends Controller
{
    public function index(): View
    {
        return view('admin.billing.index', [
            'stats' => [
                'plans' => KyvenBillingPlan::query()->where('is_active', true)->count(),
                'orders_pending' => KyvenBillingOrder::query()->whereIn('status', ['pending', 'past_due', 'provision_failed'])->count(),
                'orders_paid' => KyvenBillingOrder::query()->whereIn('status', ['paid', 'provisioning', 'provisioned'])->count(),
                'subscriptions_active' => KyvenBillingSubscription::query()->whereIn('status', ['active', 'past_due'])->count(),
                'invoices_overdue' => KyvenBillingInvoice::query()->where('status', 'pending')->where('due_at', '<', now())->count(),
            ],
            'orders' => KyvenBillingOrder::query()->with(['user', 'plan', 'server'])->latest()->limit(10)->get(),
            'subscriptions' => KyvenBillingSubscription::query()->with(['user', 'plan', 'server'])->latest()->limit(10)->get(),
        ]);
    }

    public function settings(BillingSettings $settings): View
    {
        $values = $settings->get();

        return view('admin.billing.settings', [
            'settings' => [
                'grace_days' => (int) $values['grace_days'],
                'wallet_minimum' => (string) $values['wallet_minimum'],
                'wallet_maximum' => (string) $values['wallet_maximum'],
                'razorpay' => [
                    'enabled' => (bool) $values['razorpay']['enabled'],
                    'mode' => (string) $values['razorpay']['mode'],
                    'key_id' => (string) $values['razorpay']['key_id'],
                    'key_secret_set' => filled($values['razorpay']['key_secret']),
                    'webhook_secret_set' => filled($values['razorpay']['webhook_secret']),
                ],
                'nowpayments' => [
                    'enabled' => (bool) $values['nowpayments']['enabled'],
                    'sandbox' => (bool) $values['nowpayments']['sandbox'],
                    'subscriptions_enabled' => (bool) ($values['nowpayments']['subscriptions_enabled'] ?? false),
                    'api_key_set' => filled($values['nowpayments']['api_key']),
                    'ipn_secret_set' => filled($values['nowpayments']['ipn_secret']),
                ],
            ],
        ]);
    }

    public function saveSettings(Request $request, BillingSettings $settings): RedirectResponse
    {
        $values = $request->validate([
            'grace_days' => ['required', 'integer', 'min:0', 'max:30'],
            'wallet_minimum' => ['required', 'regex:/\A\d{1,8}(?:\.\d{1,2})?\z/'],
            'wallet_maximum' => ['required', 'regex:/\A\d{1,8}(?:\.\d{1,2})?\z/'],
            'razorpay_enabled' => ['sometimes', 'boolean'],
            'razorpay_mode' => ['required', 'in:test,live'],
            'razorpay_key_id' => ['nullable', 'string', 'max:191'],
            'razorpay_key_secret' => ['nullable', 'string', 'max:512'],
            'razorpay_webhook_secret' => ['nullable', 'string', 'max:512'],
            'clear_razorpay_key_secret' => ['sometimes', 'boolean'],
            'clear_razorpay_webhook_secret' => ['sometimes', 'boolean'],
            'nowpayments_enabled' => ['sometimes', 'boolean'],
            'nowpayments_sandbox' => ['sometimes', 'boolean'],
            'nowpayments_subscriptions_enabled' => ['sometimes', 'boolean'],
            'nowpayments_api_key' => ['nullable', 'string', 'max:512'],
            'nowpayments_ipn_secret' => ['nullable', 'string', 'max:512'],
            'clear_nowpayments_api_key' => ['sometimes', 'boolean'],
            'clear_nowpayments_ipn_secret' => ['sometimes', 'boolean'],
        ]);

        $minimum = number_format((float) $values['wallet_minimum'], 2, '.', '');
        $maximum = number_format((float) $values['wallet_maximum'], 2, '.', '');
        if (WalletService::toCents($minimum) < 1 || WalletService::toCents($maximum) < WalletService::toCents($minimum)) {
            throw ValidationException::withMessages(['wallet_maximum' => 'Wallet maximum must be greater than or equal to the positive wallet minimum.']);
        }

        $current = $settings->get();
        $razorpayKeyId = trim((string) ($values['razorpay_key_id'] ?? '')) ?: (string) $current['razorpay']['key_id'];
        $razorpayKeySecret = $request->boolean('clear_razorpay_key_secret')
            ? ''
            : (trim((string) ($values['razorpay_key_secret'] ?? '')) ?: (string) $current['razorpay']['key_secret']);
        $razorpayWebhookSecret = $request->boolean('clear_razorpay_webhook_secret')
            ? ''
            : (trim((string) ($values['razorpay_webhook_secret'] ?? '')) ?: (string) $current['razorpay']['webhook_secret']);
        $nowApiKey = $request->boolean('clear_nowpayments_api_key')
            ? ''
            : (trim((string) ($values['nowpayments_api_key'] ?? '')) ?: (string) $current['nowpayments']['api_key']);
        $nowIpnSecret = $request->boolean('clear_nowpayments_ipn_secret')
            ? ''
            : (trim((string) ($values['nowpayments_ipn_secret'] ?? '')) ?: (string) $current['nowpayments']['ipn_secret']);

        $next = [
            'currency' => 'USD',
            'grace_days' => (int) $values['grace_days'],
            'wallet_minimum' => $minimum,
            'wallet_maximum' => $maximum,
            'razorpay' => [
                'enabled' => $request->boolean('razorpay_enabled'),
                'mode' => $values['razorpay_mode'],
                'key_id' => $razorpayKeyId,
                'key_secret' => $razorpayKeySecret,
                'webhook_secret' => $razorpayWebhookSecret,
            ],
            'nowpayments' => [
                'enabled' => $request->boolean('nowpayments_enabled'),
                'sandbox' => $request->boolean('nowpayments_sandbox'),
                'subscriptions_enabled' => $request->boolean('nowpayments_subscriptions_enabled'),
                'api_key' => $nowApiKey,
                'ipn_secret' => $nowIpnSecret,
            ],
        ];

        if ($next['razorpay']['enabled'] && (!$razorpayKeyId || !$razorpayKeySecret || !$razorpayWebhookSecret)) {
            throw ValidationException::withMessages(['razorpay_key_id' => 'Razorpay requires a Key ID, Key Secret, and Webhook Secret before it can be enabled.']);
        }
        if ($next['nowpayments']['enabled'] && (!$nowApiKey || !$nowIpnSecret)) {
            throw ValidationException::withMessages(['nowpayments_api_key' => 'NOWPayments requires an API Key and separate IPN Secret before it can be enabled.']);
        }
        if ($next['nowpayments']['subscriptions_enabled'] && !$next['nowpayments']['enabled']) {
            throw ValidationException::withMessages(['nowpayments_subscriptions_enabled' => 'Enable and configure NOWPayments before enabling its subscription workflow.']);
        }

        $razorpayChanged = $current['razorpay']['key_id'] !== $next['razorpay']['key_id']
            || $current['razorpay']['key_secret'] !== $next['razorpay']['key_secret']
            || $current['razorpay']['mode'] !== $next['razorpay']['mode'];
        $nowPaymentsChanged = $current['nowpayments']['api_key'] !== $next['nowpayments']['api_key']
            || (bool) $current['nowpayments']['sandbox'] !== $next['nowpayments']['sandbox'];

        $settings->save($next);
        if ($razorpayChanged) {
            KyvenBillingPlan::query()->where('gateway_provider', 'razorpay')->update(['gateway_plan_id' => null]);
        }
        if ($nowPaymentsChanged) {
            KyvenBillingPlan::query()->where('gateway_provider', 'nowpayments')->update(['gateway_plan_id' => null]);
        }

        return redirect()->route('admin.billing.settings')->with('status', 'Billing settings were saved. Provider secrets remain encrypted in the panel database.');
    }

    public function plans(): View
    {
        return view('admin.billing.plans', [
            'plans' => KyvenBillingPlan::query()->with(['egg', 'location'])->withCount(['orders', 'subscriptions'])->orderBy('sort_order')->orderBy('name')->get(),
            'eggs' => Egg::query()->orderBy('name')->get(['id', 'name', 'nest_id']),
            'locations' => Location::query()->orderBy('short')->get(['id', 'short', 'long']),
        ]);
    }

    public function editPlan(KyvenBillingPlan $plan): View
    {
        return view('admin.billing.plan-edit', [
            'plan' => $plan,
            'eggs' => Egg::query()->orderBy('name')->get(['id', 'name', 'nest_id']),
            'locations' => Location::query()->orderBy('short')->get(['id', 'short', 'long']),
        ]);
    }

    public function createPlan(Request $request, BillingSettings $settings, VariableValidatorService $variables): RedirectResponse
    {
        $validated = $this->validatePlan($request, $settings, $variables);
        KyvenBillingPlan::query()->create($validated);

        return redirect()->route('admin.billing.plans')->with('status', 'Billing plan created.');
    }

    public function updatePlan(Request $request, KyvenBillingPlan $plan, BillingSettings $settings, VariableValidatorService $variables): RedirectResponse
    {
        $validated = $this->validatePlan($request, $settings, $variables, $plan);
        $recurringTermsChanged = $plan->renewal_mode !== $validated['renewal_mode']
            || $plan->gateway_provider !== $validated['gateway_provider']
            || $plan->amount !== $validated['amount']
            || $plan->billing_unit !== $validated['billing_unit']
            || (int) $plan->billing_interval !== (int) $validated['billing_interval'];
        if ($recurringTermsChanged && $plan->subscriptions()->where('renewal_mode', 'gateway')->whereIn('status', ['pending', 'active', 'past_due'])->exists()) {
            throw ValidationException::withMessages(['billing_plan' => 'This plan has gateway subscriptions. Create a new plan for changed price or cycle, then have customers authorize the new provider subscription.']);
        }

        $gatewayChanged = $plan->gateway_provider !== $validated['gateway_provider']
            || $plan->amount !== $validated['amount']
            || $plan->billing_unit !== $validated['billing_unit']
            || (int) $plan->billing_interval !== (int) $validated['billing_interval'];
        if ($gatewayChanged) {
            $validated['gateway_plan_id'] = null;
        }

        $plan->fill($validated);
        $plan->save();

        return redirect()->route('admin.billing.plans')->with('status', 'Billing plan updated.');
    }

    public function archivePlan(KyvenBillingPlan $plan): RedirectResponse
    {
        $plan->is_active = false;
        $plan->save();

        return redirect()->route('admin.billing.plans')->with('status', 'Billing plan archived. Existing subscriptions and invoices were kept.');
    }

    public function orders(): View
    {
        return view('admin.billing.orders', [
            'orders' => KyvenBillingOrder::query()->with(['user', 'plan', 'server'])->latest()->paginate(30),
        ]);
    }

    public function showOrder(string $order): View
    {
        $record = KyvenBillingOrder::query()->where('uuid', $order)->with(['user', 'plan', 'server', 'invoice', 'payments', 'subscription'])->firstOrFail();

        return view('admin.billing.order', ['order' => $record]);
    }

    public function retryProvision(KyvenBillingOrder $order): RedirectResponse
    {
        if ($order->kind !== 'plan_purchase' || !$order->paid_at || $order->server_id
            || !in_array($order->status, ['paid', 'provision_failed'], true)) {
            throw ValidationException::withMessages(['order' => 'Only paid, unprovisioned hosting orders can be retried.']);
        }

        $order->status = 'paid';
        $order->provisioning_error = null;
        $order->save();
        ProvisionBillingOrder::dispatch($order->id);

        return back()->with('status', 'Provisioning was queued. Check the order again after the queue worker runs.');
    }

    public function subscriptions(): View
    {
        return view('admin.billing.subscriptions', [
            'subscriptions' => KyvenBillingSubscription::query()->with(['user', 'plan', 'server'])->latest()->paginate(30),
            'users' => User::query()->orderBy('email')->get(['id', 'email', 'username', 'name_first', 'name_last']),
            'servers' => Server::query()->with('user')->orderBy('name')->get(['id', 'owner_id', 'name', 'uuidShort']),
            'plans' => KyvenBillingPlan::query()->where('is_active', true)->where('renewal_mode', 'wallet')->orderBy('name')->get(),
        ]);
    }

    public function assignExistingServer(Request $request): RedirectResponse
    {
        $values = $request->validate([
            'user_id' => ['required', 'integer', 'exists:users,id'],
            'server_id' => ['required', 'integer', 'exists:servers,id'],
            'plan_id' => ['required', 'integer', 'exists:kyven_billing_plans,id'],
        ]);
        $server = Server::query()->findOrFail($values['server_id']);
        $plan = KyvenBillingPlan::query()->whereKey($values['plan_id'])->where('is_active', true)->firstOrFail();
        if ($plan->renewal_mode !== 'wallet') {
            throw ValidationException::withMessages(['plan_id' => 'Existing-server assignments require a wallet-renewal plan. Gateway plans require customer authorization through checkout.']);
        }
        if ((int) $server->owner_id !== (int) $values['user_id']) {
            throw ValidationException::withMessages(['user_id' => 'Choose the current owner of the selected server.']);
        }
        if (KyvenBillingSubscription::query()->where('server_id', $server->id)->whereIn('status', ['pending', 'active', 'past_due'])->exists()) {
            throw ValidationException::withMessages(['server_id' => 'This server already has an active Kyven billing subscription.']);
        }

        $subscription = DB::transaction(function () use ($server, $plan, $values): KyvenBillingSubscription {
            $start = now();
            // Existing servers are assigned to wallet billing, not a provider subscription.
            $end = BillingPeriod::add($start, $plan, null);
            return KyvenBillingSubscription::query()->create([
                'uuid' => (string) \Illuminate\Support\Str::uuid(),
                'user_id' => (int) $values['user_id'],
                'server_id' => $server->id,
                'plan_id' => $plan->id,
                'renewal_mode' => 'wallet',
                'gateway_provider' => null,
                'status' => 'active',
                'current_period_start_at' => $start,
                'current_period_end_at' => $end,
                'next_billing_at' => $end,
                'metadata' => ['admin_assigned' => true],
            ]);
        }, 5);

        return redirect()->route('admin.billing.subscriptions')->with('status', 'Plan assigned to the existing server using wallet renewal. Verify the plan matches the server resources before assignment.');
    }

    public function cancelSubscription(
        KyvenBillingSubscription $subscription,
        RazorpayGateway $razorpay,
        NowPaymentsGateway $nowPayments,
    ): RedirectResponse {
        if (!in_array($subscription->status, ['active', 'past_due'], true)) {
            return back()->with('status', 'This subscription is not active.');
        }

        try {
            if ($subscription->gateway_provider === 'razorpay' && $subscription->external_subscription_id) {
                $razorpay->cancelSubscription($subscription->external_subscription_id, true);
            } elseif ($subscription->gateway_provider === 'nowpayments' && $subscription->external_subscription_id) {
                $nowPayments->cancelSubscription($subscription->external_subscription_id);
            }
        } catch (Throwable $exception) {
            Log::warning('Kyven could not cancel a provider subscription from the admin panel.', [
                'subscription_id' => $subscription->id,
                'exception' => $exception::class,
            ]);
            throw ValidationException::withMessages(['subscription' => 'The provider did not confirm cancellation. Please retry after checking its merchant dashboard.']);
        }

        $subscription->cancel_at_period_end = true;
        $subscription->save();

        return back()->with('status', 'Subscription scheduled to end at the current period boundary.');
    }

    private function validatePlan(Request $request, BillingSettings $settings, VariableValidatorService $variables, ?KyvenBillingPlan $plan = null): array
    {
        $uniqueSlug = 'unique:kyven_billing_plans,slug' . ($plan ? ',' . $plan->id : '');
        $values = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['required', 'string', 'max:120', 'regex:/\A[a-z0-9]+(?:-[a-z0-9]+)*\z/', $uniqueSlug],
            'description' => ['nullable', 'string', 'max:5000'],
            'amount' => ['required', 'regex:/\A\d{1,10}(?:\.\d{1,2})?\z/'],
            'billing_unit' => ['required', 'in:day,week,month,year'],
            'billing_interval' => ['required', 'integer', 'min:1', 'max:365'],
            'renewal_mode' => ['required', 'in:wallet,gateway'],
            'gateway_provider' => ['nullable', 'in:razorpay,nowpayments', 'required_if:renewal_mode,gateway'],
            'egg_id' => ['required', 'integer', 'exists:eggs,id'],
            'location_id' => ['required', 'integer', 'exists:locations,id'],
            'memory_mb' => ['required', 'integer', 'min:64', 'max:2147483647'],
            'swap_mb' => ['required', 'integer', 'min:-1', 'max:2147483647'],
            'disk_mb' => ['required', 'integer', 'min:0', 'max:2147483647'],
            'io_weight' => ['required', 'integer', 'min:10', 'max:1000'],
            'cpu_percent' => ['required', 'integer', 'min:0', 'max:2147483647'],
            'threads' => ['nullable', 'string', 'max:191', 'regex:/\A[0-9,-]+\z/'],
            'database_limit' => ['required', 'integer', 'min:0', 'max:65535'],
            'allocation_limit' => ['required', 'integer', 'min:0', 'max:65535'],
            'backup_limit' => ['required', 'integer', 'min:0', 'max:65535'],
            'environment_json' => ['required', 'string', 'max:30000'],
            'skip_install_script' => ['sometimes', 'boolean'],
            'is_active' => ['sometimes', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:65535'],
        ]);

        $unitLimit = match ($values['billing_unit']) {
            'day' => 365,
            'week' => 52,
            'month' => 12,
            'year' => 10,
        };
        if ((int) $values['billing_interval'] > $unitLimit) {
            throw ValidationException::withMessages(['billing_interval' => 'The interval is too large for the selected billing unit.']);
        }

        $amount = number_format((float) $values['amount'], 2, '.', '');
        if (WalletService::toCents($amount) < 1) {
            throw ValidationException::withMessages(['amount' => 'Plan price must be greater than zero.']);
        }

        $gatewayProvider = $values['renewal_mode'] === 'gateway' ? (string) $values['gateway_provider'] : null;
        if ($values['renewal_mode'] === 'gateway' && !$settings->subscriptionsEnabled($gatewayProvider)) {
            throw ValidationException::withMessages(['gateway_provider' => 'The selected subscription provider is not fully enabled in Kyven Billing settings.']);
        }
        if ($gatewayProvider === 'nowpayments' && (int) $values['billing_interval'] !== 1) {
            throw ValidationException::withMessages(['billing_interval' => 'NOWPayments recurring plans currently support only one day, one week, one month, or one year.']);
        }

        $environmentText = trim($values['environment_json']);
        try {
            $environmentObject = json_decode($environmentText, false, 512, JSON_THROW_ON_ERROR);
        } catch (\JsonException) {
            throw ValidationException::withMessages(['environment_json' => 'Environment variables must be valid JSON.']);
        }
        if (!is_object($environmentObject)) {
            throw ValidationException::withMessages(['environment_json' => 'Environment variables must be a JSON object with Egg variable names as keys.']);
        }
        $environment = get_object_vars($environmentObject);
        foreach ($environment as $key => $value) {
            if (!is_string($key) || (!is_scalar($value) && $value !== null)) {
                throw ValidationException::withMessages(['environment_json' => 'Egg environment values must be text, numbers, booleans, or null.']);
            }
            if ($value !== null && !is_string($value)) {
                $environment[$key] = is_bool($value) ? ($value ? 'true' : 'false') : (string) $value;
            }
        }

        $egg = Egg::query()->with('variables')->findOrFail($values['egg_id']);
        $variableKeys = $egg->variables->pluck('env_variable')->all();
        $unknown = array_diff(array_keys($environment), $variableKeys);
        if ($unknown !== []) {
            throw ValidationException::withMessages(['environment_json' => 'Unknown Egg environment keys: ' . implode(', ', array_slice($unknown, 0, 10)) . '.']);
        }
        $defaults = $egg->variables->mapWithKeys(fn ($variable) => [$variable->env_variable => $variable->default_value])->all();
        $environment = array_replace($defaults, $environment);
        $variables->setUserLevel(User::USER_LEVEL_ADMIN)->handle((int) $egg->id, $environment);

        return [
            'name' => trim($values['name']),
            'slug' => strtolower(trim($values['slug'])),
            'description' => $values['description'] ?? null,
            'amount' => $amount,
            'currency' => 'USD',
            'billing_unit' => $values['billing_unit'],
            'billing_interval' => (int) $values['billing_interval'],
            'renewal_mode' => $values['renewal_mode'],
            'gateway_provider' => $gatewayProvider,
            'egg_id' => (int) $values['egg_id'],
            'location_id' => (int) $values['location_id'],
            'memory_mb' => (int) $values['memory_mb'],
            'swap_mb' => (int) $values['swap_mb'],
            'disk_mb' => (int) $values['disk_mb'],
            'io_weight' => (int) $values['io_weight'],
            'cpu_percent' => (int) $values['cpu_percent'],
            'threads' => filled($values['threads'] ?? null) ? trim((string) $values['threads']) : null,
            'database_limit' => (int) $values['database_limit'],
            'allocation_limit' => (int) $values['allocation_limit'],
            'backup_limit' => (int) $values['backup_limit'],
            'environment' => $environment,
            'skip_install_script' => $request->boolean('skip_install_script'),
            'is_active' => $request->boolean('is_active', true),
            'sort_order' => (int) ($values['sort_order'] ?? 0),
            'gateway_plan_id' => $plan && $plan->gateway_provider === $gatewayProvider ? $plan->gateway_plan_id : null,
        ];
    }
}
