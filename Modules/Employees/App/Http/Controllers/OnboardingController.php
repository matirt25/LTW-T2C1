<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Illuminate\View\View;
use Modules\Employees\App\DTOs\CreateOnboardingData;
use Modules\Employees\App\DTOs\UpdateOnboardingData;
use Modules\Employees\App\Enums\DocumentType;
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Enums\OnboardingStage;
use Modules\Employees\App\Exceptions\OnboardingConflictException;
use Modules\Employees\App\Http\Requests\ApproveOnboardingRequest;
use Modules\Employees\App\Http\Requests\RejectOnboardingRequest;
use Modules\Employees\App\Http\Requests\StoreOnboardingRequest;
use Modules\Employees\App\Http\Requests\SubmitOnboardingRequest;
use Modules\Employees\App\Http\Requests\UpdateDocumentConsentRequest;
use Modules\Employees\App\Http\Requests\UpdateOnboardingRequest;
use Modules\Employees\App\Http\Requests\UploadEmployeeDocumentRequest;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Services\Onboarding\EmployeeDocumentService;
use Modules\Employees\App\Services\Onboarding\OnboardingQueryService;
use Modules\Employees\App\Services\Onboarding\OnboardingService;
use Symfony\Component\HttpFoundation\StreamedResponse;

final class OnboardingController extends Controller
{
    public function __construct(
        private readonly OnboardingService $service,
        private readonly OnboardingQueryService $queries,
        private readonly EmployeeDocumentService $documents,
    ) {}

    public function index(Request $request): View
    {
        $search = trim((string) $request->query('q', ''));
        $status = trim((string) $request->query('status', ''));
        $stage = trim((string) $request->query('stage', ''));

        return view('employees::onboarding.index', [
            'employees' => $this->queries->paginateVisible($request->user(), $search, $status, $stage),
            'search' => $search,
            'selectedStatus' => $status,
            'selectedStage' => $stage,
            'statuses' => EmployeeStatus::cases(),
            'stages' => OnboardingStage::cases(),
        ]);
    }

    public function create(Request $request): View
    {
        Gate::forUser($request->user())->authorize('create', Employee::class);

        return view('employees::onboarding.create', [
            ...$this->queries->formOptions(),
            'checklistDefinitions' => (array) config('employees_options.required_checklist_items', []),
            'requestId' => (string) Str::uuid(),
        ]);
    }

    public function store(StoreOnboardingRequest $request): RedirectResponse
    {
        try {
            $employee = $this->service->create(
                $request->user(),
                CreateOnboardingData::fromArray($request->payload()),
            );
        } catch (OnboardingConflictException $e) {
            return back()->withInput()->withErrors(['onboarding' => $e->getMessage()]);
        }

        return redirect()
            ->route('modules.employees.onboarding.show', $employee->id)
            ->with('status', 'Đã ghi nhận hồ sơ tiếp nhận nhân viên '.$employee->employee_code.'.');
    }

    public function show(Request $request, string $employeeId): View
    {
        $user = $request->user();
        $employee = $this->queries->loadDetailForUser($user, $this->queries->findEmployeeOrFail($employeeId));

        return view('employees::onboarding.show', [
            'employee' => $employee,
            'canViewPii' => Gate::forUser($user)->allows('viewPii', $employee),
            'canManagePii' => Gate::forUser($user)->allows('managePii', $employee),
            'missingItems' => $employee->missingRequiredChecklistItems(),
            'documentTypes' => DocumentType::cases(),
        ]);
    }

    public function edit(Request $request, string $employeeId): View
    {
        $user = $request->user();
        $employee = $this->queries->loadForEdit($user, $this->queries->findEmployeeOrFail($employeeId));

        return view('employees::onboarding.edit', [
            'employee' => $employee,
            ...$this->queries->formOptions($employee->id),
            'canManagePii' => Gate::forUser($user)->allows('managePii', $employee),
        ]);
    }

    public function update(UpdateOnboardingRequest $request, string $employeeId): RedirectResponse
    {
        $employee = $this->queries->findEmployeeOrFail($employeeId);

        try {
            $this->service->update($request->user(), $employee, UpdateOnboardingData::fromArray($request->validated()));
        } catch (OnboardingConflictException $e) {
            return back()->withInput()->withErrors(['version' => $e->getMessage()]);
        }

        return redirect()
            ->route('modules.employees.onboarding.show', $employee->id)
            ->with('status', 'Đã cập nhật hồ sơ tiếp nhận.');
    }

    public function submit(SubmitOnboardingRequest $request, string $employeeId): RedirectResponse
    {
        $employee = $this->queries->findEmployeeOrFail($employeeId);
        $validated = $request->validated();

        try {
            $this->service->submitForApproval($request->user(), $employee, (int) $validated['version'], $validated['note'] ?? null);
        } catch (OnboardingConflictException $e) {
            return back()->withErrors(['version' => $e->getMessage()]);
        }

        return redirect()
            ->route('modules.employees.onboarding.show', $employee->id)
            ->with('status', 'Đã trình hồ sơ tiếp nhận chờ người có quyền xác nhận.');
    }

    public function approve(ApproveOnboardingRequest $request, string $employeeId): RedirectResponse
    {
        $employee = $this->queries->findEmployeeOrFail($employeeId);
        $validated = $request->validated();

        try {
            $updated = $this->service->approve($request->user(), $employee, (int) $validated['version'], $validated['reason'] ?? null);
        } catch (OnboardingConflictException $e) {
            return back()->withErrors(['version' => $e->getMessage()]);
        }

        $message = $updated->status === EmployeeStatus::Active
            ? 'Đã phê duyệt và kích hoạt hồ sơ nhân viên và tạo yêu cầu bàn giao cấp quyền (trạng thái pending).'
            : 'Đã phê duyệt hồ sơ. Hồ sơ vẫn ở trạng thái chờ tiếp nhận và chỉ kích hoạt vào ngày vào làm '
                .($updated->start_date?->format('d/m/Y') ?? '').'.';

        return redirect()
            ->route('modules.employees.onboarding.show', $employee->id)
            ->with('status', $message);
    }

    public function reject(RejectOnboardingRequest $request, string $employeeId): RedirectResponse
    {
        $employee = $this->queries->findEmployeeOrFail($employeeId);
        $validated = $request->validated();

        try {
            $this->service->reject($request->user(), $employee, (int) $validated['version'], (string) $validated['reason']);
        } catch (OnboardingConflictException $e) {
            return back()->withErrors(['version' => $e->getMessage()]);
        }

        return redirect()
            ->route('modules.employees.onboarding.show', $employee->id)
            ->with('status', 'Đã trả lại hồ sơ tiếp nhận kèm lý do điều chỉnh.');
    }

    public function uploadDocument(UploadEmployeeDocumentRequest $request, string $employeeId): RedirectResponse
    {
        $employee = $this->queries->findEmployeeOrFail($employeeId);
        $validated = $request->validated();

        $this->documents->upload(
            actor: $request->user(),
            employee: $employee,
            file: $request->file('file'),
            documentType: DocumentType::from((string) $validated['document_type']),
            aiProcessingConsent: (bool) ($validated['ai_processing_consent'] ?? false),
            consentNote: $validated['consent_note'] ?? null,
            isSensitivePii: (bool) ($validated['is_sensitive_pii'] ?? true),
        );

        return redirect()
            ->route('modules.employees.onboarding.show', $employee->id)
            ->with('status', 'Đã tải tệp hồ sơ vào vùng lưu trữ riêng.');
    }

    public function updateDocumentConsent(UpdateDocumentConsentRequest $request, string $employeeId, string $documentId): RedirectResponse
    {
        $employee = $this->queries->findEmployeeOrFail($employeeId);
        $document = $this->queries->findDocumentOrFail($employee, $documentId);
        $validated = $request->validated();

        $this->documents->updateConsent(
            actor: $request->user(),
            employee: $employee,
            document: $document,
            aiProcessingConsent: (bool) $validated['ai_processing_consent'],
            consentNote: $validated['consent_note'] ?? null,
        );

        return redirect()
            ->route('modules.employees.onboarding.show', $employee->id)
            ->with('status', 'Đã cập nhật trạng thái đồng ý xử lý AI cho tài liệu.');
    }

    public function downloadDocument(Request $request, string $employeeId, string $documentId): StreamedResponse
    {
        $employee = $this->queries->findEmployeeOrFail($employeeId);
        $document = $this->queries->findDocumentOrFail($employee, $documentId);

        return $this->documents->download($request->user(), $employee, $document);
    }
}
