@extends('layouts.admin')
@section('title', 'Billing Orders')
@section('content-header')
    <h1>Billing Orders <small>Purchase, top-up, and renewal history.</small></h1>
    <ol class="breadcrumb"><li><a href="{{ route('admin.index') }}">Admin</a></li><li><a href="{{ route('admin.billing.index') }}">Kyven Billing</a></li><li class="active">Orders</li></ol>
@endsection
@section('content')
<style>.kyven-billing .billing-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}.kyven-billing .billing-nav a{padding:8px 12px;border:1px solid #d4d9df;border-radius:7px;background:#fff}.kyven-billing .box{border-radius:8px;overflow:hidden}.kyven-billing .status{display:inline-block;border:1px solid #ccd2d9;border-radius:99px;padding:2px 8px;text-transform:capitalize;font-size:12px}.kyven-billing .status.paid,.kyven-billing .status.provisioned{color:#15803d;border-color:#86efac}.kyven-billing .status.pending,.kyven-billing .status.provisioning,.kyven-billing .status.past_due{color:#a16207;border-color:#fcd34d}.kyven-billing .status.failed,.kyven-billing .status.provision_failed{color:#b91c1c;border-color:#fca5a5}</style>
<div class="kyven-billing">
    <nav class="billing-nav"><a href="{{ route('admin.billing.index') }}">Overview</a><a href="{{ route('admin.billing.settings') }}">Settings & gateways</a><a href="{{ route('admin.billing.plans') }}">Plans</a><a href="{{ route('admin.billing.orders') }}">Orders</a><a href="{{ route('admin.billing.subscriptions') }}">Subscriptions</a></nav>
    <div class="box"><div class="box-header with-border"><h3 class="box-title">Orders</h3></div><div class="box-body table-responsive no-padding"><table class="table table-hover"><thead><tr><th>Reference</th><th>Customer</th><th>Type / plan</th><th>Server</th><th>Amount</th><th>Provider</th><th>Status</th><th>Created</th></tr></thead><tbody>
    @forelse($orders as $order)
        <tr><td><a href="{{ route('admin.billing.orders.show', ['order' => $order->uuid]) }}"><code>{{ substr($order->uuid, 0, 8) }}</code></a></td><td>{{ $order->user?->email ?? 'Deleted user' }}</td><td>{{ $order->plan?->name ?? ucfirst(str_replace('_', ' ', $order->kind)) }}</td><td>{{ $order->server?->name ?? '—' }}</td><td>${{ number_format((float) $order->amount, 2) }} {{ $order->currency }}</td><td>{{ $order->payment_provider ? ucfirst($order->payment_provider) : '—' }}</td><td><span class="status {{ $order->status }}">{{ str_replace('_', ' ', $order->status) }}</span></td><td>{{ $order->created_at?->format('M j, Y H:i') }}</td></tr>
    @empty<tr><td colspan="8" class="text-center text-muted">No orders found.</td></tr>@endforelse
    </tbody></table></div><div class="box-footer">{{ $orders->links() }}</div></div>
</div>
@endsection
