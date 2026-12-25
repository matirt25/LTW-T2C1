<?php

declare(strict_types=1);

namespace Modules\Employees\App\Console;

use Carbon\CarbonImmutable;
use Illuminate\Console\Command;
use Modules\Employees\App\Services\Transfer\MovementService;

final class ApplyDueEmployeeMovementsCommand extends Command
{
    protected $signature = 'employees:apply-due-movements {--date= : Override effective cutoff date (YYYY-MM-DD)}';

    protected $description = 'Apply approved employee movements whose effective_date has been reached.';

    public function handle(MovementService $service): int
    {
        $dateOption = $this->option('date');
        $cutoff = is_string($dateOption) && trim($dateOption) !== ''
            ? CarbonImmutable::parse($dateOption)
            : CarbonImmutable::today();

        $applied = $service->applyAllDueMovements($cutoff);
        $this->info(sprintf('Applied %d due employee movement(s) as of %s.', $applied, $cutoff->toDateString()));

        return self::SUCCESS;
    }
}
