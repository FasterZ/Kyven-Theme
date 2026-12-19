@extends('billing.layout')
@section('title', 'Wallet')
@section('content')
<div class="page-head"><div><h1>Wallet</h1><p>Add funds for hosting purchases and wallet-based subscription renewals.</p></div><div class="actions"><a class="button" href="{{ route('billing.index') }}">Billing overview</a></div></div>
<div class="grid">
    <section class="card third"><span class="eyebrow">Available balance</span><div class="big-number">${{ number_format((float) $wallet->balance, 2) }}</div><p class="muted">USD wallet balance. All changes are recorded in an auditable transaction ledger.</p></section>
    <section class="card half"><h2>Add funds</h2><p class="muted">Top-up limits: ${{ number_format((float) $settings['wallet_minimum'], 2) }} to ${{ number_format((float) $settings['wallet_maximum'], 2) }} USD per order.</p>
        @if(!$razorpayEnabled && !$nowPaymentsEnabled)<div class="notice">No online payment provider is currently available. Please contact the panel administrator.</div>@else
        <form method="POST" action="{{ route('billing.wallet.topups') }}" class="form-grid">
            {!! csrf_field() !!}
            <div class="field"><label for="topup-amount">Amount (USD)</label><input id="topup-amount" type="number" name="amount" min="{{ $settings['wallet_minimum'] }}" max="{{ $settings['wallet_maximum'] }}" step="0.01" value="{{ old('amount', $settings['wallet_minimum']) }}" required></div>
            <div class="field"><label for="topup-provider">Payment method</label><select id="topup-provider" name="provider" required>@if($razorpayEnabled)<option value="razorpay">Razorpay</option>@endif @if($nowPaymentsEnabled)<option value="nowpayments">NOWPayments (crypto)</option>@endif</select></div>
            <div class="field full"><button class="primary" type="submit">Continue to secure checkout</button></div>
        </form>
        @endif
    </section>
    <section class="card"><div class="card-head"><h2>Wallet activity</h2><span class="pill">{{ $transactions->total() }} transactions</span></div>
        @if($transactions->isEmpty())<div class="empty">No wallet transactions yet.</div>@else<div class="table-wrap"><table><thead><tr><th>Date</th><th>Activity</th><th>Reference</th><th>Amount</th><th>Balance after</th></tr></thead><tbody>
        @foreach($transactions as $transaction)
            <tr><td>{{ $transaction->created_at?->format('M j, Y H:i') }}</td><td>{{ ucfirst(str_replace('_', ' ', $transaction->source)) }}<div class="muted">{{ $transaction->description }}</div></td><td><code>{{ $transaction->reference ?: '—' }}</code></td><td style="color:{{ $transaction->direction === 'credit' ? '#86efac' : '#fca5a5' }}">{{ $transaction->direction === 'credit' ? '+' : '−' }}${{ number_format((float) $transaction->amount, 2) }}</td><td>${{ number_format((float) $transaction->balance_after, 2) }}</td></tr>
        @endforeach
        </tbody></table></div>{{ $transactions->links() }}@endif
    </section>
</div>
@endsection
