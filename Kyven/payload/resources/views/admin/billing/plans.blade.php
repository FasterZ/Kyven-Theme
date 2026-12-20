@extends('layouts.admin')
@section('title', 'Billing Plans')
@section('content-header')
    <h1>Billing Plans <small>Create products that provision new servers after payment.</small></h1>
    <ol class="breadcrumb"><li><a href="{{ route('admin.index') }}">Admin</a></li><li><a href="{{ route('admin.billing.index') }}">Kyven Billing</a></li><li class="active">Plans</li></ol>
@endsection
@section('content')
<style>.kyven-billing .billing-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}.kyven-billing .billing-nav a{padding:8px 12px;border:1px solid #d4d9df;border-radius:7px;background:#fff}.kyven-billing .box{border-radius:8px;overflow:hidden}.kyven-billing .plan-table{min-width:750px}.kyven-billing .pill{display:inline-block;padding:2px 8px;border:1px solid #cbd5e1;border-radius:99px;font-size:12px}.kyven-billing .help-block{color:#6b7280}</style>
<div class="kyven-billing">
    <nav class="billing-nav"><a href="{{ route('admin.billing.index') }}">Overview</a><a href="{{ route('admin.billing.settings') }}">Settings & gateways</a><a href="{{ route('admin.billing.plans') }}">Plans</a><a href="{{ route('admin.billing.orders') }}">Orders</a><a href="{{ route('admin.billing.subscriptions') }}">Subscriptions</a></nav>
    @if(session('status'))<div class="alert alert-success">{{ session('status') }}</div>@endif
    @if($errors->any())<div class="alert alert-danger"><ul style="margin:0">@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif
    <div class="box"><div class="box-header with-border"><h3 class="box-title">Available plans</h3></div><div class="box-body table-responsive no-padding"><table class="table table-hover plan-table"><thead><tr><th>Plan</th><th>Price & cycle</th><th>Resources</th><th>Renewal</th><th>Orders</th><th>Subscriptions</th><th>State</th><th></th></tr></thead><tbody>
        @forelse($plans as $plan)
            <tr><td><strong>{{ $plan->name }}</strong><div class="text-muted"><code>{{ $plan->slug }}</code></div><small>{{ $plan->location?->short }} · {{ $plan->egg?->name }}</small></td><td>${{ number_format((float) $plan->amount, 2) }} USD<br><small>{{ $plan->cycle_label }}</small></td><td><small>{{ number_format((int) $plan->memory_mb) }} MB RAM · {{ number_format((int) $plan->disk_mb) }} MB disk<br>{{ (int) $plan->cpu_percent }}% CPU</small></td><td>{{ ucfirst($plan->renewal_mode) }}{{ $plan->gateway_provider ? ' · ' . ucfirst($plan->gateway_provider) : '' }}</td><td>{{ $plan->orders_count }}</td><td>{{ $plan->subscriptions_count }}</td><td><span class="pill">{{ $plan->is_active ? 'Active' : 'Archived' }}</span></td><td><a class="btn btn-xs btn-default" href="{{ route('admin.billing.plans.edit', ['plan' => $plan->id]) }}">Edit</a>@if($plan->is_active)<form method="POST" action="{{ route('admin.billing.plans.archive', ['plan' => $plan->id]) }}" style="display:inline" onsubmit="return confirm('Archive this plan? Existing subscriptions and invoices will be preserved.')">{!! csrf_field() !!}{{ method_field('DELETE') }}<button class="btn btn-xs btn-danger" type="submit">Archive</button></form>@endif</td></tr>
        @empty<tr><td colspan="8" class="text-center text-muted">No billing plans created yet.</td></tr>@endforelse
    </tbody></table></div></div>
    <div class="box"><div class="box-header with-border"><h3 class="box-title">Create a hosting plan</h3></div><div class="box-body">
        @php($plan = null)
        @include('admin.billing._plan-form')
    </div></div>
    <div class="alert alert-info">A purchase creates a pending order and invoice. Kyven only asks Pterodactyl to create a server after verified payment settlement. Existing servers are not imported automatically; assign one explicitly from the Subscriptions page.</div>
</div>
@endsection
