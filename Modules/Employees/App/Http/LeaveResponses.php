<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http;

final class LeaveResponses extends WorkflowResponses
{
    protected const PREFIX = 'HR_LEAVE';
    protected const FORM_FIELDS = ['start_date', 'end_date', 'type_code', 'request_reason'];
}
