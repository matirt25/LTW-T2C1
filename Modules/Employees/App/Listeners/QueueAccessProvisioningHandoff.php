<?php

declare(strict_types=1);

namespace Modules\Employees\App\Listeners;

use App\Models\User;
use Modules\Employees\App\Contracts\AccessProvisioningHandoffContract;
use Modules\Employees\App\Events\EmployeeOnboardingActivated;
use Modules\Employees\App\Models\Employee;

final class QueueAccessProvisioningHandoff
{
    public function __construct(
        private readonly AccessProvisioningHandoffContract $handoff,
    ) {}

    public function handle(EmployeeOnboardingActivated $event): void
    {
        $employee = Employee::with(['company', 'department', 'position'])->find($event->sourceEmployeeId);
        $actor = User::find($event->actorId);

        if ($employee === null || $actor === null) {
            return;
        }

        // Idempotent by event/source/version; keeps status=pending if downstream consumer is not active.
        $this->handoff->recordActivationHandoffs($employee, $actor, $event->eventId);
    }
}
