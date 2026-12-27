<?php

declare(strict_types=1);

namespace Modules\Employees\App\Events;

use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

final class EmployeeOnboardingActivated
{
    use Dispatchable;
    use SerializesModels;

    public function __construct(
        public readonly string $eventId,
        public readonly string $sourceEmployeeId,
        public readonly string $employeeCode,
        public readonly int $dataVersion,
        public readonly int $actorId,
        public readonly string $effectiveDate,
    ) {}
}
