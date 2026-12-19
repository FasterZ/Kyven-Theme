@extends('billing.layout')
@section('title', 'Order ' . substr($order->uuid, 0, 8))
@section('content')
<div class="page-head"><div><h1>Order details</h1><p>Reference <code>{{ $order->uuid }}</code></p></div><div class="actions"><a class="button" href="{{ route('billing.index') }}">Billing overview</a></div></div>
<div class="grid">
    <section class="card half"><div class="card-head"><h2>{{ $order->description ?: ucfirst(str_replace('_', ' ', $order->kind)) }}</h2><span class="status {{ $order->status }}">{{ str_replace('_', ' ', $order->status) }}</span></div>
        <div class="line"><span class="muted">Order type</span><strong>{{ str_replace('_', ' ', ucfirst($order->kind)) }}</strong></div>
        @if($order->plan)<div class="line"><span class="muted">Plan</span><strong>{{ $order->plan->name }} · {{ $order->plan->cycle_label }}</strong></div>@endif
        @if($order->server)<div class="line"><span class="muted">Server</span><strong>{{ $order->server->name }}</strong></div>@endif
        <div class="line"><span class="muted">Created</span><strong>{{ $order->created_at?->format('M j, Y H:i') }}</strong></div>
        <div class="line"><span class="muted">Payment provider</span><strong>{{ $order->payment_provider ? ucfirst($order->payment_provider) : 'Not selected' }}</strong></div>
        <div class="line"><span class="muted">Total (USD)</span><strong style="font-size:22px">${{ number_format((float) $order->amount, 2) }}</strong></div>
        @if($order->invoice)<div class="line"><span class="muted">Invoice</span><a href="{{ route('billing.invoices.show', ['invoice' => $order->invoice->invoice_number]) }}">{{ $order->invoice->invoice_number }} →</a></div>@endif
        @if($order->provisioning_error)<div class="notice error"><strong>Provisioning needs attention.</strong><br>The payment is confirmed, but server setup did not finish. The panel administrator can retry provisioning; please do not create another order.</div>@endif
        @if($order->status === 'provisioning' || ($order->status === 'paid' && $order->kind === 'plan_purchase' && !$order->server_id))
            <div class="notice">Payment confirmed. Server provisioning is queued; refresh this page after the queue worker processes the order.</div>
        @endif
        @if($order->server)<div class="notice success">Your server has been provisioned. <a href="{{ route('index') }}">Open the panel</a> to manage it.</div>@endif
    </section>

    <section class="card half"><h2>Payment</h2>
        @if($order->status === 'paid' || $order->status === 'provisioning' || $order->status === 'provisioned')
            <div class="notice success">This order is paid. Kyven records payment confirmation from the provider or wallet ledger.</div>
        @elseif($order->status === 'pending' || $order->status === 'past_due')
            @php($walletPayable = $order->kind === 'renewal' || ($order->kind === 'plan_purchase' && $order->plan?->renewal_mode === 'wallet'))
            @if($walletPayable && (float) $wallet->balance >= (float) $order->amount)
                <form method="POST" action="{{ route('billing.orders.wallet', ['order' => $order->uuid]) }}" style="margin-bottom:12px">{!! csrf_field() !!}<button class="primary" type="submit">Pay from wallet · ${{ number_format((float) $order->amount, 2) }}</button><p class="help">Wallet balance: ${{ number_format((float) $wallet->balance, 2) }} USD.</p></form>
            @elseif($walletPayable)
                <p class="help">Wallet balance: ${{ number_format((float) $wallet->balance, 2) }} USD. <a href="{{ route('billing.wallet') }}">Add funds</a> to pay from your wallet.</p>
            @endif

            @if($order->plan?->renewal_mode === 'gateway')
                @php($provider = $order->plan->gateway_provider)
                @php($available = $provider === 'razorpay' ? $razorpayEnabled : ($provider === 'nowpayments' ? $nowPaymentsEnabled : false))
                <form method="POST" action="{{ route('billing.orders.gateway', ['order' => $order->uuid]) }}">{!! csrf_field() !!}<button class="primary" type="submit" {{ !$available ? 'disabled' : '' }}>Continue with {{ $provider === 'razorpay' ? 'Razorpay subscription' : 'NOWPayments subscription' }}</button></form>
                @if(!$available)<p class="help">The configured subscription provider is temporarily unavailable. Please contact the administrator.</p>@endif
            @else
                @if($order->kind !== 'renewal')
                    <div class="actions" style="margin-top:12px">
                        @if($razorpayEnabled)
                            <form method="POST" action="{{ route('billing.orders.gateway', ['order' => $order->uuid]) }}">{!! csrf_field() !!}<input type="hidden" name="provider" value="razorpay"><button class="primary" type="submit">Pay with Razorpay</button></form>
                        @endif
                        @if($nowPaymentsEnabled)
                            <form method="POST" action="{{ route('billing.orders.gateway', ['order' => $order->uuid]) }}">{!! csrf_field() !!}<input type="hidden" name="provider" value="nowpayments"><button type="submit">Pay with NOWPayments</button></form>
                        @endif
                        @if(!$razorpayEnabled && !$nowPaymentsEnabled)<p class="help">No online payment provider is currently available.</p>@endif
                    </div>
                @else
                    <p class="help">This subscription renews from the wallet. <a href="{{ route('billing.wallet') }}">Add funds</a> to your wallet, then pay this renewal order from the wallet.</p>
                @endif
            @endif
            <p class="help" style="margin-top:14px">The provider may show a success page before its server callback arrives. Kyven activates the order only after verifying the captured payment.</p>
        @else
            <p class="muted">This order is {{ str_replace('_', ' ', $order->status) }} and cannot be paid in its current state.</p>
        @endif
    </section>

    @if($order->payments->isNotEmpty())
    <section class="card"><h2>Payment attempts</h2><div class="table-wrap"><table><thead><tr><th>Provider</th><th>Status</th><th>Amount</th><th>Updated</th></tr></thead><tbody>@foreach($order->payments as $payment)<tr><td>{{ ucfirst($payment->provider) }}</td><td><span class="status {{ $payment->status }}">{{ $payment->status }}</span></td><td>${{ number_format((float) $payment->amount, 2) }} {{ $payment->currency }}</td><td>{{ $payment->updated_at?->format('M j, Y H:i') }}</td></tr>@endforeach</tbody></table></div></section>
    @endif
</div>

@if(is_array($checkout) && in_array($checkout['type'] ?? '', ['razorpay_order', 'razorpay_subscription'], true))
    <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
    <script>
        (function () {
            const checkout = @json($checkout);
            const csrf = document.querySelector('meta[name="csrf-token"]').content;
            const isSubscription = checkout.type === 'razorpay_subscription';
            const options = {
                key: checkout.key_id,
                name: @json($billingBrand['name']),
                description: checkout.description || 'Kyven billing order',
                currency: checkout.currency || 'USD',
                prefill: { email: @json(auth()->user()->email) },
                handler: async function (response) {
                    try {
                        const result = await fetch(@json(route('billing.payments.razorpay.verify')), {
                            method: 'POST',
                            credentials: 'same-origin',
                            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'X-CSRF-TOKEN': csrf },
                            body: JSON.stringify({
                                order_uuid: checkout.order_uuid,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_order_id: response.razorpay_order_id || null,
                                razorpay_subscription_id: response.razorpay_subscription_id || null,
                                razorpay_signature: response.razorpay_signature
                            })
                        });
                        const data = await result.json();
                        if (!result.ok) throw new Error(data.message || 'Payment verification is pending.');
                        window.location.assign(data.order_url);
                    } catch (error) {
                        alert(error.message || 'Payment verification is pending. Refresh the order page shortly.');
                        window.location.reload();
                    }
                },
                modal: { ondismiss: function () { window.location.reload(); } }
            };
            if (isSubscription) {
                options.subscription_id = checkout.subscription_id;
            } else {
                options.order_id = checkout.provider_order_id;
                options.amount = checkout.amount;
            }
            const checkoutWindow = new Razorpay(options);
            checkoutWindow.open();
        })();
    </script>
@endif
@endsection
