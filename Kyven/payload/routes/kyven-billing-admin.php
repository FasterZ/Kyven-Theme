<?php

use Illuminate\Support\Facades\Route;
use Pterodactyl\Http\Controllers\Admin\BillingController;

Route::get('/', [BillingController::class, 'index'])->name('admin.billing.index');
Route::get('/settings', [BillingController::class, 'settings'])->name('admin.billing.settings');
Route::post('/settings', [BillingController::class, 'saveSettings'])->name('admin.billing.settings.save');

Route::get('/plans', [BillingController::class, 'plans'])->name('admin.billing.plans');
Route::post('/plans', [BillingController::class, 'createPlan'])->name('admin.billing.plans.create');
Route::get('/plans/{plan}/edit', [BillingController::class, 'editPlan'])->whereNumber('plan')->name('admin.billing.plans.edit');
Route::patch('/plans/{plan}', [BillingController::class, 'updatePlan'])->whereNumber('plan')->name('admin.billing.plans.update');
Route::delete('/plans/{plan}', [BillingController::class, 'archivePlan'])->whereNumber('plan')->name('admin.billing.plans.archive');

Route::get('/orders', [BillingController::class, 'orders'])->name('admin.billing.orders');
Route::get('/orders/{order}', [BillingController::class, 'showOrder'])->name('admin.billing.orders.show');
Route::post('/orders/{order}/provision', [BillingController::class, 'retryProvision'])->name('admin.billing.orders.provision');

Route::get('/subscriptions', [BillingController::class, 'subscriptions'])->name('admin.billing.subscriptions');
Route::post('/subscriptions/assign', [BillingController::class, 'assignExistingServer'])->name('admin.billing.subscriptions.assign');
Route::post('/subscriptions/{subscription}/cancel', [BillingController::class, 'cancelSubscription'])->whereNumber('subscription')->name('admin.billing.subscriptions.cancel');
