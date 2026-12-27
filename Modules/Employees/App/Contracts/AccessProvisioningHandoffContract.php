<?php

declare(strict_types=1);

namespace Modules\Employees\App\Contracts;

use App\Models\User;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\IntegrationHandoff;

interface AccessProvisioningHandoffContract
{
    /**
     * Record or dispatch cross-module access provisioning handoffs with explicit source ID,
     * event ID, version, and idempotency key. Must NEVER fabricate confirmed success when
     * downstream modules are unavailable.
     *
     * @return list<IntegrationHandoff>
     */
    public function recordActivationHandoffs(Employee $employee, User $actor, string $eventId): array;
}
