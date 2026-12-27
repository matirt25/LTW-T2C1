<?php

declare(strict_types=1);

namespace Modules\Employees\App\Listeners;

use App\Models\User;
use Modules\Employees\App\Contracts\MovementPlanningHandoffContract;
use Modules\Employees\App\Events\EmployeeMovementApplied;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeMovement;

final class QueueMovementPlanningHandoff
{
    public function __construct(
        private readonly MovementPlanningHandoffContract $handoff,
    ) {}

    public function handle(EmployeeMovementApplied $event): void
    {
        $movement = EmployeeMovement::query()->find($event->movementId);
        $employee = Employee::with(['company', 'department', 'position'])->find($event->sourceEmployeeId);
        $actor = User::query()->find($event->actorId);

        if ($movement === null || $employee === null || $actor === null) {
            return;
        }

        $this->handoff->recordMovementHandoffs($movement, $employee, $actor, $event->eventId);
    }
}
