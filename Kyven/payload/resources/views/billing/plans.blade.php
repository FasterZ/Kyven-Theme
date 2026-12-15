@extends('billing.layout')
@section('title', 'Hosting plans')
@section('content')
<div class="page-head"><div><h1>Hosting plans</h1><p>Select a hosting package. A new server is provisioned only after payment is verified.</p></div><div class="actions"><a class="button" href="{{ route('billing.wallet') }}">Wallet balance</a></div></div>
@if($plans->isEmpty())
    <section class="card empty">No hosting plans are available right now. Please check back later.</section>
@else
    <div class="grid">
    @foreach($plans as $plan)
        <article class="card third plan-card">
            <div><span class="eyebrow">{{ $plan->location?->short ?? 'Hosting' }} · {{ $plan->egg?->name ?? 'Game server' }}</span><h2 style="margin:7px 0 4px">{{ $plan->name }}</h2><p class="muted" style="min-height:44px">{{ $plan->description ?: 'A managed game server configured for reliable performance.' }}</p></div>
            <div class="plan-price">${{ number_format((float) $plan->amount, 2) }} <small class="muted" style="font-size:14px;font-weight:600">/ {{ $plan->cycle_label }}</small></div>
            <div class="plan-meta"><span class="pill">{{ number_format((int) $plan->memory_mb) }} MB RAM</span><span class="pill">{{ number_format((int) $plan->disk_mb) }} MB disk</span><span class="pill">{{ (int) $plan->cpu_percent }}% CPU</span></div>
            <p class="muted" style="margin:0">Renewal: {{ $plan->renewal_mode === 'wallet' ? 'wallet auto-renew (keep enough funds available)' : (($plan->gateway_provider === 'razorpay' ? 'Razorpay subscription' : 'NOWPayments subscription invoices')) }}</p>
            @if($plan->renewal_mode === 'gateway' && $plan->gateway_provider === 'nowpayments')
                <div class="notice" style="font-size:12px;margin:0">NOWPayments subscription availability depends on your merchant account and supported billing interval. Kyven requires the administrator to enable this workflow.</div>
            @endif
            <form method="POST" action="{{ route('billing.orders.create', ['plan' => $plan->id]) }}" class="form-grid">
                {!! csrf_field() !!}
                <div class="field full"><label for="server-name-{{ $plan->id }}">Server name</label><input id="server-name-{{ $plan->id }}" name="server_name" maxlength="191" required placeholder="My game server"></div>
                <div class="field full"><button class="primary" type="submit">Continue · ${{ number_format((float) $plan->amount, 2) }}</button></div>
            </form>
        </article>
    @endforeach
    </div>
@endif
@endsection
