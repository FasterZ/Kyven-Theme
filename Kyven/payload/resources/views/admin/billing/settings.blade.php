@extends('layouts.admin')
@section('title', 'Billing Settings')
@section('content-header')
    <h1>Billing Settings <small>Configure payment providers and wallet rules.</small></h1>
    <ol class="breadcrumb"><li><a href="{{ route('admin.index') }}">Admin</a></li><li><a href="{{ route('admin.billing.index') }}">Kyven Billing</a></li><li class="active">Settings</li></ol>
@endsection
@section('content')
<style>
    .kyven-billing .billing-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}.kyven-billing .billing-nav a{padding:8px 12px;border:1px solid #d4d9df;border-radius:7px;background:#fff}.kyven-billing .box{border-radius:8px;overflow:hidden}.kyven-billing .billing-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}.kyven-billing .form-control{max-width:760px}.kyven-billing .help{color:#6b7280}.kyven-billing .secret{max-width:760px}.kyven-billing .switch{display:flex;align-items:center;gap:9px;font-weight:700}.kyven-billing .switch input{width:18px;height:18px;accent-color:#38bdf8}.kyven-billing .note{border-left:4px solid #f59e0b;padding:10px 13px;background:#fff8e7;margin:12px 0}.kyven-billing .status{font-weight:700}
</style>
<div class="kyven-billing">
    <nav class="billing-nav"><a href="{{ route('admin.billing.index') }}">Overview</a><a href="{{ route('admin.billing.settings') }}">Settings & gateways</a><a href="{{ route('admin.billing.plans') }}">Plans</a><a href="{{ route('admin.billing.orders') }}">Orders</a><a href="{{ route('admin.billing.subscriptions') }}">Subscriptions</a></nav>
    @if(session('status'))<div class="alert alert-success" role="status">{{ session('status') }}</div>@endif
    @if($errors->any())<div class="alert alert-danger" role="alert"><ul style="margin:0">@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif
    <form method="POST" action="{{ route('admin.billing.settings.save') }}">
        {!! csrf_field() !!}
        <div class="box"><div class="box-header with-border"><h3 class="box-title">Wallet and overdue service policy</h3></div><div class="box-body">
            <div class="billing-grid">
                <div class="form-group"><label for="grace-days">Grace period (days)</label><input class="form-control" id="grace-days" type="number" name="grace_days" min="0" max="30" value="{{ old('grace_days', $settings['grace_days']) }}" required><p class="help">After a wallet renewal fails or a gateway payment is halted, Kyven waits this long before attempting to suspend a linked server.</p></div>
                <div class="form-group"><label for="wallet-minimum">Minimum top-up (USD)</label><input class="form-control" id="wallet-minimum" type="number" name="wallet_minimum" min="0.01" step="0.01" value="{{ old('wallet_minimum', $settings['wallet_minimum']) }}" required></div>
                <div class="form-group"><label for="wallet-maximum">Maximum top-up (USD)</label><input class="form-control" id="wallet-maximum" type="number" name="wallet_maximum" min="0.01" step="0.01" value="{{ old('wallet_maximum', $settings['wallet_maximum']) }}" required></div>
            </div>
            <p class="help">Billing is currently fixed to USD. Store and wallet amounts use integer cents and a transaction ledger.</p>
        </div></div>
        <div class="box"><div class="box-header with-border"><h3 class="box-title">Razorpay</h3></div><div class="box-body">
            <label class="switch"><input type="checkbox" name="razorpay_enabled" value="1" {{ old('razorpay_enabled', $settings['razorpay']['enabled']) ? 'checked' : '' }}> Enable Razorpay payments and subscriptions</label>
            <div class="billing-grid" style="margin-top:15px">
                <div class="form-group"><label for="razorpay-mode">Account mode</label><select class="form-control" id="razorpay-mode" name="razorpay_mode"><option value="test" {{ old('razorpay_mode', $settings['razorpay']['mode']) === 'test' ? 'selected' : '' }}>Test</option><option value="live" {{ old('razorpay_mode', $settings['razorpay']['mode']) === 'live' ? 'selected' : '' }}>Live</option></select></div>
                <div class="form-group"><label for="razorpay-key-id">Key ID</label><input class="form-control" id="razorpay-key-id" type="text" name="razorpay_key_id" value="{{ old('razorpay_key_id', $settings['razorpay']['key_id']) }}" maxlength="191" autocomplete="off"></div>
                <div class="form-group"><label for="razorpay-key-secret">Key Secret</label><input class="form-control secret" id="razorpay-key-secret" type="password" name="razorpay_key_secret" value="" maxlength="512" autocomplete="new-password" placeholder="{{ $settings['razorpay']['key_secret_set'] ? 'Saved secret kept; enter a new value to rotate it' : 'Paste the API Key Secret' }}"><p class="help">{{ $settings['razorpay']['key_secret_set'] ? 'A secret is saved and encrypted. It is never displayed again.' : 'No secret saved.' }}</p></div>
                <div class="form-group"><label for="razorpay-webhook-secret">Webhook Secret</label><input class="form-control secret" id="razorpay-webhook-secret" type="password" name="razorpay_webhook_secret" value="" maxlength="512" autocomplete="new-password" placeholder="{{ $settings['razorpay']['webhook_secret_set'] ? 'Saved secret kept; enter a new value to rotate it' : 'Paste the webhook signing secret' }}"><p class="help">Configure webhook URL <code>{{ url('/billing/webhooks/razorpay') }}</code> and subscribe to captured payment and subscription lifecycle events. Signature validation uses the raw request body.</p></div>
            </div>
            @if($settings['razorpay']['key_secret_set'])<label><input type="checkbox" name="clear_razorpay_key_secret" value="1"> Clear the saved Key Secret</label><br>@endif
            @if($settings['razorpay']['webhook_secret_set'])<label><input type="checkbox" name="clear_razorpay_webhook_secret" value="1"> Clear the saved Webhook Secret</label>@endif
        </div></div>
        <div class="box"><div class="box-header with-border"><h3 class="box-title">NOWPayments</h3></div><div class="box-body">
            <label class="switch"><input type="checkbox" name="nowpayments_enabled" value="1" {{ old('nowpayments_enabled', $settings['nowpayments']['enabled']) ? 'checked' : '' }}> Enable NOWPayments invoices and IPN callbacks</label>
            <div class="billing-grid" style="margin-top:15px">
                <div class="form-group"><label class="switch"><input type="checkbox" name="nowpayments_sandbox" value="1" {{ old('nowpayments_sandbox', $settings['nowpayments']['sandbox']) ? 'checked' : '' }}> Use NOWPayments sandbox</label><p class="help">Use sandbox credentials and test IPN configuration before live payments.</p></div>
                <div class="form-group"><label for="nowpayments-api-key">API Key</label><input class="form-control secret" id="nowpayments-api-key" type="password" name="nowpayments_api_key" value="" maxlength="512" autocomplete="new-password" placeholder="{{ $settings['nowpayments']['api_key_set'] ? 'Saved API key kept; enter a new value to rotate it' : 'Paste your NOWPayments API key' }}"><p class="help">{{ $settings['nowpayments']['api_key_set'] ? 'API key saved and encrypted.' : 'No API key saved.' }}</p></div>
                <div class="form-group"><label for="nowpayments-ipn-secret">IPN Secret</label><input class="form-control secret" id="nowpayments-ipn-secret" type="password" name="nowpayments_ipn_secret" value="" maxlength="512" autocomplete="new-password" placeholder="{{ $settings['nowpayments']['ipn_secret_set'] ? 'Saved IPN secret kept; enter a new value to rotate it' : 'Paste your separate IPN Secret' }}"><p class="help">The IPN Secret is separate from the API Key. Configure callback URL <code>{{ url('/billing/webhooks/nowpayments') }}</code>. Kyven verifies HMAC-SHA512 signatures and processes payment notifications idempotently.</p></div>
            </div>
            @if($settings['nowpayments']['api_key_set'])<label><input type="checkbox" name="clear_nowpayments_api_key" value="1"> Clear the saved API Key</label><br>@endif
            @if($settings['nowpayments']['ipn_secret_set'])<label><input type="checkbox" name="clear_nowpayments_ipn_secret" value="1"> Clear the saved IPN Secret</label>@endif
            <hr>
            <label class="switch"><input type="checkbox" name="nowpayments_subscriptions_enabled" value="1" {{ old('nowpayments_subscriptions_enabled', $settings['nowpayments']['subscriptions_enabled']) ? 'checked' : '' }}> Enable NOWPayments subscription-plan checkout</label>
            <div class="note"><strong>Account capability check:</strong> enable this only after confirming the subscription API is available for this merchant account and its supported intervals. The standard NOWPayments subscription flow can send invoice links and reminders; that alone does not prove automatic wallet debiting. Kyven does not claim ChangeNOW-authorized auto-debit until the account and API capability are verified.</div>
        </div></div>
        <div class="alert alert-info">Secrets are application-encrypted using the panel <code>APP_KEY</code>. Keep that key backed up and do not change it casually; rotating it without re-encrypting the stored values will make saved billing credentials unreadable. Stripe is intentionally not included.</div>
        <button class="btn btn-primary" type="submit"><i class="fa fa-save"></i> Save billing settings</button>
    </form>
</div>
@endsection
