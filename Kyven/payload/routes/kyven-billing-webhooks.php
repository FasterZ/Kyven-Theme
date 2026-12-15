<?php

use Illuminate\Support\Facades\Route;
use Pterodactyl\Http\Controllers\Billing\BillingWebhookController;

Route::post('/billing/webhooks/razorpay', [BillingWebhookController::class, 'razorpay'])->name('billing.webhooks.razorpay');
Route::post('/billing/webhooks/nowpayments', [BillingWebhookController::class, 'nowpayments'])->name('billing.webhooks.nowpayments');
