<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;
use Modules\Employees\App\Http\Controllers\LeaveController;

Route::prefix('leave-requests')->name('leaves.')->controller(LeaveController::class)->group(function (): void {
    Route::get('/', 'index')->name('index');
    Route::post('/', 'store')->name('store');
    Route::get('/availability', 'availability')->name('availability');
     Route::get('/{record}', 'show')->whereUuid('record')->name('show');

    Route::post('/{record}/{action}', 'decide')->whereUuid('record')
        ->whereIn('action', ['submit','approve','reject','cancel','withdraw','refund','retain','reassign'])->name('decide');
});
