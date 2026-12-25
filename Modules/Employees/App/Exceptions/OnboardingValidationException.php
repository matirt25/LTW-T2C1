<?php

declare(strict_types=1);

namespace Modules\Employees\App\Exceptions;

use Illuminate\Validation\ValidationException;

final class OnboardingValidationException
{
    /**
     * @param  array<string, list<string>|string>  $messages
     */
    public static function withMessages(array $messages): ValidationException
    {
        return ValidationException::withMessages($messages);
    }
}
