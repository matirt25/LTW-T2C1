<?php

declare(strict_types=1);

namespace Modules\Employees\App\Enums;

enum LeaveStatus: string
{
    case Draft = 'draft';
    case PendingApproval = 'pending_approval';
    case Rejected = 'rejected';
    case Approved = 'approved';
    case CancellationRequested = 'cancellation_requested';
    case Cancelled = 'cancelled';
}
