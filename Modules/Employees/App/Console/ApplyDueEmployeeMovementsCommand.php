<?php

declare(strict_types=1);

namespace Modules\Employees\App\Console;

use Illuminate\Console\Command;
use Illuminate\Validation\ValidationException;
use Modules\Employees\App\Services\DueDateCutoff;
use Modules\Employees\App\Services\Transfer\MovementService;

final class ApplyDueEmployeeMovementsCommand extends Command
{
    protected $signature = 'employees:apply-due-movements {--date= : Cutoff date (YYYY-MM-DD, today or earlier)}';

    protected $description = 'Apply approved employee movements whose effective_date has been reached.';

    public function handle(MovementService $service): int
    {
        try {
            $cutoff = $this->input->hasParameterOption('--date')
                ? DueDateCutoff::fromOption($this->option('date'))
                : DueDateCutoff::resolve();
        } catch (ValidationException $e) {
            $this->error($e->getMessage());

            return self::FAILURE;
        }

        $applied = $service->applyAllDueMovements($cutoff);
        $this->info(sprintf('Applied %d due employee movement(s) as of %s.', $applied, $cutoff->toDateString()));

        return self::SUCCESS;
    }
}
