<?php

declare(strict_types=1);

use App\Training\Routes as ExampleRoutes;
use Illuminate\Support\Facades\Route;
use Modules\Employees\App\Http\Controllers\EmployeesHubController;
use Modules\Employees\App\Http\Controllers\MovementController;
use Modules\Employees\App\Http\Controllers\OnboardingController;

// Scanner lõi đã bọc web + module.active:Employees; vẫn bắt buộc auth + can:access Employees.
Route::name('modules.employees.')
    ->prefix('modules/employees')
    ->middleware(['auth', 'can:access Employees', \Modules\Employees\App\Http\LeaveResponses::class])
    ->group(__DIR__.'/leaves.php');

Route::prefix('modules/employees')
    ->name('modules.employees.')
    ->middleware(['auth', 'can:access Employees'])
    ->group(function (): void {
        Route::get('/', [EmployeesHubController::class, 'dashboard'])->name('index');
        Route::get('/dashboard', [EmployeesHubController::class, 'dashboard'])->name('dashboard');
        Route::get('/ux-mock', [EmployeesHubController::class, 'uxStudioMock'])->name('mock.studio');
        Route::get('/offboarding', [EmployeesHubController::class, 'offboardingMock'])->name('mock.offboarding');
        Route::get('/skills', [EmployeesHubController::class, 'skillsAiMock'])->name('mock.skills');
        Route::get('/training', [EmployeesHubController::class, 'trainingAiMock'])->name('mock.training');
        Route::get('/assets/{file}', [EmployeesHubController::class, 'asset'])
            ->where('file', 'employees-mocks\.js')
            ->name('assets');

        Route::prefix('onboarding')->name('onboarding.')->group(function (): void {
            Route::get('/', [OnboardingController::class, 'index'])->name('index');
            Route::get('/create', [OnboardingController::class, 'create'])->name('create');
            Route::post('/', [OnboardingController::class, 'store'])->name('store');
            Route::get('/{employeeId}', [OnboardingController::class, 'show'])->name('show');
            Route::get('/{employeeId}/edit', [OnboardingController::class, 'edit'])->name('edit');
            Route::put('/{employeeId}', [OnboardingController::class, 'update'])->name('update');
            Route::post('/{employeeId}/submit', [OnboardingController::class, 'submit'])->name('submit');
            Route::post('/{employeeId}/approve', [OnboardingController::class, 'approve'])->name('approve');
            Route::post('/{employeeId}/reject', [OnboardingController::class, 'reject'])->name('reject');
            Route::post('/{employeeId}/documents', [OnboardingController::class, 'uploadDocument'])->name('documents.store');
            Route::patch('/{employeeId}/documents/{documentId}/consent', [OnboardingController::class, 'updateDocumentConsent'])->name('documents.consent');
            Route::get('/{employeeId}/documents/{documentId}/download', [OnboardingController::class, 'downloadDocument'])->name('documents.download');
        });

        Route::prefix('transfers')->name('transfers.')->group(function (): void {
            Route::get('/', [MovementController::class, 'index'])->name('index');
            Route::get('/create', [MovementController::class, 'create'])->name('create');
            Route::post('/', [MovementController::class, 'store'])->name('store');
            Route::get('/{movementId}', [MovementController::class, 'show'])->name('show');
            Route::post('/{movementId}/approve', [MovementController::class, 'approve'])->name('approve');
            Route::post('/{movementId}/reject', [MovementController::class, 'reject'])->name('reject');
            Route::post('/{movementId}/cancel', [MovementController::class, 'cancel'])->name('cancel');
            Route::post('/{movementId}/apply', [MovementController::class, 'apply'])->name('apply');
        });

        Route::get('/reports/history', [MovementController::class, 'historyReport'])->name('reports.history');
    });

// Giữ nguyên vùng thực hành mẫu của phân hệ Employees theo hướng dẫn custom ERP.Core.
ExampleRoutes::register('Employees', 'employees');

Route::name('modules.employees.')
    ->prefix('modules/employees')
    ->middleware(['auth', 'can:access Employees', \Modules\Employees\App\Http\ContractResponses::class])
    ->group(__DIR__.'/contracts.php');
