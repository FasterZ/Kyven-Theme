@extends('layouts.admin')
@section('title', $ticket->reference . ' · Support')
@section('content-header')<h1>{{ $ticket->subject }} <small>{{ $ticket->reference }}</small></h1>@endsection
@section('content')
<style>
    .kyven-support-show .support-grid { display:grid; grid-template-columns:minmax(0,2fr) minmax(275px,1fr); gap:16px; }
    .kyven-support-show .box { border-radius:9px; overflow:hidden; }
    .kyven-support-show .box-body { padding:16px; }
    .kyven-support-show .reply { border:1px solid #d6dbe1; border-radius:8px; padding:14px; margin-bottom:12px; background:#fff; overflow-wrap:anywhere; }
    .kyven-support-show .reply.internal { border-color:#f59e0b; background:#fffbeb; }
    .kyven-support-show .reply-head { display:flex; justify-content:space-between; gap:10px; margin-bottom:9px; font-size:13px; }
    .kyven-support-show .reply-body { white-space:pre-wrap; }
    .kyven-support-show .attachment { display:inline-block; margin:10px 8px 0 0; border:1px solid #cbd5e1; border-radius:6px; padding:5px 8px; }
    .kyven-support-show .form-group textarea { min-height:130px; resize:vertical; }
    @media(max-width:900px){.kyven-support-show .support-grid{grid-template-columns:1fr}}
</style>
<div class="kyven-support-show">
    @if(session('status'))<div class="alert alert-success" role="status">{{ session('status') }}</div>@endif
    @if($errors->any())<div class="alert alert-danger" role="alert"><ul style="margin-bottom:0">@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif
    <p><a href="{{ route('admin.support.tickets.index') }}">← Back to Support Tickets</a></p>
    <div class="support-grid">
        <div>
            <div class="box box-primary"><div class="box-header with-border"><h3 class="box-title">Conversation</h3></div><div class="box-body">
                @foreach($ticket->replies as $reply)
                    <article class="reply {{ $reply->is_internal ? 'internal' : '' }}">
                        <div class="reply-head"><strong>{{ $reply->author?->username ?? 'Former user' }}{{ $reply->is_internal ? ' · Internal note' : ($reply->author?->root_admin ? ' · Support' : ' · Customer') }}</strong><span class="text-muted">{{ $reply->created_at->format('M j, Y H:i') }}</span></div>
                        <div class="reply-body">{!! nl2br(e($reply->body)) !!}</div>
                        @foreach($reply->attachments as $attachment)<a class="attachment" href="{{ route('admin.support.tickets.attachments.download', ['ticket' => $ticket->id, 'attachment' => $attachment->id]) }}">{{ $attachment->original_name }} · {{ number_format($attachment->size_bytes / 1024, 0) }} KB</a>@endforeach
                    </article>
                @endforeach
            </div></div>
            <div class="box box-success"><div class="box-header with-border"><h3 class="box-title">Reply to customer</h3></div><div class="box-body">
                <form method="POST" action="{{ route('admin.support.tickets.reply', ['ticket' => $ticket->id]) }}" enctype="multipart/form-data">{!! csrf_field() !!}
                    <div class="form-group"><label for="public-reply">Public reply</label><textarea id="public-reply" class="form-control" name="body" maxlength="12000" required></textarea></div>
                    <div class="form-group"><label for="public-attachments">Attachments (optional)</label><input id="public-attachments" type="file" name="attachments[]" multiple accept=".jpg,.jpeg,.png,.gif,.pdf,.txt,.zip"><p class="help-block">Up to 5 files, maximum 5 MB each.</p></div>
                    <button class="btn btn-success" type="submit"><i class="fa fa-reply"></i> Send reply</button>
                </form>
            </div></div>
            <div class="box box-warning"><div class="box-header with-border"><h3 class="box-title">Internal note</h3></div><div class="box-body">
                <p class="text-muted">Only root administrators can see internal notes. They are never shown to the customer.</p>
                <form method="POST" action="{{ route('admin.support.tickets.note', ['ticket' => $ticket->id]) }}" enctype="multipart/form-data">{!! csrf_field() !!}
                    <div class="form-group"><label for="internal-note">Note</label><textarea id="internal-note" class="form-control" name="body" maxlength="12000" required></textarea></div>
                    <div class="form-group"><label for="internal-attachments">Attachments (optional)</label><input id="internal-attachments" type="file" name="attachments[]" multiple accept=".jpg,.jpeg,.png,.gif,.pdf,.txt,.zip"></div>
                    <button class="btn btn-warning" type="submit"><i class="fa fa-sticky-note"></i> Save internal note</button>
                </form>
            </div></div>
        </div>
        <aside>
            <div class="box box-info"><div class="box-header with-border"><h3 class="box-title">Ticket details</h3></div><div class="box-body">
                <p><strong>Customer:</strong><br>{{ $ticket->requester?->username ?? 'Deleted user' }}<br><small>{{ $ticket->requester?->email ?? '—' }}</small></p>
                <p><strong>Created:</strong><br>{{ $ticket->created_at->format('M j, Y H:i') }}</p>
                <p><strong>Reference:</strong><br><code>{{ $ticket->reference }}</code></p>
                <form method="POST" action="{{ route('admin.support.tickets.update', ['ticket' => $ticket->id]) }}">{!! csrf_field() !!}{{ method_field('PATCH') }}
                    <div class="form-group"><label for="status">Status</label><select id="status" name="status" class="form-control" required>@foreach($statuses as $key => $label)<option value="{{ $key }}" {{ $ticket->status === $key ? 'selected' : '' }}>{{ $label }}</option>@endforeach</select></div>
                    <div class="form-group"><label for="priority">Priority</label><select id="priority" name="priority" class="form-control" required>@foreach($priorities as $key => $label)<option value="{{ $key }}" {{ $ticket->priority === $key ? 'selected' : '' }}>{{ $label }}</option>@endforeach</select></div>
                    <div class="form-group"><label for="category">Category</label><select id="category" name="category" class="form-control" required>@foreach($categories as $key => $label)<option value="{{ $key }}" {{ $ticket->category === $key ? 'selected' : '' }}>{{ $label }}</option>@endforeach</select></div>
                    <div class="form-group"><label for="assigned-to">Assign to root admin</label><select id="assigned-to" name="assigned_to" class="form-control"><option value="">Unassigned</option>@foreach($admins as $admin)<option value="{{ $admin->id }}" {{ (string)$ticket->assigned_to === (string)$admin->id ? 'selected' : '' }}>{{ $admin->username }}</option>@endforeach</select></div>
                    <button class="btn btn-primary" type="submit"><i class="fa fa-save"></i> Update ticket</button>
                </form>
            </div></div>
        </aside>
    </div>
</div>
@endsection
