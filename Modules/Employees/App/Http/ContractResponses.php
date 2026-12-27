<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http;

final class ContractResponses extends WorkflowResponses
{
    protected const PREFIX = 'HR_CONTRACT';
    protected const FORM_FIELDS = ['valid_from', 'valid_to', 'template_ref', 'employee_id', 'terms'];
}
