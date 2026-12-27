<?php

declare(strict_types=1);

namespace Modules\Employees\Providers;

use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;
use Modules\Employees\App\Console\ActivateDueOnboardingsCommand;
use Modules\Employees\App\Console\ApplyDueEmployeeMovementsCommand;
use Modules\Employees\App\Console\MigrateHandoffsCommand;
use Modules\Employees\App\Contracts\AccessProvisioningHandoffContract;
use Modules\Employees\App\Contracts\MovementPlanningHandoffContract;
use Modules\Employees\App\Events\EmployeeMovementApplied;
use Modules\Employees\App\Events\EmployeeOnboardingActivated;
use Modules\Employees\App\Listeners\QueueAccessProvisioningHandoff;
use Modules\Employees\App\Listeners\QueueMovementPlanningHandoff;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeMovement;
use Modules\Employees\App\Policies\EmployeeMovementPolicy;
use Modules\Employees\App\Policies\EmployeePolicy;
use Modules\Employees\App\Services\Onboarding\PendingAccessProvisioningHandoff;
use Modules\Employees\App\Services\Transfer\PendingMovementPlanningHandoff;

class ModuleServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->mergeConfigFrom(__DIR__.'/../Config/options.php', 'employees_options');

        $this->app->bind(
            AccessProvisioningHandoffContract::class,
            PendingAccessProvisioningHandoff::class
        );

        $this->app->bind(
            MovementPlanningHandoffContract::class,
            PendingMovementPlanningHandoff::class
        );
    }

    public function boot(): void
    {
        $this->loadViewsFrom(__DIR__.'/../Resources/views', 'employees');
        $this->loadMigrationsFrom(__DIR__.'/../Database/Migrations');

        Gate::policy(Employee::class, EmployeePolicy::class);
        Gate::policy(EmployeeMovement::class, EmployeeMovementPolicy::class);

        Event::listen(
            EmployeeOnboardingActivated::class,
            QueueAccessProvisioningHandoff::class
        );

        Event::listen(
            EmployeeMovementApplied::class,
            QueueMovementPlanningHandoff::class
        );

        $this->app->booted(function (): void {
            $schedule = $this->app->make(\Illuminate\Console\Scheduling\Schedule::class);
            $schedule->call(fn () => app(\Modules\Employees\App\Services\Contract\ContractWorkflow::class)->refreshDates())
                ->name('employees-contract-dates')->hourly()->withoutOverlapping();
            // HR-FR-01: activate approved on-boardings exactly from `start_date` (never earlier).
            $schedule->command('employees:activate-due-onboardings')->daily()->withoutOverlapping();
            // HR-FR-02: apply approved movements exactly from `effective_date` (never earlier).
            $schedule->command('employees:apply-due-movements')->daily()->withoutOverlapping();
        });

        if ($this->app->runningInConsole()) {
            $this->commands([
                ApplyDueEmployeeMovementsCommand::class,
                ActivateDueOnboardingsCommand::class,
                MigrateHandoffsCommand::class,
            ]);
        }

        // Routes/web.php is already loaded by core App\Providers\ModuleServiceProvider.
        // Only register Routes/api.php here with explicit api + sanctum + module.active + permission gates.
        $apiRoutes = __DIR__.'/../Routes/api.php';
        if (is_file($apiRoutes)) {
            Route::prefix('api/modules/employees')
                ->middleware(['api', 'auth:sanctum', 'module.active:Employees', 'can:access Employees'])
                ->group($apiRoutes);
        }
    }
}
