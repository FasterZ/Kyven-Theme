@extends('layouts.admin')
@section('title', 'Kyven Billing')
@section('content-header')
    <h1>Kyven Billing <small>Plans, payment activity, and service renewals.</small></h1>
    <ol class="breadcrumb"><li><a href="{{ route('admin.index') }}">Admin</a></li><li class="active">Kyven Billing</li></ol>
@endsection
@section('content')
<style>
    .kyven-billing .billing-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}.kyven-billing .billing-nav a{padding:8px 12px;border:1px solid #d4d9df;border-radius:7px;background:#fff}.kyven-billing .stat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:16px}.kyven-billing .stat-card{border:1px solid #d4d9df;border-radius:8px;padding:14px;background:var(--ba-surface,#fff)}.kyven-billing .stat-card small{display:block;color:#6b7280;text-transform:uppercase;letter-spacing:.08em}.kyven-billing .stat-card strong{font-size:25px}.kyven-billing .box{border-radius:8px;overflow:hidden}.kyven-billing .status{display:inline-block;border:1px solid #ccd2d9;border-radius:99px;padding:2px 8px;text-transform:capitalize;font-size:12px}.kyven-billing .status.active,.kyven-billing .status.paid,.kyven-billing .status.provisioned{color:#15803d;border-color:#86efac}.kyven-billing .status.past_due,.kyven-billing .status.pending,.kyven-billing .status.provisioning{color:#a16207;border-color:#fcd34d}.kyven-billing .status.ended,.kyven-billing .status.failed,.kyven-billing .status.provision_failed{color:#b91c1c;border-color:#fca5a5}.kyven-billing .table-responsive{overflow:auto}
</style>
<div class="kyven-billing">
    <nav class="billing-nav" aria-label="Billing administration"><a href="{{ route('admin.billing.index') }}">Overview</a><a href="{{ route('admin.billing.settings') }}">Settings & gateways</a><a href="{{ route('admin.billing.plans') }}">Plans</a><a href="{{ route('admin.billing.orders') }}">Orders</a><a href="{{ route('admin.billing.subscriptions') }}">Subscriptions</a></nav>
    <div class="stat-grid">
        <div class="stat-card"><small>Active plans</small><strong>{{ $stats['plans'] }}</strong></div>
        <div class="stat-card"><small>Open orders</small><strong>{{ $stats['orders_pending'] }}</strong></div>
        <div class="stat-card"><small>Paid orders</small><strong>{{ $stats['orders_paid'] }}</strong></div>
        <div class="stat-card"><small>Live subscriptions</small><strong>{{ $stats['subscriptions_active'] }}</strong></div>
        <div class="stat-card"><small>Overdue invoices</small><strong>{{ $stats['invoices_overdue'] }}</strong></div>
    </div>
    <div class="box"><div class="box-header with-border"><h3 class="box-title">Recent orders</h3><div class="box-tools"><a href="{{ route('admin.billing.orders') }}" class="btn btn-sm btn-default">All orders</a></div></div><div class="box-body table-responsive no-padding"><table class="table table-hover"><thead><tr><th>Reference</th><th>Customer</th><th>Plan</th><th>Server</th><th>Amount</th><th>Status</th><th>Created</th></tr></thead><tbody>
    @forelse($orders as $order)<tr><td><a href="{{ route('admin.billing.orders.show', ['order' => $order->uuid]) }}"><code>{{ substr($order->uuid, 0, 8) }}</code></a></td><td>{{ $order->user?->email ?? 'Deleted user' }}</td><td>{{ $order->plan?->name ?? ucfirst(str_replace('_', ' ', $order->kind)) }}</td><td>{{ $order->server?->name ?? '—' }}</td><td>${{ number_format((float) $order->amount, 2) }}</td><td><span class="status {{ $order->status }}">{{ str_replace('_', ' ', $order->status) }}</span></td><td>{{ $order->created_at?->format('M j, Y H:i') }}</td></tr>
    @empty<tr><td colspan="7" class="text-center text-muted">No billing orders yet.</td></tr>@endforelse
    </tbody></table></div></div>
    <div class="box"><div class="box-header with-border"><h3 class="box-title">Recent subscriptions</h3><div class="box-tools"><a href="{{ route('admin.billing.subscriptions') }}" class="btn btn-sm btn-default">Manage subscriptions</a></div></div><div class="box-body table-responsive no-padding"><table class="table table-hover"><thead><tr><th>Customer</th><th>Server</th><th>Plan</th><th>Renewal</th><th>Next billing</th><th>Status</th></tr></thead><tbody>
    @forelse($subscriptions as $subscription)<tr><td>{{ $subscription->user?->email ?? 'Deleted user' }}</td><td>{{ $subscription->server?->name ?? '—' }}</td><td>{{ $subscription->plan?->name ?? 'Deleted plan' }}</td><td>{{ ucfirst($subscription->renewal_mode) }}{{ $subscription->gateway_provider ? ' · ' . ucfirst($subscription->gateway_provider) : '' }}</td><td>{{ $subscription->next_billing_at?->format('M j, Y') ?? '—' }}</td><td><span class="status {{ $subscription->status }}">{{ str_replace('_', ' ', $subscription->status) }}</span></td></tr>
    @empty<tr><td colspan="6" class="text-center text-muted">No subscriptions yet.</td></tr>@endforelse
    </tbody></table></div></div>
    <div class="alert alert-info">Gateway credentials are encrypted in the panel database. Wallet renewals and overdue suspension run from the Laravel scheduler; ensure the panel's cron job and queue worker are running.</div>
</div>
@endsection
