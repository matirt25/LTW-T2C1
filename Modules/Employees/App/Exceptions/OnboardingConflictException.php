<?php

declare(strict_types=1);

namespace Modules\Employees\App\Exceptions;

use Symfony\Component\HttpKernel\Exception\HttpException;

class OnboardingConflictException extends HttpException
{
    public function __construct(string $message, public readonly string $errorCode = 'onboarding_conflict')
    {
        parent::__construct(409, $message);
    }
}
