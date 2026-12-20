@extends('layouts.admin')
@section('title', 'Billing Order')
@section('content-header')
    <h1>Billing Order <small><code>{{ $order->uuid }}</code></small></h1>
    <ol class="breadcrumb"><li><a href="{{ route('admin.index') }}">Admin</a></li><li><a href="{{ route('admin.billing.index') }}">Kyven Billing</a></li><li><a href="{{ route('admin.billing.orders') }}">Orders</a></li><li class="active">{{ substr($order->uuid, 0, 8) }}</li></ol>
@endsection
@section('content')
<style>.kyven-billing .billing-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}.kyven-billing .billing-nav a{padding:8px 12px;border:1px solid #d4d9df;border-radius:7px;background:#fff}.kyven-billing .box{border-radius:8px;overflow:hidden}.kyven-billing .status{display:inline-block;border:1px solid #ccd2d9;border-radius:99px;padding:2px 8px;text-transform:capitalize;font-size:12px}.kyven-billing .status.paid,.kyven-billing .status.provisioned{color:#15803d;border-color:#86efac}.kyven-billing .status.pending,.kyven-billing .status.provisioning,.kyven-billing .status.past_due{color:#a16207;border-color:#fcd34d}.kyven-billing .status.failed,.kyven-billing .status.provision_failed{color:#b91c1c;border-color:#fca5a5}</style>
<div class="kyven-billing">
    <nav class="billing-nav"><a href="{{ route('admin.billing.index') }}">Overview</a><a href="{{ route('admin.billing.settings') }}">Settings & gateways</a><a href="{{ route('admin.billing.plans') }}">Plans</a><a href="{{ route('admin.billing.orders') }}">Orders</a><a href="{{ route('admin.billing.subscriptions') }}">Subscriptions</a></nav>
    @if(session('status'))<div class="alert alert-success">{{ session('status') }}</div>@endif
    <div class="row">
        <div class="col-md-6"><div class="box"><div class="box-header with-border"><h3 class="box-title">Order summary</h3></div><div class="box-body">
            <p><strong>Status:</strong> <span class="status {{ $order->status }}">{{ str_replace('_', ' ', $order->status) }}</span></p>
            <p><strong>Customer:</strong> {{ $order->user?->email ?? 'Deleted user' }} (ID {{ $order->user_id ?? '—' }})</p>
            <p><strong>Kind:</strong> {{ str_replace('_', ' ', $order->kind) }}</p>
            <p><strong>Plan:</strong> {{ $order->plan?->name ?? '—' }}</p>
            <p><strong>Server:</strong> {{ $order->server?->name ?? 'Not provisioned' }}</p>
            <p><strong>Amount:</strong> ${{ number_format((float) $order->amount, 2) }} {{ $order->currency }}</p>
            <p><strong>Provider:</strong> {{ $order->payment_provider ?? '—' }} · {{ $order->provider_reference ?? 'no payment reference' }}</p>
            <p><strong>Created:</strong> {{ $order->created_at?->format('M j, Y H:i:s') }}</p>
            <p><strong>Paid:</strong> {{ $order->paid_at?->format('M j, Y H:i:s') ?? '—' }}</p>
            @if($order->invoice)<p><strong>Invoice:</strong> {{ $order->invoice->invoice_number }} · {{ $order->invoice->status }}</p>@endif
            @if($order->provisioning_error)<div class="alert alert-danger">{{ $order->provisioning_error }}</div>@endif
            @if($order->kind === 'plan_purchase' && $order->paid_at && !$order->server_id && in_array($order->status, ['paid','provision_failed'], true))<form method="POST" action="{{ route('admin.billing.orders.provision', ['order' => $order->id]) }}">{!! csrf_field() !!}<button class="btn btn-primary" type="submit">Queue provisioning retry</button></form>@endif
        </div></div></div>
        <div class="col-md-6"><div class="box"><div class="box-header with-border"><h3 class="box-title">Payment attempts</h3></div><div class="box-body table-responsive"><table class="table"><thead><tr><th>Provider</th><th>Status</th><th>Provider order</th><th>Payment</th><th>Paid</th></tr></thead><tbody>@forelse($order->payments as $payment)<tr><td>{{ ucfirst($payment->provider) }}</td><td>{{ $payment->status }}</td><td><code>{{ $payment->provider_order_id ?: '—' }}</code></td><td><code>{{ $payment->provider_payment_id ?: '—' }}</code></td><td>{{ $payment->paid_at?->format('M j, Y H:i') ?? '—' }}</td></tr>@empty<tr><td colspan="5">No payment attempts.</td></tr>@endforelse</tbody></table></div></div></div>
    </div>
    @if($order->subscription)<div class="box"><div class="box-header with-border"><h3 class="box-title">Subscription</h3></div><div class="box-body">{{ $order->subscription->uuid }} · {{ $order->subscription->status }} · {{ $order->subscription->renewal_mode }} · next billing {{ $order->subscription->next_billing_at?->format('M j, Y') ?? '—' }}</div></div>@endif
</div>
@endsection
