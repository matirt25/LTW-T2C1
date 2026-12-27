<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;
use Modules\Employees\App\Http\Controllers\ContractController;

Route::prefix('contracts')->name('contracts.')->controller(ContractController::class)->group(function (): void {
    Route::get('/', 'index')->name('index');
    Route::post('/', 'store')->name('store');
    Route::get('/{record}', 'show')->whereUuid('record')->name('show');
    Route::get('/{record}/download', 'download')->whereUuid('record')->name('download');
    Route::post('/{record}/{action}', 'decide')->whereUuid('record')
        ->whereIn('action', ['withdraw','submit','approve','reject','sign'])->name('decide');
});
