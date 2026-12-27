<?php

declare(strict_types=1);

namespace Modules\Employees\App\Console;

use Carbon\CarbonImmutable;
use Illuminate\Console\Command;
use Modules\Employees\App\Services\Onboarding\OnboardingService;

/**
 * HR-FR-01: activate approved on-boardings once their `start_date` (official first working day)
 * has been reached. Early approvals stay `pending_onboarding` + stage `approved` until then.
 */
final class ActivateDueOnboardingsCommand extends Command
{
    protected $signature = 'employees:activate-due-onboardings {--date= : Override the cut-off date (YYYY-MM-DD)}';

    protected $description = 'Activate approved on-boardings whose start_date has been reached (never earlier).';

    public function handle(OnboardingService $service): int
    {
        $dateOption = $this->option('date');
        $cutoff = is_string($dateOption) && trim($dateOption) !== ''
            ? CarbonImmutable::parse($dateOption)->startOfDay()
            : CarbonImmutable::today();

        $activated = $service->activateDueOnboardings($cutoff);
        $this->info(sprintf('Activated %d due on-boarding profile(s) as of %s.', $activated, $cutoff->toDateString()));

        return self::SUCCESS;
    }
}
