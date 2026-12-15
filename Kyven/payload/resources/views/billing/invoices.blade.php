@extends('billing.layout')
@section('title', 'Invoices')
@section('content')
<div class="page-head"><div><h1>Invoices</h1><p>Review charges, due dates, and paid receipts.</p></div><div class="actions"><a class="button" href="{{ route('billing.index') }}">Billing overview</a></div></div>
<section class="card">
    @if($invoices->isEmpty())<div class="empty">No invoices yet. Invoices are created when you place an order or renew a subscription.</div>@else
    <div class="table-wrap"><table><thead><tr><th>Invoice</th><th>Issued</th><th>Due</th><th>Description</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody>
    @foreach($invoices as $invoice)
        <tr><td><strong>{{ $invoice->invoice_number }}</strong></td><td>{{ $invoice->issued_at?->format('M j, Y') ?? '—' }}</td><td>{{ $invoice->due_at?->format('M j, Y') ?? '—' }}</td><td>{{ $invoice->order?->description ?? 'Kyven billing order' }}</td><td>${{ number_format((float) $invoice->total, 2) }} {{ $invoice->currency }}</td><td><span class="status {{ $invoice->status }}">{{ $invoice->status }}</span></td><td><a href="{{ route('billing.invoices.show', ['invoice' => $invoice->invoice_number]) }}">View →</a></td></tr>
    @endforeach
    </tbody></table></div>{{ $invoices->links() }}
    @endif
</section>
@endsection
