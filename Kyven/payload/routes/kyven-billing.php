<?php

use Illuminate\Support\Facades\Route;
use Pterodactyl\Http\Controllers\Billing\BillingController;

Route::get('/', [BillingController::class, 'index'])->name('billing.index');
Route::get('/plans', [BillingController::class, 'plans'])->name('billing.plans');
Route::post('/plans/{plan}/orders', [BillingController::class, 'createOrder'])->whereNumber('plan')->middleware('throttle:10,1')->name('billing.orders.create');
Route::get('/orders/{order}', [BillingController::class, 'showOrder'])->name('billing.orders.show');
Route::post('/orders/{order}/wallet', [BillingController::class, 'payOrderWithWallet'])->name('billing.orders.wallet');
Route::post('/orders/{order}/gateway', [BillingController::class, 'startGatewayCheckout'])->middleware('throttle:10,1')->name('billing.orders.gateway');
Route::post('/payments/razorpay/verify', [BillingController::class, 'verifyRazorpayPayment'])->middleware('throttle:30,1')->name('billing.payments.razorpay.verify');
Route::get('/wallet', [BillingController::class, 'wallet'])->name('billing.wallet');
Route::post('/wallet/topups', [BillingController::class, 'createTopUp'])->middleware('throttle:10,1')->name('billing.wallet.topups');
Route::get('/invoices', [BillingController::class, 'invoices'])->name('billing.invoices');
Route::get('/invoices/{invoice}', [BillingController::class, 'showInvoice'])->name('billing.invoices.show');
Route::post('/subscriptions/{subscription}/cancel', [BillingController::class, 'cancelSubscription'])->name('billing.subscriptions.cancel');
