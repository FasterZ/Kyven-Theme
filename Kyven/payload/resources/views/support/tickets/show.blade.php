@extends('support.layout')
@section('title', $ticket->reference . ' · Support')
@section('content')
<div class="page-head">
    <div><h1>{{ $ticket->subject }}</h1><p>{{ $ticket->reference }} · {{ $ticket->created_at->format('M j, Y H:i') }}</p></div>
    <div class="actions"><a class="button" href="{{ route('support.tickets.index') }}">My tickets</a>
        @if(in_array($ticket->status, ['closed', 'resolved'], true))
            <form method="POST" action="{{ route('support.tickets.reopen', ['ticket' => $ticket->id]) }}">{!! csrf_field() !!}<button class="primary" type="submit">Reopen ticket</button></form>
        @else
            <form method="POST" action="{{ route('support.tickets.close', ['ticket' => $ticket->id]) }}" onsubmit="return confirm('Close this ticket? You can reopen it later.');">{!! csrf_field() !!}<button class="danger" type="submit">Close ticket</button></form>
        @endif
    </div>
</div>
<div class="card"><div class="ticket-meta"><span class="status {{ $ticket->status }}">{{ $statuses[$ticket->status] ?? ucfirst(str_replace('_', ' ', $ticket->status)) }}</span><span class="priority {{ $ticket->priority }}">{{ \Pterodactyl\Models\KyvenSupportTicket::PRIORITIES[$ticket->priority] ?? ucfirst($ticket->priority) }} priority</span><span>{{ \Pterodactyl\Models\KyvenSupportTicket::CATEGORIES[$ticket->category] ?? ucfirst($ticket->category) }}</span><span>Assigned to: {{ $ticket->assignee?->username ?? 'Support queue' }}</span></div></div>
<div class="conversation">
    @foreach($ticket->publicReplies as $reply)
        <article class="reply">
            <div class="reply-head"><strong>{{ $reply->author?->username ?? 'Former user' }}{{ $reply->author?->root_admin ? ' · Support' : '' }}</strong><span class="muted">{{ $reply->created_at->format('M j, Y H:i') }}</span></div>
            <div class="reply-body">{!! nl2br(e($reply->body)) !!}</div>
            @if($reply->attachments->isNotEmpty())<div class="attachments">@foreach($reply->attachments as $attachment)<a class="attachment" href="{{ route('support.tickets.attachments.download', ['ticket' => $ticket->id, 'attachment' => $attachment->id]) }}">{{ $attachment->original_name }} · {{ number_format($attachment->size_bytes / 1024, 0) }} KB</a>@endforeach</div>@endif
        </article>
    @endforeach
</div>
@if(!in_array($ticket->status, ['closed', 'resolved'], true))
    <div class="card" style="margin-top:16px"><h2>Reply to this ticket</h2><form method="POST" action="{{ route('support.tickets.reply', ['ticket' => $ticket->id]) }}" enctype="multipart/form-data" class="form-grid">{!! csrf_field() !!}<div class="field full"><label for="reply-body">Message</label><textarea id="reply-body" name="body" required maxlength="12000" placeholder="Add details or answer a question from support."></textarea></div><div class="field full"><label for="reply-attachments">Attachments (optional)</label><input id="reply-attachments" type="file" name="attachments[]" multiple accept=".jpg,.jpeg,.png,.gif,.pdf,.txt,.zip"><p class="help">Up to 5 files, maximum 5 MB each.</p></div><div class="field full"><button class="primary" type="submit">Send reply</button></div></form></div>
@else
    <div class="notice" style="margin-top:16px">This ticket is {{ $ticket->status }}. Reopen it to add another reply.</div>
@endif
@endsection
