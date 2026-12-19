<?php

use Illuminate\Support\Facades\Route;
use Pterodactyl\Http\Controllers\Auth\KyvenDiscordController;
use Pterodactyl\Http\Controllers\Auth\KyvenRegistrationController;

Route::get('/register', [KyvenRegistrationController::class, 'index'])
    ->name('kyven.auth.register');

Route::post('/register', [KyvenRegistrationController::class, 'store'])
    ->middleware(['throttle:authentication', 'recaptcha'])
    ->name('kyven.auth.register.store');

Route::get('/discord', [KyvenDiscordController::class, 'redirect'])
    ->middleware('throttle:authentication')
    ->name('kyven.auth.discord');

Route::get('/discord/callback', [KyvenDiscordController::class, 'callback'])
    ->middleware('throttle:authentication')
    ->name('kyven.auth.discord.callback');
