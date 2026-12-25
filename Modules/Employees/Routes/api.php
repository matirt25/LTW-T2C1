<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;
use Modules\Employees\App\Http\Controllers\Api\OnboardingApiController;

Route::prefix('onboarding')
    ->name('api.modules.employees.onboarding.')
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
