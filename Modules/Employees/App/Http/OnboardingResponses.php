<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http;

/**
 * Contract 2.0.0 response envelope for HR-FR-01 (onboarding API).
 */
final class OnboardingResponses extends WorkflowResponses
{
    protected const PREFIX = 'HR_ONBOARDING';

    protected const FORM_FIELDS = [];
}
