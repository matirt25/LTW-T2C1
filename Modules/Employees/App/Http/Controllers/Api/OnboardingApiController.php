<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Modules\Employees\App\DTOs\CreateOnboardingData;
use Modules\Employees\App\DTOs\UpdateOnboardingData;
use Modules\Employees\App\Enums\DocumentType;
use Modules\Employees\App\Http\Requests\ApproveOnboardingRequest;
use Modules\Employees\App\Http\Requests\RejectOnboardingRequest;
use Modules\Employees\App\Http\Requests\StoreOnboardingRequest;
use Modules\Employees\App\Http\Requests\SubmitOnboardingRequest;
use Modules\Employees\App\Http\Requests\UpdateDocumentConsentRequest;
use Modules\Employees\App\Http\Requests\UpdateOnboardingRequest;
use Modules\Employees\App\Http\Requests\UploadEmployeeDocumentRequest;
use Modules\Employees\App\Http\OnboardingResponses;
use Modules\Employees\App\Http\Resources\EmployeeDocumentResource;
use Modules\Employees\App\Http\Resources\EmployeeResource;
use Modules\Employees\App\Services\Onboarding\EmployeeDocumentService;
use Modules\Employees\App\Services\Onboarding\OnboardingQueryService;
use Modules\Employees\App\Services\Onboarding\OnboardingService;
use Symfony\Component\HttpFoundation\StreamedResponse;

final class OnboardingApiController extends Controller
{
    public function __construct(
        private readonly OnboardingService $service,
        private readonly OnboardingQueryService $queries,
        private readonly EmployeeDocumentService $documents,
    ) {}

    public function index(Request $request): JsonResponse
    {
        return OnboardingResponses::collection(
            EmployeeResource::collection(
                $this->queries->paginateVisible(
                    user: $request->user(),
                    search: trim((string) $request->query('q', '')),
                    status: trim((string) $request->query('status', '')),
                    stage: trim((string) $request->query('stage', '')),
                )
            )
        );
    }

    public function store(StoreOnboardingRequest $request): JsonResponse
    {
        $employee = $this->service->create($request->user(), CreateOnboardingData::fromArray($request->payload()));

        return OnboardingResponses::resource(new EmployeeResource($employee), 201);
    }

    public function show(Request $request, string $employeeId): JsonResponse
    {
        $employee = $this->queries->loadDetailForUser(
            $request->user(),
            $this->queries->findEmployeeOrFail($employeeId)
        );

        return OnboardingResponses::resource(new EmployeeResource($employee));
    }

    public function update(UpdateOnboardingRequest $request, string $employeeId): JsonResponse
    {
        $updated = $this->service->update(
            $request->user(),
            $this->queries->findEmployeeOrFail($employeeId),
            UpdateOnboardingData::fromArray($request->validated()),
        );

        return OnboardingResponses::resource(new EmployeeResource($updated));
    }

    public function submit(SubmitOnboardingRequest $request, string $employeeId): JsonResponse
    {
        $validated = $request->validated();
        $updated = $this->service->submitForApproval(
            $request->user(),
            $this->queries->findEmployeeOrFail($employeeId),
            (int) $validated['version'],
            $validated['note'] ?? null,
        );

        return OnboardingResponses::resource(new EmployeeResource($updated));
    }

    public function approve(ApproveOnboardingRequest $request, string $employeeId): JsonResponse
    {
        $validated = $request->validated();
        $updated = $this->service->approve(
            $request->user(),
            $this->queries->findEmployeeOrFail($employeeId),
            (int) $validated['version'],
            $validated['reason'] ?? null,
        );

        return OnboardingResponses::resource(new EmployeeResource($updated));
    }

    public function reject(RejectOnboardingRequest $request, string $employeeId): JsonResponse
    {
        $validated = $request->validated();
        $updated = $this->service->reject(
            $request->user(),
            $this->queries->findEmployeeOrFail($employeeId),
            (int) $validated['version'],
            (string) $validated['reason'],
        );

        return OnboardingResponses::resource(new EmployeeResource($updated));
    }

    public function uploadDocument(UploadEmployeeDocumentRequest $request, string $employeeId): JsonResponse
    {
        $validated = $request->validated();
        $document = $this->documents->upload(
            actor: $request->user(),
            employee: $this->queries->findEmployeeOrFail($employeeId),
            file: $request->file('file'),
            documentType: DocumentType::from((string) $validated['document_type']),
            aiProcessingConsent: (bool) ($validated['ai_processing_consent'] ?? false),
            consentNote: $validated['consent_note'] ?? null,
            isSensitivePii: (bool) ($validated['is_sensitive_pii'] ?? true),
        );

        return OnboardingResponses::resource(new EmployeeDocumentResource($document), 201);
    }

    public function updateDocumentConsent(UpdateDocumentConsentRequest $request, string $employeeId, string $documentId): JsonResponse
    {
        $employee = $this->queries->findEmployeeOrFail($employeeId);
        $document = $this->queries->findDocumentOrFail($employee, $documentId);
        $validated = $request->validated();

        $updated = $this->documents->updateConsent(
            actor: $request->user(),
            employee: $employee,
            document: $document,
            aiProcessingConsent: (bool) $validated['ai_processing_consent'],
            consentNote: $validated['consent_note'] ?? null,
        );

        return OnboardingResponses::resource(new EmployeeDocumentResource($updated));
    }

    public function downloadDocument(Request $request, string $employeeId, string $documentId): StreamedResponse
    {
        $employee = $this->queries->findEmployeeOrFail($employeeId);
        $document = $this->queries->findDocumentOrFail($employee, $documentId);

        return $this->documents->download($request->user(), $employee, $document);
    }
}
