<?php

declare(strict_types=1);

namespace Modules\Employees\App\Contracts;

use App\Models\User;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeMovement;
use Modules\Employees\App\Models\IntegrationHandoff;

interface MovementPlanningHandoffContract
{
    /**
     * Record cross-module Planning synchronization handoff for an applied movement.
     * Must record `pending` when Planning consumer is not configured — NEVER mock confirmed.
     *
     * @return list<IntegrationHandoff>
     */
    public function recordMovementHandoffs(EmployeeMovement $movement, Employee $employee, User $actor, string $eventId): array;
}
