<?php

declare(strict_types=1);

namespace Modules\Employees\App\Console;

use Illuminate\Console\Command;
use Illuminate\Validation\ValidationException;
use Modules\Employees\App\Services\DueDateCutoff;
use Modules\Employees\App\Services\Onboarding\OnboardingService;

/**
 * HR-FR-01: activate approved on-boardings once their `start_date` (official first working day)
 * has been reached. Early approvals stay `pending_onboarding` + stage `approved` until then.
 */
final class ActivateDueOnboardingsCommand extends Command
{
    protected $signature = 'employees:activate-due-onboardings {--date= : Cutoff date (YYYY-MM-DD, today or earlier)}';

    protected $description = 'Activate approved on-boardings whose start_date has been reached (never earlier).';

    public function handle(OnboardingService $service): int
    {
        try {
            $cutoff = $this->input->hasParameterOption('--date')
                ? DueDateCutoff::fromOption($this->option('date'))
                : DueDateCutoff::resolve();
        } catch (ValidationException $e) {
            $this->error($e->getMessage());

            return self::FAILURE;
        }

        $activated = $service->activateDueOnboardings($cutoff);
        $this->info(sprintf('Activated %d due on-boarding profile(s) as of %s.', $activated, $cutoff->toDateString()));

        return self::SUCCESS;
    }
}
