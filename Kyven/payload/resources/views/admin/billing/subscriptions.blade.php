@extends('layouts.admin')
@section('title', 'Billing Subscriptions')
@section('content-header')
    <h1>Billing Subscriptions <small>Track renewals or explicitly assign a plan to an existing server.</small></h1>
    <ol class="breadcrumb"><li><a href="{{ route('admin.index') }}">Admin</a></li><li><a href="{{ route('admin.billing.index') }}">Kyven Billing</a></li><li class="active">Subscriptions</li></ol>
@endsection
@section('content')
<style>.kyven-billing .billing-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}.kyven-billing .billing-nav a{padding:8px 12px;border:1px solid #d4d9df;border-radius:7px;background:#fff}.kyven-billing .box{border-radius:8px;overflow:hidden}.kyven-billing .status{display:inline-block;border:1px solid #ccd2d9;border-radius:99px;padding:2px 8px;text-transform:capitalize;font-size:12px}.kyven-billing .status.active{color:#15803d;border-color:#86efac}.kyven-billing .status.past_due,.kyven-billing .status.pending{color:#a16207;border-color:#fcd34d}.kyven-billing .status.ended{color:#b91c1c;border-color:#fca5a5}.kyven-billing .assignment-note{border-left:4px solid #f59e0b;padding:10px 13px;background:#fff8e7}</style>
<div class="kyven-billing">
    <nav class="billing-nav"><a href="{{ route('admin.billing.index') }}">Overview</a><a href="{{ route('admin.billing.settings') }}">Settings & gateways</a><a href="{{ route('admin.billing.plans') }}">Plans</a><a href="{{ route('admin.billing.orders') }}">Orders</a><a href="{{ route('admin.billing.subscriptions') }}">Subscriptions</a></nav>
    @if(session('status'))<div class="alert alert-success">{{ session('status') }}</div>@endif
    @if($errors->any())<div class="alert alert-danger"><ul style="margin:0">@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif
    <div class="box"><div class="box-header with-border"><h3 class="box-title">Assign an existing server</h3></div><div class="box-body">
        <div class="assignment-note">Existing servers are never imported automatically. This explicit assignment creates a new billing period starting now and uses wallet renewal. Only wallet-renewal plans are listed here; gateway subscriptions require the customer to authorize checkout. The assignment does not resize or otherwise modify the server. Confirm ownership, price, and resource limits first.</div>
        @if($plans->isEmpty())<p class="text-muted">Create and activate a hosting plan before assigning a server.</p>@else
        <form method="POST" action="{{ route('admin.billing.subscriptions.assign') }}" class="row">
            {!! csrf_field() !!}
            <div class="col-md-4"><div class="form-group"><label for="billing-user">Customer</label><select id="billing-user" class="form-control" name="user_id" required><option value="">Select customer…</option>@foreach($users as $user)<option value="{{ $user->id }}" {{ (string) old('user_id') === (string) $user->id ? 'selected' : '' }}>{{ $user->email }} ({{ $user->username }})</option>@endforeach</select></div></div>
            <div class="col-md-4"><div class="form-group"><label for="billing-server">Existing server</label><select id="billing-server" class="form-control" name="server_id" required><option value="">Select server…</option>@foreach($servers as $server)<option value="{{ $server->id }}" {{ (string) old('server_id') === (string) $server->id ? 'selected' : '' }}>{{ $server->name }} · {{ $server->user?->email ?? 'Unknown owner' }} · #{{ $server->id }}</option>@endforeach</select></div></div>
            <div class="col-md-4"><div class="form-group"><label for="billing-plan">Plan</label><select id="billing-plan" class="form-control" name="plan_id" required><option value="">Select plan…</option>@foreach($plans as $plan)<option value="{{ $plan->id }}" {{ (string) old('plan_id') === (string) $plan->id ? 'selected' : '' }}>{{ $plan->name }} · ${{ number_format((float) $plan->amount, 2) }}/{{ $plan->cycle_label }}</option>@endforeach</select></div></div>
            <div class="col-md-12"><button class="btn btn-primary" type="submit">Assign plan and start billing period</button></div>
        </form>
        @endif
    </div></div>
    <div class="box"><div class="box-header with-border"><h3 class="box-title">Subscriptions</h3></div><div class="box-body table-responsive no-padding"><table class="table table-hover"><thead><tr><th>Customer</th><th>Server</th><th>Plan</th><th>Renewal mode</th><th>Current period end</th><th>Next billing</th><th>Status</th><th>Suspended by billing</th><th></th></tr></thead><tbody>
        @forelse($subscriptions as $subscription)
            <tr><td>{{ $subscription->user?->email ?? 'Deleted user' }}</td><td>{{ $subscription->server?->name ?? 'No server linked' }}</td><td>{{ $subscription->plan?->name ?? 'Deleted plan' }}</td><td>{{ ucfirst($subscription->renewal_mode) }}{{ $subscription->gateway_provider ? ' · ' . ucfirst($subscription->gateway_provider) : '' }}</td><td>{{ $subscription->current_period_end_at?->format('M j, Y') ?? '—' }}</td><td>{{ $subscription->next_billing_at?->format('M j, Y') ?? '—' }}</td><td><span class="status {{ $subscription->status }}">{{ str_replace('_', ' ', $subscription->status) }}</span></td><td>{{ $subscription->billing_suspended_at?->format('M j, Y H:i') ?? 'No' }}</td><td>@if(in_array($subscription->status,['active','past_due'],true) && !$subscription->cancel_at_period_end)<form method="POST" action="{{ route('admin.billing.subscriptions.cancel', ['subscription' => $subscription->id]) }}" onsubmit="return confirm('Schedule this subscription to end at the current period boundary?')">{!! csrf_field() !!}<button class="btn btn-xs btn-danger" type="submit">Cancel at period end</button></form>@elseif($subscription->cancel_at_period_end)<span class="text-muted">Cancellation scheduled</span>@endif</td></tr>
        @empty<tr><td colspan="9" class="text-center text-muted">No subscriptions have been created.</td></tr>@endforelse
    </tbody></table></div><div class="box-footer">{{ $subscriptions->links() }}</div></div>
</div>
@endsection
