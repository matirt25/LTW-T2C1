@extends('layout')

@section('title', 'Tạo đề nghị điều chuyển — Employees')

@section('content')
<div class="mx-auto max-w-4xl space-y-6">
    @include('employees::components.module-nav')

    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-blue-700">Phân hệ Nhân sự</p>
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">Tạo đề nghị điều chuyển / biến động nhân sự</h1>
        </div>
        <a href="{{ route('modules.employees.transfers.index') }}" class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            <span>Quay lại danh sách</span>
        </a>
    </div>

    @if ($parentMovement)
        <div class="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            Đang lập đề nghị điều chỉnh liên kết với đề nghị gốc <code>{{ substr($parentMovement->id, 0, 8) }}</code> (trạng thái cũ: {{ $parentMovement->status->label() }}).
        </div>
    @endif

    @if ($errors->any())
        <div id="movement-error-summary" role="alert" tabindex="-1" aria-labelledby="movement-error-title" class="rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
            <h2 id="movement-error-title" class="font-semibold text-rose-950">Có {{ $errors->count() }} mục cần kiểm tra lại:</h2>
            <ul class="mt-2 list-disc space-y-1 pl-5">
                @foreach ($errors->keys() as $field)
                    @foreach ($errors->get($field) as $message)
                        <li><a href="#field-{{ $field }}" class="underline hover:text-rose-700">{{ $message }}</a></li>
                    @endforeach
                @endforeach
            </ul>
        </div>
    @endif

    <form method="post" action="{{ route('modules.employees.transfers.store') }}" aria-labelledby="create-movement-title" class="space-y-8 rounded-xl border border-slate-200 bg-white p-6">
        @csrf
        <span id="create-movement-title" class="sr-only">Biểu mẫu đề nghị điều chuyển nhân sự</span>
        <input type="hidden" name="idempotency_key" value="{{ old('idempotency_key', $idempotencyKey) }}">
        @if ($parentMovement)
            <input type="hidden" name="parent_movement_id" value="{{ $parentMovement->id }}">
        @endif

        <fieldset class="space-y-4">
            <legend class="text-base font-semibold text-slate-900">1. Nhân viên & loại biến động</legend>
            <div class="grid gap-4 md:grid-cols-2">
                <div>
                    <label for="field-employee_id" class="mb-1 block text-sm font-medium text-slate-800">Nhân viên đang hiệu lực <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <select id="field-employee_id" name="employee_id" required @error('employee_id') aria-invalid="true" aria-describedby="err-employee_id" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        <option value="">Chọn nhân viên</option>
                        @foreach ($employees as $emp)
                            <option value="{{ $emp->id }}" @selected(old('employee_id', $parentMovement?->employee_id) === $emp->id)>
                                {{ $emp->employee_code }} — {{ $emp->full_name }} ({{ $emp->department?->name }} / {{ $emp->job_title }})
                            </option>
                        @endforeach
                    </select>
                    @error('employee_id')<p id="err-employee_id" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-change_type" class="mb-1 block text-sm font-medium text-slate-800">Loại biến động <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <select id="field-change_type" name="change_type" required class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        @foreach ($changeTypes as $ct)
                            <option value="{{ $ct->value }}" @selected(old('change_type', $parentMovement?->change_type?->value) === $ct->value)>{{ $ct->label() }}</option>
                        @endforeach
                    </select>
                </div>
            </div>
        </fieldset>

        <fieldset class="space-y-4 border-t border-slate-200 pt-6">
            <legend class="text-base font-semibold text-slate-900">2. Thông tin công việc mới & ngày hiệu lực</legend>
            <div class="grid gap-4 md:grid-cols-2">
                <div>
                    <label for="field-target_company_id" class="mb-1 block text-sm font-medium text-slate-800">Công ty mới <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <select id="field-target_company_id" name="target_company_id" required class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        @foreach ($companies as $company)
                            <option value="{{ $company->id }}" @selected((int) old('target_company_id', $parentMovement?->target_company_id) === $company->id)>{{ $company->code }} — {{ $company->name }}</option>
                        @endforeach
                    </select>
                </div>
                <div>
                    <label for="field-target_department_id" class="mb-1 block text-sm font-medium text-slate-800">Phòng ban mới <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <select id="field-target_department_id" name="target_department_id" required @error('target_department_id') aria-invalid="true" aria-describedby="err-target_department_id" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        <option value="">Chọn phòng ban mới</option>
                        @foreach ($departments as $dept)
                            <option value="{{ $dept->id }}" @selected((int) old('target_department_id', $parentMovement?->target_department_id) === $dept->id)>{{ $dept->code }} — {{ $dept->name }}</option>
                        @endforeach
                    </select>
                    @error('target_department_id')<p id="err-target_department_id" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-target_position_id" class="mb-1 block text-sm font-medium text-slate-800">Vị trí mới đã duyệt <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <select id="field-target_position_id" name="target_position_id" required @error('target_position_id') aria-invalid="true" aria-describedby="err-target_position_id" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        <option value="">Chọn vị trí mới</option>
                        @foreach ($positions as $pos)
                            <option value="{{ $pos->id }}" @selected((int) old('target_position_id', $parentMovement?->target_position_id) === $pos->id)>{{ $pos->code }} — {{ $pos->title }}</option>
                        @endforeach
                    </select>
                    @error('target_position_id')<p id="err-target_position_id" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-target_job_title" class="mb-1 block text-sm font-medium text-slate-800">Chức danh mới <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <input id="field-target_job_title" type="text" name="target_job_title" value="{{ old('target_job_title', $parentMovement?->target_job_title) }}" required class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                </div>
                <div>
                    <label for="field-target_manager_id" class="mb-1 block text-sm font-medium text-slate-800">Quản lý trực tiếp mới</label>
                    <select id="field-target_manager_id" name="target_manager_id" @error('target_manager_id') aria-invalid="true" aria-describedby="err-target_manager_id" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        <option value="">Không gán / giữ trống</option>
                        @foreach ($managers as $mgr)
                            <option value="{{ $mgr->id }}" @selected(old('target_manager_id', $parentMovement?->target_manager_id) === $mgr->id)>{{ $mgr->employee_code }} — {{ $mgr->full_name }}</option>
                        @endforeach
                    </select>
                    @error('target_manager_id')<p id="err-target_manager_id" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-effective_date" class="mb-1 block text-sm font-medium text-slate-800">Ngày hiệu lực <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <input id="field-effective_date" type="date" name="effective_date" value="{{ old('effective_date', $parentMovement?->effective_date?->toDateString()) }}" required aria-describedby="hint-eff @error('effective_date') err-effective_date @enderror" @error('effective_date') aria-invalid="true" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                    <p id="hint-eff" class="mt-1 text-xs text-slate-500">Ngày trong tương lai sẽ chờ đến đúng ngày mới áp dụng; ngày quá khứ sẽ gắn cờ hồi tố cần duyệt/đối soát riêng.</p>
                    @error('effective_date')<p id="err-effective_date" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div class="md:col-span-2">
                    <label for="field-reference_basis" class="mb-1 block text-sm font-medium text-slate-800">Căn cứ / Số quyết định tham chiếu</label>
                    <input id="field-reference_basis" type="text" name="reference_basis" value="{{ old('reference_basis', $parentMovement?->reference_basis) }}" placeholder="VD: QĐ-2026/NS-018" class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                </div>
                <div class="md:col-span-2">
                    <label for="field-reason" class="mb-1 block text-sm font-medium text-slate-800">Lý do điều chuyển / thay đổi <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <textarea id="field-reason" name="reason" rows="3" required minlength="5" @error('reason') aria-invalid="true" aria-describedby="err-reason" @enderror class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">{{ old('reason', $parentMovement?->reason) }}</textarea>
                    @error('reason')<p id="err-reason" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
            </div>
        </fieldset>

        <div class="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-5">
            <a href="{{ route('modules.employees.transfers.index') }}" class="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Hủy</a>
            <button type="submit" class="min-h-[44px] cursor-pointer rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                Gửi đề nghị biến động
            </button>
        </div>
    </form>
</div>
@if ($errors->any())
<script>
    document.getElementById('movement-error-summary')?.focus();
</script>
@endif
@endsection
