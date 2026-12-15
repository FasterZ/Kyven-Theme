@extends('billing.layout')
@section('title', 'Billing overview')
@section('content')
<div class="page-head"><div><h1>Billing overview</h1><p>Manage hosting subscriptions, invoices, and your Kyven wallet.</p></div><div class="actions"><a class="button primary" href="{{ route('billing.plans') }}">Browse plans</a><a class="button" href="{{ route('billing.wallet') }}">Add wallet funds</a></div></div>
<div class="grid">
    <section class="card third"><span class="eyebrow">Wallet balance</span><div class="big-number">${{ number_format((float) $wallet->balance, 2) }}</div><p class="muted">USD available for hosting purchases and eligible renewals.</p><a href="{{ route('billing.wallet') }}">View wallet activity →</a></section>
    <section class="card third"><span class="eyebrow">Subscriptions</span><div class="big-number">{{ $subscriptions->whereIn('status', ['active', 'past_due'])->count() }}</div><p class="muted">Active or past-due services linked to this account.</p><a href="#subscriptions">Review subscriptions ↓</a></section>
    <section class="card third"><span class="eyebrow">Invoices</span><div class="big-number">{{ $invoices->count() }}</div><p class="muted">Recent billing documents and payment status.</p><a href="{{ route('billing.invoices') }}">View all invoices →</a></section>

    <section class="card half" id="subscriptions"><div class="card-head"><h2>Your subscriptions</h2><a href="{{ route('billing.plans') }}">Get a server</a></div>
        @forelse($subscriptions as $subscription)
            <div class="line"><div><strong>{{ $subscription->plan?->name ?? 'Hosting subscription' }}</strong><div class="muted">{{ $subscription->server?->name ?? 'Server provisioning' }} · renews {{ optional($subscription->next_billing_at)->format('M j, Y') ?? 'not scheduled' }}</div></div><span class="status {{ $subscription->status }}">{{ str_replace('_', ' ', $subscription->status) }}</span></div>
        @empty<div class="empty">No subscriptions yet. Browse the available plans to get started.</div>@endforelse
    </section>

    <section class="card half"><div class="card-head"><h2>Recent invoices</h2><a href="{{ route('billing.invoices') }}">All invoices</a></div>
        @forelse($invoices as $invoice)
            <div class="line"><div><a href="{{ route('billing.invoices.show', ['invoice' => $invoice->invoice_number]) }}"><strong>{{ $invoice->invoice_number }}</strong></a><div class="muted">{{ optional($invoice->issued_at)->format('M j, Y') }}</div></div><div style="text-align:right"><strong>${{ number_format((float) $invoice->total, 2) }}</strong><div><span class="status {{ $invoice->status }}">{{ $invoice->status }}</span></div></div></div>
        @empty<div class="empty">Invoices will appear here after you create an order.</div>@endforelse
    </section>

    <section class="card"><div class="card-head"><h2>Recent orders</h2><a href="{{ route('billing.plans') }}">Create an order</a></div>
        @if($orders->isEmpty())<div class="empty">No orders yet.</div>@else<div class="table-wrap"><table><thead><tr><th>Order</th><th>Item</th><th>Created</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody>
        @foreach($orders as $order)
            <tr><td><code>{{ substr($order->uuid, 0, 8) }}</code></td><td>{{ $order->description ?: ucfirst(str_replace('_', ' ', $order->kind)) }}</td><td>{{ $order->created_at?->format('M j, Y') }}</td><td>${{ number_format((float) $order->amount, 2) }}</td><td><span class="status {{ $order->status }}">{{ str_replace('_', ' ', $order->status) }}</span></td><td><a href="{{ route('billing.orders.show', ['order' => $order->uuid]) }}">Details →</a></td></tr>
        @endforeach
        </tbody></table></div>@endif
    </section>
</div>
@endsection
