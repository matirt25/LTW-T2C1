<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http;

/**
 * Contract 2.0.0 response envelope for HR-FR-02 (movement / transfers API).
 */
final class MovementResponses extends WorkflowResponses
{
    protected const PREFIX = 'HR_MOVEMENT';

    protected const FORM_FIELDS = [];
}
