@extends('support.layout')
@section('title', 'My support tickets')
@section('content')
<div class="page-head"><div><h1>Support tickets</h1><p>Ask for help and follow replies from the panel support team.</p></div><div class="actions"><a class="button primary" href="{{ route('support.tickets.create') }}">Create ticket</a></div></div>
<div class="card">
    <form method="GET" action="{{ route('support.tickets.index') }}" class="filters">
        <div class="field wide"><label for="ticket-search">Search tickets</label><input id="ticket-search" type="search" name="q" value="{{ $search }}" placeholder="Subject or ticket number"></div>
        <div class="field"><label for="ticket-status">Status</label><select id="ticket-status" name="status"><option value="all">All statuses</option>@foreach($statuses as $key => $label)<option value="{{ $key }}" {{ $statusFilter === $key ? 'selected' : '' }}>{{ $label }}</option>@endforeach</select></div>
        <div class="field"><label for="ticket-category">Category</label><select id="ticket-category" name="category"><option value="all">All categories</option>@foreach($categories as $key => $label)<option value="{{ $key }}" {{ $categoryFilter === $key ? 'selected' : '' }}>{{ $label }}</option>@endforeach</select></div>
        <div class="field"><button class="primary" type="submit">Filter</button></div>
    </form>
</div>
<div class="card table-wrap">
    @if($tickets->isEmpty())
        <div class="empty">You have no support tickets yet. Create one if you need help.</div>
    @else
        <table><thead><tr><th>Ticket</th><th>Category</th><th>Priority</th><th>Status</th><th>Updated</th><th></th></tr></thead><tbody>
        @foreach($tickets as $ticket)
            <tr>
                <td><a href="{{ route('support.tickets.show', ['ticket' => $ticket->id]) }}"><strong>{{ $ticket->reference }}</strong> · {{ $ticket->subject }}</a>@if($ticket->has_unread) <span class="unread">New reply</span>@endif</td>
                <td>{{ $categories[$ticket->category] ?? ucfirst($ticket->category) }}</td>
                <td><span class="priority {{ $ticket->priority }}">{{ $priorities[$ticket->priority] ?? ucfirst($ticket->priority) }}</span></td>
                <td><span class="status {{ $ticket->status }}">{{ $statuses[$ticket->status] ?? ucfirst(str_replace('_', ' ', $ticket->status)) }}</span></td>
                <td>{{ optional($ticket->last_activity_at)->format('M j, Y H:i') ?? $ticket->created_at->format('M j, Y H:i') }}</td>
                <td><a class="button" href="{{ route('support.tickets.show', ['ticket' => $ticket->id]) }}">Open</a></td>
            </tr>
        @endforeach
        </tbody></table>
        <div style="margin-top:16px">{{ $tickets->links() }}</div>
    @endif
</div>
@endsection
