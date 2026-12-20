<?php

use Illuminate\Support\Facades\Route;
use Pterodactyl\Http\Controllers\Admin\SeoManagerController;

Route::get('/', [SeoManagerController::class, 'index'])->name('index');
Route::post('/settings', [SeoManagerController::class, 'saveSettings'])->name('settings');
Route::post('/pages', [SeoManagerController::class, 'storePage'])->name('pages.store');
Route::put('/pages/{id}', [SeoManagerController::class, 'updatePage'])->where('id', '[0-9a-fA-F-]{36}')->name('pages.update');
Route::delete('/pages/{id}', [SeoManagerController::class, 'deletePage'])->where('id', '[0-9a-fA-F-]{36}')->name('pages.delete');
Route::post('/pages/{id}/duplicate', [SeoManagerController::class, 'duplicatePage'])->where('id', '[0-9a-fA-F-]{36}')->name('pages.duplicate');
