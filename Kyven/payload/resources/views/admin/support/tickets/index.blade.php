@extends('layouts.admin')
@section('title', 'Support Tickets')
@section('content-header')<h1>Support Tickets <small>Customer conversations and replies</small></h1>@endsection
@section('content')
<style>
    .kyven-support .box { border-radius: 9px; overflow: hidden; }
    .kyven-support .box-body { padding: 16px; }
    .kyven-support .filters { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 12px; align-items: end; }
    .kyven-support .filters .form-group { margin: 0; }
    .kyven-support .table > tbody > tr > td { vertical-align: middle; }
    .kyven-support .status, .kyven-support .priority, .kyven-support .unread { display: inline-block; border: 1px solid #cbd5e1; border-radius: 99px; padding: 3px 8px; font-size: 11px; font-weight: 700; white-space: nowrap; }
    .kyven-support .status.open, .kyven-support .status.in_progress { color: #92400e; border-color: #f59e0b; }
    .kyven-support .status.waiting_customer { color: #1d4ed8; border-color: #60a5fa; }
    .kyven-support .status.resolved, .kyven-support .status.closed { color: #166534; border-color: #4ade80; }
    .kyven-support .priority.urgent { color: #991b1b; border-color: #f87171; }
    .kyven-support .priority.high { color: #9a3412; border-color: #fb923c; }
    .kyven-support .unread { color: #fff; background: #6d4db3; border-color: #6d4db3; }
    .kyven-support .ticket-subject { font-weight: 700; }
    @media(max-width:767px){.kyven-support .table-responsive{border:0}.kyven-support .box-body{padding:12px}}
</style>
<div class="kyven-support">
    @if(session('status'))<div class="alert alert-success" role="status">{{ session('status') }}</div>@endif
    <div class="box box-info"><div class="box-body"><div class="filters">
        <div class="form-group"><label for="support-q">Search</label><input class="form-control" id="support-q" name="q" form="support-filters" value="{{ $search }}" placeholder="Ticket, subject, user"></div>
        <div class="form-group"><label for="support-status">Status</label><select class="form-control" id="support-status" name="status" form="support-filters"><option value="all">All statuses</option>@foreach($statuses as $key => $label)<option value="{{ $key }}" {{ $statusFilter === $key ? 'selected' : '' }}>{{ $label }}</option>@endforeach</select></div>
        <div class="form-group"><label for="support-priority">Priority</label><select class="form-control" id="support-priority" name="priority" form="support-filters"><option value="all">All priorities</option>@foreach($priorities as $key => $label)<option value="{{ $key }}" {{ $priorityFilter === $key ? 'selected' : '' }}>{{ $label }}</option>@endforeach</select></div>
        <div class="form-group"><label for="support-category">Category</label><select class="form-control" id="support-category" name="category" form="support-filters"><option value="all">All categories</option>@foreach($categories as $key => $label)<option value="{{ $key }}" {{ $categoryFilter === $key ? 'selected' : '' }}>{{ $label }}</option>@endforeach</select></div>
        <div class="form-group"><label for="support-assigned">Assignment</label><select class="form-control" id="support-assigned" name="assigned" form="support-filters"><option value="all" {{ $assignmentFilter === 'all' ? 'selected' : '' }}>All tickets</option><option value="unassigned" {{ $assignmentFilter === 'unassigned' ? 'selected' : '' }}>Unassigned</option><option value="mine" {{ $assignmentFilter === 'mine' ? 'selected' : '' }}>Assigned to me</option><option value="assigned" {{ $assignmentFilter === 'assigned' ? 'selected' : '' }}>Assigned</option></select></div>
        <div><form id="support-filters" method="GET" action="{{ route('admin.support.tickets.index') }}"></form><button class="btn btn-primary" type="submit" form="support-filters"><i class="fa fa-filter"></i> Apply filters</button> <a class="btn btn-default" href="{{ route('admin.support.tickets.index') }}">Clear</a></div>
    </div></div></div>
    <div class="box box-primary"><div class="box-header with-border"><h3 class="box-title">{{ $tickets->total() }} ticket(s) · {{ $unreadCount }} unread ticket update(s)</h3></div><div class="box-body table-responsive">
        @if($tickets->isEmpty())<div class="text-center text-muted" style="padding:30px">No tickets match these filters.</div>@else
        <table class="table table-striped"><thead><tr><th>Ticket</th><th>Customer</th><th>Category</th><th>Priority</th><th>Status</th><th>Assigned to</th><th>Updated</th></tr></thead><tbody>
        @foreach($tickets as $ticket)
            <tr>
                <td><a class="ticket-subject" href="{{ route('admin.support.tickets.show', ['ticket' => $ticket->id]) }}">{{ $ticket->reference }} · {{ $ticket->subject }}</a><br>@if($ticket->has_unread)<span class="unread">Customer replied</span>@endif</td>
                <td>{{ $ticket->requester?->username ?? 'Deleted user' }}<br><small class="text-muted">{{ $ticket->requester?->email ?? '—' }}</small></td>
                <td>{{ $categories[$ticket->category] ?? ucfirst($ticket->category) }}</td>
                <td><span class="priority {{ $ticket->priority }}">{{ $priorities[$ticket->priority] ?? ucfirst($ticket->priority) }}</span></td>
                <td><span class="status {{ $ticket->status }}">{{ $statuses[$ticket->status] ?? ucfirst(str_replace('_', ' ', $ticket->status)) }}</span></td>
                <td>{{ $ticket->assignee?->username ?? 'Unassigned' }}</td>
                <td>{{ optional($ticket->last_activity_at)->format('M j, Y H:i') ?? $ticket->created_at->format('M j, Y H:i') }}</td>
            </tr>
        @endforeach
        </tbody></table>
        <div>{{ $tickets->links() }}</div>
        @endif
    </div></div>
</div>
@endsection
