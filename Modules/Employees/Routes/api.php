<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;
use Modules\Employees\App\Http\Controllers\Api\MovementApiController;
use Modules\Employees\App\Http\Controllers\Api\OnboardingApiController;

Route::name('api.modules.employees.')
    ->middleware(\Modules\Employees\App\Http\LeaveResponses::class)
    ->group(__DIR__.'/leaves.php');

Route::prefix('onboarding')
    ->name('api.modules.employees.onboarding.')
    ->middleware(\Modules\Employees\App\Http\OnboardingResponses::class)
    ->group(function (): void {
        Route::get('/', [OnboardingApiController::class, 'index'])->name('index');
        Route::post('/', [OnboardingApiController::class, 'store'])->name('store');
        Route::get('/{employeeId}', [OnboardingApiController::class, 'show'])->name('show');
        Route::put('/{employeeId}', [OnboardingApiController::class, 'update'])->name('update');
        Route::post('/{employeeId}/submit', [OnboardingApiController::class, 'submit'])->name('submit');
        Route::post('/{employeeId}/approve', [OnboardingApiController::class, 'approve'])->name('approve');
        Route::post('/{employeeId}/reject', [OnboardingApiController::class, 'reject'])->name('reject');
        Route::post('/{employeeId}/documents', [OnboardingApiController::class, 'uploadDocument'])->name('documents.store');
        Route::patch('/{employeeId}/documents/{documentId}/consent', [OnboardingApiController::class, 'updateDocumentConsent'])->name('documents.consent');
        Route::get('/{employeeId}/documents/{documentId}/download', [OnboardingApiController::class, 'downloadDocument'])->name('documents.download');
    });

Route::prefix('transfers')
    ->name('api.modules.employees.transfers.')
    ->middleware(\Modules\Employees\App\Http\MovementResponses::class)
    ->group(function (): void {
        Route::get('/', [MovementApiController::class, 'index'])->name('index');
        Route::post('/', [MovementApiController::class, 'store'])->name('store');
        Route::get('/{movementId}', [MovementApiController::class, 'show'])->name('show');
        Route::post('/{movementId}/approve', [MovementApiController::class, 'approve'])->name('approve');
        Route::post('/{movementId}/reject', [MovementApiController::class, 'reject'])->name('reject');
        Route::post('/{movementId}/cancel', [MovementApiController::class, 'cancel'])->name('cancel');
        Route::post('/{movementId}/apply', [MovementApiController::class, 'apply'])->name('apply');
    });

Route::get('/reports/history', [MovementApiController::class, 'historyReport'])
    ->middleware(\Modules\Employees\App\Http\MovementResponses::class)
    ->name('api.modules.employees.reports.history');

Route::name('api.modules.employees.')
    ->middleware(\Modules\Employees\App\Http\ContractResponses::class)
    ->group(__DIR__.'/contracts.php');
