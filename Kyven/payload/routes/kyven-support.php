<?php

use Illuminate\Support\Facades\Route;
use Pterodactyl\Http\Controllers\Support\SupportTicketController;

Route::prefix('tickets')->name('support.tickets.')->group(function (): void {
    Route::get('/', [SupportTicketController::class, 'index'])->name('index');
    Route::get('/create', [SupportTicketController::class, 'create'])->name('create');
    Route::post('/', [SupportTicketController::class, 'store'])->middleware('throttle:5,1')->name('store');
    Route::get('/unread-count', [SupportTicketController::class, 'unreadCount'])->name('unread-count');
    Route::get('/{ticket}', [SupportTicketController::class, 'show'])->whereNumber('ticket')->name('show');
    Route::post('/{ticket}/replies', [SupportTicketController::class, 'reply'])->whereNumber('ticket')->middleware('throttle:20,1')->name('reply');
    Route::post('/{ticket}/close', [SupportTicketController::class, 'close'])->whereNumber('ticket')->name('close');
    Route::post('/{ticket}/reopen', [SupportTicketController::class, 'reopen'])->whereNumber('ticket')->name('reopen');
    Route::get('/{ticket}/attachments/{attachment}', [SupportTicketController::class, 'downloadAttachment'])->whereNumber('ticket')->whereNumber('attachment')->name('attachments.download');
});
