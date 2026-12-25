<?php

declare(strict_types=1);

namespace Modules\Employees\Providers;

use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;
use Modules\Employees\App\Contracts\AccessProvisioningHandoffContract;
use Modules\Employees\App\Events\EmployeeOnboardingActivated;
use Modules\Employees\App\Listeners\QueueAccessProvisioningHandoff;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Policies\EmployeePolicy;
use Modules\Employees\App\Services\Onboarding\PendingAccessProvisioningHandoff;

class ModuleServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->mergeConfigFrom(__DIR__.'/../Config/options.php', 'employees_options');

        $this->app->bind(
            AccessProvisioningHandoffContract::class,
            PendingAccessProvisioningHandoff::class
        );
    }

    public function boot(): void
    {
        $this->loadViewsFrom(__DIR__.'/../Resources/views', 'employees');
        $this->loadMigrationsFrom(__DIR__.'/../Database/Migrations');

        Gate::policy(Employee::class, EmployeePolicy::class);

        Event::listen(
            EmployeeOnboardingActivated::class,
            QueueAccessProvisioningHandoff::class
        );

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
