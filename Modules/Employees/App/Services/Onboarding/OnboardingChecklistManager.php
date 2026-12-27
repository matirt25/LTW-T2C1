<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Onboarding;

use App\Models\User;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\OnboardingChecklistItem;

final class OnboardingChecklistManager
{
    /**
     * @param  array<string, bool>  $checklistStatuses
     */
    public function initialize(Employee $employee, User $actor, array $checklistStatuses): void
    {
        $definitions = (array) config('employees_options.required_checklist_items', []);

        foreach ($definitions as $def) {
            $code = strtoupper((string) $def['code']);
            $completed = (bool) ($checklistStatuses[$code] ?? false);

            OnboardingChecklistItem::query()->create([
                'employee_id' => $employee->id,
                'code' => $code,
                'label' => (string) $def['label'],
                'is_required' => (bool) ($def['is_required'] ?? true),
                'is_completed' => $completed,
                'completed_at' => $completed ? now() : null,
                'completed_by' => $completed ? $actor->id : null,
            ]);
        }
    }

    /**
     * @param  array<string, bool>  $checklistStatuses
     */
    public function sync(Employee $employee, User $actor, array $checklistStatuses): void
    {
        $items = OnboardingChecklistItem::query()->where('employee_id', $employee->id)->get();

        foreach ($items as $item) {
            $code = strtoupper($item->code);
            if (! array_key_exists($code, $checklistStatuses)) {
                continue;
            }

            $done = (bool) $checklistStatuses[$code];
            if ($item->is_completed === $done) {
                continue;
            }

            $item->fill([
                'is_completed' => $done,
                'completed_at' => $done ? now() : null,
                'completed_by' => $done ? $actor->id : null,
            ])->save();
        }
    }
}
