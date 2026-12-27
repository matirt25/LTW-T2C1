<?php

declare(strict_types=1);

namespace Modules\Employees\App\Enums;

enum ContractStatus: string
{
    case Draft = 'draft';
    case PendingApproval = 'pending_approval';
    case Rejected = 'rejected';
    case PendingSignature = 'pending_signature';
    case Signed = 'signed';
    case Active = 'active';
    case Expired = 'expired';
    case Terminated = 'terminated';
}
