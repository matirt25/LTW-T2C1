@extends('layout')

@section('title', 'Chỉnh sửa hồ sơ tiếp nhận — '.$employee->employee_code)

@section('content')
<div class="mx-auto max-w-4xl space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-blue-700">Phiên bản v{{ $employee->version }}</p>
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">Cập nhật hồ sơ {{ $employee->employee_code }}</h1>
        </div>
        <a href="{{ route('modules.employees.onboarding.show', $employee->id) }}" class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            <span>Quay lại chi tiết</span>
        </a>
    </div>

    @if ($errors->any())
        <div id="edit-error-summary" role="alert" tabindex="-1" aria-labelledby="edit-error-title" class="rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
            <h2 id="edit-error-title" class="font-semibold text-rose-950">Không thể cập nhật hồ sơ — vui lòng kiểm tra lại:</h2>
            <ul class="mt-2 list-disc space-y-1 pl-5">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form method="post" action="{{ route('modules.employees.onboarding.update', $employee->id) }}" aria-labelledby="edit-onboarding-form-title" class="space-y-8 rounded-xl border border-slate-200 bg-white p-6">
        @csrf
        @method('PUT')
        <span id="edit-onboarding-form-title" class="sr-only">Biểu mẫu cập nhật hồ sơ tiếp nhận</span>
        <input type="hidden" name="version" value="{{ $employee->version }}">

        <fieldset class="space-y-4">
            <legend class="text-base font-semibold text-slate-900">1. Thông tin công việc & phân bổ</legend>
            <div class="grid gap-4 md:grid-cols-2">
                <div>
                    <label for="edit-full_name" class="mb-1 block text-sm font-medium text-slate-800">Họ và tên <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <input id="edit-full_name" type="text" name="full_name" value="{{ old('full_name', $employee->full_name) }}" required autocomplete="name" @error('full_name') aria-invalid="true" aria-describedby="err-edit-full_name" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                    @error('full_name')<p id="err-edit-full_name" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="edit-work_email" class="mb-1 block text-sm font-medium text-slate-800">Email công việc <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <input id="edit-work_email" type="email" name="work_email" value="{{ old('work_email', $employee->work_email) }}" required autocomplete="email" autocorrect="off" autocapitalize="none" spellcheck="false" @error('work_email') aria-invalid="true" aria-describedby="err-edit-work_email" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                    @error('work_email')<p id="err-edit-work_email" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="edit-work_phone" class="mb-1 block text-sm font-medium text-slate-800">Điện thoại công việc</label>
                    <input id="edit-work_phone" type="tel" name="work_phone" value="{{ old('work_phone', $employee->work_phone) }}" autocomplete="tel" inputmode="tel" class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                </div>
                <div>
                    <label for="edit-job_title" class="mb-1 block text-sm font-medium text-slate-800">Chức danh hiển thị <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <input id="edit-job_title" type="text" name="job_title" value="{{ old('job_title', $employee->job_title) }}" required autocomplete="organization-title" class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                </div>
                <div>
                    <label for="edit-company_id" class="mb-1 block text-sm font-medium text-slate-800">Công ty <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <select id="edit-company_id" name="company_id" required class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        @foreach ($companies as $company)
                            <option value="{{ $company->id }}" @selected((int) old('company_id', $employee->company_id) === $company->id)>{{ $company->code }} — {{ $company->name }}</option>
                        @endforeach
                    </select>
                </div>
                <div>
                    <label for="edit-department_id" class="mb-1 block text-sm font-medium text-slate-800">Phòng ban <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <select id="edit-department_id" name="department_id" required class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        @foreach ($departments as $dept)
                            <option value="{{ $dept->id }}" @selected((int) old('department_id', $employee->department_id) === $dept->id)>{{ $dept->code }} — {{ $dept->name }}</option>
                        @endforeach
                    </select>
                </div>
                <div>
                    <label for="edit-position_id" class="mb-1 block text-sm font-medium text-slate-800">Vị trí đã duyệt <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <select id="edit-position_id" name="position_id" required class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        @foreach ($positions as $pos)
                            <option value="{{ $pos->id }}" @selected((int) old('position_id', $employee->position_id) === $pos->id)>{{ $pos->code }} — {{ $pos->title }}</option>
                        @endforeach
                    </select>
                </div>
                <div>
                    <label for="edit-manager_id" class="mb-1 block text-sm font-medium text-slate-800">Quản lý trực tiếp</label>
                    <select id="edit-manager_id" name="manager_id" class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        <option value="">Chưa gán</option>
                        @foreach ($managers as $mgr)
                            <option value="{{ $mgr->id }}" @selected(old('manager_id', $employee->manager_id) === $mgr->id)>{{ $mgr->employee_code }} — {{ $mgr->full_name }}</option>
                        @endforeach
                    </select>
                </div>
                <div>
                    <label for="edit-start_date" class="mb-1 block text-sm font-medium text-slate-800">Ngày bắt đầu <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <input id="edit-start_date" type="date" name="start_date" value="{{ old('start_date', $employee->start_date?->toDateString()) }}" required class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                </div>
                <div>
                    <label for="edit-effective_date" class="mb-1 block text-sm font-medium text-slate-800">Ngày hiệu lực</label>
                    <input id="edit-effective_date" type="date" name="effective_date" value="{{ old('effective_date', $employee->effective_date?->toDateString()) }}" class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                </div>
                <div class="md:col-span-2">
                    <label for="edit-reason" class="mb-1 block text-sm font-medium text-slate-800">Lý do cập nhật / điều chỉnh</label>
                    <input id="edit-reason" type="text" name="reason" value="{{ old('reason') }}" placeholder="Ghi rõ lý do để lưu vào nhật ký kiểm toán" class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                </div>
            </div>
        </fieldset>

        <fieldset class="space-y-3 border-t border-slate-200 pt-6">
            <legend class="text-base font-semibold text-slate-900">2. Checklist hồ sơ tiếp nhận</legend>
            <div class="space-y-2">
                @foreach ($employee->checklistItems as $item)
                    <div class="flex items-start gap-3 rounded-lg border border-slate-200 p-3">
                        <input type="hidden" name="checklist[{{ $item->code }}]" value="0">
                        <input id="edit-chk-{{ $item->code }}" type="checkbox" name="checklist[{{ $item->code }}]" value="1" @checked((bool) old('checklist.'.$item->code, $item->is_completed)) class="mt-0.5 h-5 w-5 cursor-pointer rounded border-slate-300 accent-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                        <label for="edit-chk-{{ $item->code }}" class="cursor-pointer text-sm text-slate-800">
                            <span class="font-mono text-xs font-semibold text-slate-600">{{ $item->code }}</span>
                            <span class="ml-1.5">{{ $item->label }}</span>
                        </label>
                    </div>
                @endforeach
            </div>
        </fieldset>

        <div class="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-5">
            <a href="{{ route('modules.employees.onboarding.show', $employee->id) }}" class="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                Hủy
            </a>
            <button type="submit" class="min-h-[44px] cursor-pointer rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-xs motion-safe:transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                Lưu thay đổi
            </button>
        </div>
    </form>
</div>
@if ($errors->any())
<script>
    document.getElementById('edit-error-summary')?.focus();
</script>
@endif
@endsection
