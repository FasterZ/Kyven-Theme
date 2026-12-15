@extends('support.layout')
@section('title', 'Create support ticket')
@section('content')
<div class="page-head"><div><h1>Create a ticket</h1><p>Describe the issue and the support team will reply in your ticket thread.</p></div><div class="actions"><a class="button" href="{{ route('support.tickets.index') }}">My tickets</a></div></div>
<div class="card">
    <form method="POST" action="{{ route('support.tickets.store') }}" enctype="multipart/form-data" class="form-grid">
        {!! csrf_field() !!}
        <div class="field wide"><label for="subject">Subject</label><input id="subject" name="subject" maxlength="191" required value="{{ old('subject') }}" placeholder="Briefly describe what you need help with"></div>
        <div class="field"><label for="category">Category</label><select id="category" name="category" required>@foreach($categories as $key => $label)<option value="{{ $key }}" {{ old('category', 'other') === $key ? 'selected' : '' }}>{{ $label }}</option>@endforeach</select></div>
        <div class="field"><label for="priority">Priority</label><select id="priority" name="priority" required>@foreach($priorities as $key => $label)<option value="{{ $key }}" {{ old('priority', 'normal') === $key ? 'selected' : '' }}>{{ $label }}</option>@endforeach</select><p class="help">Choose urgent only if the service is unavailable or there is an active security issue.</p></div>
        <div class="field full"><label for="body">Message</label><textarea id="body" name="body" required maxlength="12000" placeholder="Include the steps to reproduce the problem and any error text.">{{ old('body') }}</textarea></div>
        <div class="field full"><label for="attachments">Attachments (optional)</label><input id="attachments" type="file" name="attachments[]" multiple accept=".jpg,.jpeg,.png,.gif,.pdf,.txt,.zip"><p class="help">Up to 5 files, maximum 5 MB each. Accepted: images, PDF, text/log files, and ZIP. Files are private to you and panel root administrators.</p></div>
        <div class="field full"><button class="primary" type="submit">Submit ticket</button></div>
    </form>
</div>
@endsection
