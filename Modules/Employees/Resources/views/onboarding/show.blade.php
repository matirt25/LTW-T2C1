@extends('layout')

@section('title', 'Hồ sơ tiếp nhận '.$employee->employee_code.' — Employees')

@section('content')
@php
    $isPending = $employee->status === \Modules\Employees\App\Enums\EmployeeStatus::PendingOnboarding;
    $isActive = $employee->status === \Modules\Employees\App\Enums\EmployeeStatus::Active;
    $stage = $employee->onboarding_stage;
    $step1Done = true;
    $step2Done = count($missingItems) === 0;
    $step3Done = in_array($stage, [\Modules\Employees\App\Enums\OnboardingStage::PendingApproval, \Modules\Employees\App\Enums\OnboardingStage::Approved], true);
    $step4Done = $isActive;
@endphp

<style>
    dialog:modal { overscroll-behavior: contain; }
    dialog::backdrop { overflow: hidden; overscroll-behavior: contain; background: rgb(15 23 42 / 0.45); }
</style>

<div class="space-y-6">
    <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
        <div class="space-y-1">
            <p class="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
                {{ $employee->employee_code }} · Version v{{ $employee->version }}
            </p>
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">{{ $employee->full_name }}</h1>
            <p class="text-sm text-slate-600">
                {{ $employee->job_title }} · {{ $employee->department?->name }} · {{ $employee->company?->name }}
            </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
            <a href="{{ route('modules.employees.onboarding.index') }}" class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                <span>Danh sách</span>
            </a>
            @if ($isPending)
                @can('update', $employee)
                    <a href="{{ route('modules.employees.onboarding.edit', $employee->id) }}" class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
                        </svg>
                        <span>Chỉnh sửa</span>
                    </a>
                @endcan
            @endif
        </div>
    </div>

    <nav aria-label="Tiến độ tiếp nhận nhân viên" class="rounded-xl border border-slate-200 bg-white p-4">
        <ol class="grid gap-3 sm:grid-cols-4">
            <li class="flex items-center gap-2.5 text-sm">
                <span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold {{ $step1Done ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700' }}">1</span>
                <span class="font-medium text-slate-900">Tạo hồ sơ</span>
            </li>
            <li class="flex items-center gap-2.5 text-sm" @if (! $step2Done) aria-current="step" @endif>
                <span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold {{ $step2Done ? 'bg-emerald-600 text-white' : 'bg-blue-600 text-white' }}">2</span>
                <span class="font-medium {{ $step2Done ? 'text-slate-900' : 'text-blue-800' }}">Đủ checklist</span>
            </li>
            <li class="flex items-center gap-2.5 text-sm" @if ($step2Done && ! $step3Done) aria-current="step" @endif>
                <span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold {{ $step3Done ? 'bg-emerald-600 text-white' : ($step2Done ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600') }}">3</span>
                <span class="font-medium {{ $step3Done ? 'text-slate-900' : 'text-slate-700' }}">Trình duyệt</span>
            </li>
            <li class="flex items-center gap-2.5 text-sm" @if ($step3Done && ! $step4Done) aria-current="step" @endif>
                <span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold {{ $step4Done ? 'bg-emerald-600 text-white' : ($step3Done ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600') }}">4</span>
                <span class="font-medium {{ $step4Done ? 'text-emerald-900' : 'text-slate-700' }}">Kích hoạt & bàn giao</span>
            </li>
        </ol>
    </nav>

    @if (session('status'))
        <div role="status" aria-live="polite" class="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <svg class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{{ session('status') }}</span>
        </div>
    @endif

    @if ($errors->any())
        <div id="detail-error-summary" role="alert" tabindex="-1" class="rounded-lg border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-900">
            <ul class="list-disc space-y-1 pl-5">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <div class="grid gap-6 lg:grid-cols-3">
        <div class="space-y-6 lg:col-span-2">
            <section aria-labelledby="work-info-heading" class="rounded-xl border border-slate-200 bg-white p-5">
                <h2 id="work-info-heading" class="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-600">Thông tin công việc</h2>
                <dl class="grid gap-4 text-sm sm:grid-cols-2">
                    <div>
                        <dt class="text-xs font-medium text-slate-500">Trạng thái</dt>
                        <dd class="mt-0.5 font-semibold text-slate-900">{{ $employee->status->label() }} <span class="font-mono text-xs text-slate-500">({{ $employee->status->value }})</span></dd>
                    </div>
                    <div>
                        <dt class="text-xs font-medium text-slate-500">Giai đoạn tiếp nhận</dt>
                        <dd class="mt-0.5 font-semibold text-slate-900">{{ $employee->onboarding_stage->label() }}</dd>
                    </div>
                    <div><dt class="text-xs font-medium text-slate-500">Email công việc</dt><dd class="mt-0.5 text-slate-900">{{ $employee->work_email }}</dd></div>
                    <div><dt class="text-xs font-medium text-slate-500">Điện thoại</dt><dd class="mt-0.5 text-slate-900">{{ $employee->work_phone ?? '—' }}</dd></div>
                    <div><dt class="text-xs font-medium text-slate-500">Ngày bắt đầu</dt><dd class="mt-0.5 text-slate-900">{{ $employee->start_date?->format('d/m/Y') }}</dd></div>
                    <div><dt class="text-xs font-medium text-slate-500">Ngày hiệu lực</dt><dd class="mt-0.5 text-slate-900">{{ $employee->effective_date?->format('d/m/Y') }}</dd></div>
                    <div><dt class="text-xs font-medium text-slate-500">Quản lý trực tiếp</dt><dd class="mt-0.5 text-slate-900">{{ $employee->manager ? $employee->manager->employee_code.' — '.$employee->manager->full_name : '—' }}</dd></div>
                    <div><dt class="text-xs font-medium text-slate-500">Vị trí đã duyệt</dt><dd class="mt-0.5 text-slate-900">{{ $employee->position?->code }} — {{ $employee->position?->title }}</dd></div>
                </dl>
                @if ($employee->rejection_reason)
                    <div class="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">
                        <strong>Lý do từ chối gần nhất:</strong> {{ $employee->rejection_reason }}
                    </div>
                @endif
            </section>

            <section aria-labelledby="checklist-heading" class="rounded-xl border border-slate-200 bg-white p-5">
                <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h2 id="checklist-heading" class="text-xs font-semibold uppercase tracking-wider text-slate-600">Checklist hồ sơ bắt buộc</h2>
                    @if (count($missingItems) > 0)
                        <span class="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                            Còn thiếu {{ count($missingItems) }} mục bắt buộc
                        </span>
                    @else
                        <span class="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-900">
                            Đã đủ hồ sơ bắt buộc
                        </span>
                    @endif
                </div>
                <ul class="divide-y divide-slate-100 text-sm">
                    @foreach ($employee->checklistItems as $item)
                        <li class="flex items-center justify-between gap-3 py-2.5">
                            <div>
                                <span class="font-mono text-xs font-semibold text-slate-500">{{ $item->code }}</span>
                                <span class="ml-2 text-slate-900">{{ $item->label }}</span>
                            </div>
                            <span class="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold {{ $item->is_completed ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-100 text-slate-700' }}">
                                {{ $item->is_completed ? 'Hoàn tất' : 'Chưa đủ' }}
                            </span>
                        </li>
                    @endforeach
                </ul>
            </section>

            @if ($canViewPii)
                <section aria-labelledby="pii-heading" class="rounded-xl border border-blue-200 bg-white p-5">
                    <h2 id="pii-heading" class="mb-4 text-xs font-semibold uppercase tracking-wider text-blue-800">Thông tin nhạy cảm (PII — tách quyền riêng)</h2>
                    @if ($employee->pii)
                        <dl class="grid gap-4 text-sm sm:grid-cols-2">
                            <div><dt class="text-xs font-medium text-slate-500">CCCD / Định danh</dt><dd class="mt-0.5 text-slate-900">{{ $employee->pii->national_id_number ?? '—' }}</dd></div>
                            <div><dt class="text-xs font-medium text-slate-500">Mã số thuế</dt><dd class="mt-0.5 text-slate-900">{{ $employee->pii->tax_code ?? '—' }}</dd></div>
                            <div><dt class="text-xs font-medium text-slate-500">Email cá nhân</dt><dd class="mt-0.5 text-slate-900">{{ $employee->pii->personal_email ?? '—' }}</dd></div>
                            <div><dt class="text-xs font-medium text-slate-500">Điện thoại cá nhân</dt><dd class="mt-0.5 text-slate-900">{{ $employee->pii->personal_phone ?? '—' }}</dd></div>
                            <div><dt class="text-xs font-medium text-slate-500">Ngày sinh</dt><dd class="mt-0.5 text-slate-900">{{ $employee->pii->date_of_birth?->format('d/m/Y') ?? '—' }}</dd></div>
                            <div><dt class="text-xs font-medium text-slate-500">Địa chỉ</dt><dd class="mt-0.5 text-slate-900">{{ $employee->pii->home_address ?? '—' }}</dd></div>
                        </dl>
                    @else
                        <p class="text-sm text-slate-600">Chưa ghi nhận thông tin PII cho hồ sơ này.</p>
                    @endif
                </section>
            @endif

            <section aria-labelledby="documents-heading" class="rounded-xl border border-slate-200 bg-white p-5">
                <h2 id="documents-heading" class="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-600">Tài liệu & Resume (Consent AI)</h2>
                @if ($employee->documents->isEmpty())
                    <p class="text-sm text-slate-600">Chưa có tài liệu nào được tải lên.</p>
                @else
                    <ul class="divide-y divide-slate-100 text-sm">
                        @foreach ($employee->documents as $doc)
                            <li class="flex flex-wrap items-center justify-between gap-3 py-3">
                                <div>
                                    <div class="font-semibold text-slate-900">{{ $doc->original_filename }}</div>
                                    <div class="mt-0.5 text-xs text-slate-600">
                                        {{ $doc->document_type->label() }} ·
                                        @if ($doc->isEligibleForAiPipeline())
                                            <span class="font-semibold text-emerald-800">Đã có consent AI</span>
                                        @else
                                            <span class="font-semibold text-amber-800">Chưa có consent AI (không đưa vào pipeline AI)</span>
                                        @endif
                                    </div>
                                </div>
                                <div class="flex flex-wrap items-center gap-2">
                                    @if ($doc->document_type === \Modules\Employees\App\Enums\DocumentType::Resume)
                                        @can('updateDocumentConsent', $employee)
                                            <form method="post" action="{{ route('modules.employees.onboarding.documents.consent', [$employee->id, $doc->id]) }}">
                                                @csrf
                                                @method('PATCH')
                                                <input type="hidden" name="ai_processing_consent" value="{{ $doc->ai_processing_consent ? '0' : '1' }}">
                                                <button type="submit" class="min-h-[36px] cursor-pointer rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                                                    {{ $doc->ai_processing_consent ? 'Thu hồi consent AI' : 'Cấp consent AI' }}
                                                </button>
                                            </form>
                                        @endcan
                                    @endif
                                    @can('downloadDocument', [$employee, $doc])
                                        <a href="{{ route('modules.employees.onboarding.documents.download', [$employee->id, $doc->id]) }}" class="inline-flex min-h-[36px] cursor-pointer items-center rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                                            Tải xuống
                                        </a>
                                    @endcan
                                </div>
                            </li>
                        @endforeach
                    </ul>
                @endif

                @can('uploadDocument', $employee)
                    <form method="post" action="{{ route('modules.employees.onboarding.documents.store', $employee->id) }}" enctype="multipart/form-data" aria-labelledby="upload-doc-heading" class="mt-4 space-y-3 border-t border-slate-200 pt-4">
                        <h3 id="upload-doc-heading" class="text-sm font-semibold text-slate-900">Tải thêm tài liệu vào vùng lưu trữ riêng</h3>
                        @csrf
                        <div class="grid gap-3 sm:grid-cols-2">
                            <div>
                                <label for="upload-document_type" class="mb-1 block text-xs font-semibold text-slate-700">Loại tài liệu</label>
                                <select id="upload-document_type" name="document_type" required class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                                    @foreach ($documentTypes as $dt)
                                        <option value="{{ $dt->value }}">{{ $dt->label() }}</option>
                                    @endforeach
                                </select>
                            </div>
                            <div>
                                <label for="upload-file" class="mb-1 block text-xs font-semibold text-slate-700">Chọn tệp (tối đa 5MB)</label>
                                <input id="upload-file" type="file" name="file" required class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                            </div>
                        </div>
                        <div class="flex items-start gap-2.5">
                            <input id="upload-consent" type="checkbox" name="ai_processing_consent" value="1" class="mt-0.5 h-4 w-4 cursor-pointer rounded border-slate-300 accent-blue-600">
                            <label for="upload-consent" class="cursor-pointer text-xs text-slate-700">
                                Nhân viên đã đồng ý rõ ràng (consent) cho phép dùng Resume này trong pipeline trích xuất kỹ năng AI (không tự lấy làm dữ kiện chính thức).
                            </label>
                        </div>
                        <button type="submit" class="min-h-[44px] cursor-pointer rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                            Tải tài liệu lên
                        </button>
                    </form>
                @endcan
            </section>

            <section aria-labelledby="handoffs-heading" class="rounded-xl border border-slate-200 bg-white p-5">
                <h2 id="handoffs-heading" class="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-600">Bàn giao liên phân hệ (Handoffs)</h2>
                @if ($employee->handoffs->isEmpty())
                    <p class="text-sm text-slate-600">Chưa phát sinh yêu cầu bàn giao (chỉ tạo sau khi kích hoạt hồ sơ).</p>
                @else
                    <ul class="divide-y divide-slate-100 text-sm">
                        @foreach ($employee->handoffs as $h)
                            <li class="py-2.5">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="font-semibold text-slate-900">{{ $h->target_module }} — {{ $h->handoff_type }}</span>
                                    <span class="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">{{ $h->status->value }}</span>
                                </div>
                                <p class="mt-1 text-xs text-slate-700">{{ $h->status_reason }}</p>
                                <p class="mt-0.5 font-mono text-[11px] text-slate-500">event={{ $h->event_id }} · v{{ $h->source_version }}</p>
                            </li>
                        @endforeach
                    </ul>
                @endif
            </section>
        </div>

        <aside class="space-y-6">
            @if ($isPending)
                <section aria-labelledby="workflow-actions-heading" class="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
                    <h2 id="workflow-actions-heading" class="text-xs font-semibold uppercase tracking-wider text-slate-600">Quy trình duyệt tiếp nhận</h2>

                    @if (in_array($stage, [\Modules\Employees\App\Enums\OnboardingStage::Draft, \Modules\Employees\App\Enums\OnboardingStage::Rejected], true))
                        @can('submit', $employee)
                            <form method="post" action="{{ route('modules.employees.onboarding.submit', $employee->id) }}" aria-labelledby="submit-approval-label" class="space-y-3">
                                @csrf
                                <input type="hidden" name="version" value="{{ $employee->version }}">
                                <div>
                                    <label id="submit-approval-label" for="submit-note" class="mb-1 block text-xs font-semibold text-slate-700">Ghi chú trình duyệt (tùy chọn)</label>
                                    <input id="submit-note" type="text" name="note" class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                                </div>
                                <button type="submit" class="min-h-[44px] w-full cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                                    Trình người có quyền xác nhận
                                </button>
                            </form>
                        @endcan
                    @endif

                    @if ($stage === \Modules\Employees\App\Enums\OnboardingStage::PendingApproval)
                        @can('approve', $employee)
                            <form method="post" action="{{ route('modules.employees.onboarding.approve', $employee->id) }}" aria-labelledby="approve-label" class="space-y-3">
                                @csrf
                                <input type="hidden" name="version" value="{{ $employee->version }}">
                                <div>
                                    <label id="approve-label" for="approve-reason" class="mb-1 block text-xs font-semibold text-slate-700">Ghi chú phê duyệt (hồ sơ chỉ kích hoạt từ ngày vào làm {{ $employee->start_date?->format('d/m/Y') }})</label>
                                    <input id="approve-reason" type="text" name="reason" class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                                </div>
                                <button type="submit" class="min-h-[44px] w-full cursor-pointer rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                                    Phê duyệt hồ sơ
                                </button>
                            </form>

                            <div class="border-t border-slate-200 pt-3">
                                <button type="button" data-open-dialog="reject-onboarding-dialog" class="min-h-[44px] w-full cursor-pointer rounded-lg border border-rose-300 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-800 hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                                    Từ chối & Trả lại điều chỉnh
                                </button>
                            </div>

                            <dialog id="reject-onboarding-dialog" aria-labelledby="reject-dialog-title" class="m-auto w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
                                <h1 id="reject-dialog-title" class="text-lg font-bold text-slate-900">Xác nhận từ chối hồ sơ tiếp nhận</h1>
                                <p class="mt-1 text-sm text-slate-600">Hồ sơ sẽ giữ trạng thái <code>pending_onboarding</code> và ghi nhận lý do vào nhật ký kiểm toán.</p>
                                <form method="post" action="{{ route('modules.employees.onboarding.reject', $employee->id) }}" class="mt-4 space-y-4">
                                    @csrf
                                    <input type="hidden" name="version" value="{{ $employee->version }}">
                                    <div>
                                        <label for="reject-reason-input" class="mb-1 block text-xs font-semibold text-slate-700">Lý do từ chối / yêu cầu bổ sung <span class="text-rose-600" aria-hidden="true">*</span></label>
                                        <textarea id="reject-reason-input" name="reason" rows="3" required minlength="5" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600"></textarea>
                                    </div>
                                    <div class="flex justify-end gap-2">
                                        <button type="button" autofocus data-close-dialog="reject-onboarding-dialog" class="min-h-[44px] cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                                            Hủy bỏ
                                        </button>
                                        <button type="submit" class="min-h-[44px] cursor-pointer rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                                            Xác nhận từ chối
                                        </button>
                                    </div>
                                </form>
                            </dialog>
                        @endcan
                    @endif
                </section>
            @endif

            <section aria-labelledby="audit-heading" class="rounded-xl border border-slate-200 bg-white p-5">
                <h2 id="audit-heading" class="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-600">Nhật ký truy vết (Audit Log)</h2>
                <ol class="space-y-3 text-xs">
                    @foreach ($employee->audits as $audit)
                        <li class="border-l-2 border-blue-200 pl-3">
                            <div class="font-semibold text-slate-900">{{ $audit->action }} <span class="font-mono text-slate-500">(v{{ $audit->employee_version }})</span></div>
                            <div class="text-slate-700">
                                {{ $audit->from_status ?? '—' }} → {{ $audit->to_status ?? '—' }}
                                ({{ $audit->from_stage ?? '—' }} → {{ $audit->to_stage ?? '—' }})
                            </div>
                            @if ($audit->reason)
                                <div class="mt-0.5 text-slate-800">Lý do: {{ $audit->reason }}</div>
                            @endif
                            <div class="mt-0.5 text-slate-500">
                                {{ $audit->actor?->name ?? 'User #'.$audit->actor_id }} · {{ $audit->created_at?->format('d/m/Y H:i:s') }}
                            </div>
                        </li>
                    @endforeach
                </ol>
            </section>
        </aside>
    </div>
</div>
<script>
    document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const dialog = document.getElementById(btn.getAttribute('data-open-dialog'));
            if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
        });
    });
    document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const dialog = document.getElementById(btn.getAttribute('data-close-dialog'));
            if (dialog && typeof dialog.close === 'function') dialog.close();
        });
    });
</script>
@endsection
