@extends('billing.layout')
@section('title', 'Invoice ' . $invoice->invoice_number)
@section('content')
<div class="page-head"><div><h1>Invoice {{ $invoice->invoice_number }}</h1><p>Issued {{ $invoice->issued_at?->format('F j, Y') ?? '—' }}</p></div><div class="actions"><a class="button" href="{{ route('billing.invoices') }}">All invoices</a><button type="button" onclick="window.print()">Print invoice</button></div></div>
<section class="card">
    <div class="grid">
        <div class="card half" style="box-shadow:none"><span class="eyebrow">Bill to</span><h2>{{ auth()->user()->name_first }} {{ auth()->user()->name_last }}</h2><div>{{ auth()->user()->email }}</div></div>
        <div class="card half" style="box-shadow:none"><span class="eyebrow">Invoice status</span><div style="margin:8px 0"><span class="status {{ $invoice->status }}">{{ $invoice->status }}</span></div><div class="muted">Due {{ $invoice->due_at?->format('F j, Y') ?? '—' }}</div></div>
        <div class="card" style="box-shadow:none"><div class="table-wrap"><table><thead><tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr></thead><tbody>
            @foreach($invoice->line_items ?? [] as $item)
                <tr><td>{{ $item['description'] ?? 'Kyven service' }}</td><td>{{ (int) ($item['quantity'] ?? 1) }}</td><td>${{ number_format((float) ($item['unit_amount'] ?? 0), 2) }}</td><td>${{ number_format((float) ($item['total'] ?? 0), 2) }}</td></tr>
            @endforeach
        </tbody><tfoot><tr><th colspan="3" style="text-align:right">Subtotal</th><td>${{ number_format((float) $invoice->subtotal, 2) }}</td></tr><tr><th colspan="3" style="text-align:right">Tax</th><td>${{ number_format((float) $invoice->tax_amount, 2) }}</td></tr><tr><th colspan="3" style="text-align:right">Total ({{ $invoice->currency }})</th><td><strong>${{ number_format((float) $invoice->total, 2) }}</strong></td></tr></tfoot></table></div></div>
        @if($invoice->order)<div class="card" style="box-shadow:none"><span class="muted">Order reference</span> <a href="{{ route('billing.orders.show', ['order' => $invoice->order->uuid]) }}"><code>{{ $invoice->order->uuid }}</code> →</a></div>@endif
    </div>
</section>
<style>@media print{.topbar,.footer,.actions,.notice{display:none!important}body{background:white;color:#111}.card{background:white!important;color:#111!important;border-color:#ddd!important;box-shadow:none!important}}</style>
@endsection
