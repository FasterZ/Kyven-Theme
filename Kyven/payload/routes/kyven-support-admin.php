<?php

use Illuminate\Support\Facades\Route;
use Pterodactyl\Http\Controllers\Admin\SupportTicketController;

Route::prefix('support/tickets')->name('admin.support.tickets.')->group(function (): void {
    Route::get('/', [SupportTicketController::class, 'index'])->name('index');
    Route::get('/unread-count', [SupportTicketController::class, 'unreadCount'])->name('unread-count');
    Route::get('/{ticket}', [SupportTicketController::class, 'show'])->whereNumber('ticket')->name('show');
    Route::patch('/{ticket}', [SupportTicketController::class, 'update'])->whereNumber('ticket')->name('update');
    Route::post('/{ticket}/replies', [SupportTicketController::class, 'reply'])->whereNumber('ticket')->middleware('throttle:60,1')->name('reply');
    Route::post('/{ticket}/notes', [SupportTicketController::class, 'note'])->whereNumber('ticket')->middleware('throttle:60,1')->name('note');
    Route::get('/{ticket}/attachments/{attachment}', [SupportTicketController::class, 'downloadAttachment'])->whereNumber('ticket')->whereNumber('attachment')->name('attachments.download');
});
