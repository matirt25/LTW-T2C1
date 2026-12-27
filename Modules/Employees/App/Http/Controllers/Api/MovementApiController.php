<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Carbon\CarbonImmutable;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Modules\Employees\App\DTOs\ProposeMovementData;
use Modules\Employees\App\Http\MovementResponses;
use Modules\Employees\App\Http\Requests\ApplyMovementRequest;
use Modules\Employees\App\Http\Requests\ApproveMovementRequest;
use Modules\Employees\App\Http\Requests\CancelMovementRequest;
use Modules\Employees\App\Http\Requests\ProposeMovementRequest;
use Modules\Employees\App\Http\Requests\RejectMovementRequest;
use Modules\Employees\App\Http\Resources\EmployeeMovementResource;
use Modules\Employees\App\Services\Transfer\MovementQueryService;
use Modules\Employees\App\Services\Transfer\MovementService;

final class MovementApiController extends Controller
{
    public function __construct(
        private readonly MovementService $service,
        private readonly MovementQueryService $queries,
    ) {}

    public function index(Request $request): JsonResponse
    {
        return MovementResponses::collection(
            EmployeeMovementResource::collection(
                $this->queries->paginateVisible(
                    user: $request->user(),
                    search: trim((string) $request->query('q', '')),
                    status: trim((string) $request->query('status', '')),
                    changeType: trim((string) $request->query('change_type', '')),
                )
            )
        );
    }

    public function store(ProposeMovementRequest $request): JsonResponse
    {
        $movement = $this->service->propose(
            $request->user(),
            ProposeMovementData::fromArray($request->payload()),
        );

        return MovementResponses::resource(new EmployeeMovementResource($movement), 201);
    }

    public function show(Request $request, string $movementId): JsonResponse
    {
        $movement = $this->queries->loadDetailForUser(
            $request->user(),
            $this->queries->findMovementOrFail($movementId)
        );

        return MovementResponses::resource(new EmployeeMovementResource($movement));
    }

    public function approve(ApproveMovementRequest $request, string $movementId): JsonResponse
    {
        $validated = $request->validated();
        $updated = $this->service->approve(
            actor: $request->user(),
            movement: $this->queries->findMovementOrFail($movementId),
            expectedVersion: (int) $validated['version'],
            decisionReason: $validated['decision_reason'] ?? null,
            reconciliationNote: $validated['reconciliation_note'] ?? null,
        );

        return MovementResponses::resource(new EmployeeMovementResource($updated));
    }

    public function reject(RejectMovementRequest $request, string $movementId): JsonResponse
    {
        $validated = $request->validated();
        $updated = $this->service->reject(
            $request->user(),
            $this->queries->findMovementOrFail($movementId),
            (int) $validated['version'],
            (string) $validated['reason'],
        );

        return MovementResponses::resource(new EmployeeMovementResource($updated));
    }

    public function cancel(CancelMovementRequest $request, string $movementId): JsonResponse
    {
        $validated = $request->validated();
        $updated = $this->service->cancel(
            $request->user(),
            $this->queries->findMovementOrFail($movementId),
            (int) $validated['version'],
            (string) $validated['reason'],
        );

        return MovementResponses::resource(new EmployeeMovementResource($updated));
    }

    public function apply(ApplyMovementRequest $request, string $movementId): JsonResponse
    {
        $validated = $request->validated();
        $updated = $this->service->applyDueMovement(
            $request->user(),
            $this->queries->findMovementOrFail($movementId),
            (int) $validated['version'],
        );

        return MovementResponses::resource(new EmployeeMovementResource($updated));
    }

    public function historyReport(Request $request): JsonResponse
    {
        $asOfDate = trim((string) $request->query('as_of_date', CarbonImmutable::today()->toDateString()));
        if (! preg_match('/^\d{4}-\d{2}-\d{2}$/', $asOfDate)) {
            return MovementResponses::error(
                code: MovementResponses::errorCodeFor(422),
                message: 'Định dạng as_of_date phải là YYYY-MM-DD.',
                fields: ['as_of_date' => ['Định dạng as_of_date phải là YYYY-MM-DD.']],
                status: 422,
            );
        }

        $employeeId = trim((string) $request->query('employee_id', ''));
        $report = $this->queries->historicalStructureReport(
            user: $request->user(),
            asOfDate: $asOfDate,
            employeeId: $employeeId !== '' ? $employeeId : null,
        );

        return MovementResponses::success($report['records'], ['as_of_date' => $report['as_of_date']]);
    }
}
