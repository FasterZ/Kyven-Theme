@extends('layouts.admin')
@section('title', 'Edit Billing Plan')
@section('content-header')
    <h1>Edit Billing Plan <small>{{ $plan->name }}</small></h1>
    <ol class="breadcrumb"><li><a href="{{ route('admin.index') }}">Admin</a></li><li><a href="{{ route('admin.billing.index') }}">Kyven Billing</a></li><li><a href="{{ route('admin.billing.plans') }}">Plans</a></li><li class="active">{{ $plan->name }}</li></ol>
@endsection
@section('content')
<style>.kyven-billing .billing-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}.kyven-billing .billing-nav a{padding:8px 12px;border:1px solid #d4d9df;border-radius:7px;background:#fff}.kyven-billing .box{border-radius:8px;overflow:hidden}.kyven-billing .help-block{color:#6b7280}</style>
<div class="kyven-billing">
    <nav class="billing-nav"><a href="{{ route('admin.billing.index') }}">Overview</a><a href="{{ route('admin.billing.settings') }}">Settings & gateways</a><a href="{{ route('admin.billing.plans') }}">Plans</a><a href="{{ route('admin.billing.orders') }}">Orders</a><a href="{{ route('admin.billing.subscriptions') }}">Subscriptions</a></nav>
    @if($errors->any())<div class="alert alert-danger"><ul style="margin:0">@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif
    <div class="box"><div class="box-header with-border"><h3 class="box-title">Plan configuration</h3></div><div class="box-body">
        @include('admin.billing._plan-form')
    </div></div>
    <div class="alert alert-warning">Changing price or cycle affects future renewals. Existing invoices retain their original amount. If gateway price or cycle changes, Kyven will create a new provider plan on the next subscription checkout.</div>
</div>
@endsection
