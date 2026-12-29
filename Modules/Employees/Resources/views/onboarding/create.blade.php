@extends('layout')

@section('title', 'Tạo hồ sơ tiếp nhận — Employees')

@section('content')
<div class="hr-shell space-y-6">
    @include('employees::components.module-nav')

    <header class="hr-hero">
        <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="space-y-1">
                <span class="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-800">Tiếp nhận nhân sự</span>
                <h1 class="text-2xl font-extrabold tracking-tight text-slate-900">Tạo hồ sơ tiếp nhận nhân viên mới</h1>
            </div>
            <a href="{{ route('modules.employees.onboarding.index') }}" class="hr-btn-secondary">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                <span>Quay lại danh sách</span>
            </a>
        </div>
    </header>

    @if ($errors->any())
        <div id="form-error-summary" role="alert" tabindex="-1" aria-labelledby="error-summary-title" class="rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-900 shadow-sm">
            <h2 id="error-summary-title" class="font-bold text-rose-950">Có {{ $errors->count() }} mục cần kiểm tra lại trước khi lưu:</h2>
            <ul class="mt-2 list-disc space-y-1 pl-5">
                @foreach ($errors->keys() as $field)
                    @foreach ($errors->get($field) as $message)
                        <li>
                            <a href="#field-{{ str_replace('.', '-', $field) }}" class="font-medium underline hover:text-rose-700">{{ $message }}</a>
                        </li>
                    @endforeach
                @endforeach
            </ul>
        </div>
    @endif

    <form method="post" action="{{ route('modules.employees.onboarding.store') }}" aria-labelledby="create-onboarding-form-title" class="hr-card mx-auto max-w-4xl space-y-8 p-6 sm:p-8">
        @csrf
        <span id="create-onboarding-form-title" class="sr-only">Biểu mẫu tạo hồ sơ tiếp nhận nhân viên mới</span>
        <input type="hidden" name="request_id" value="{{ old('request_id', $requestId) }}">

        <fieldset class="space-y-4">
            <legend class="text-base font-bold text-slate-900">1. Thông tin định danh &amp; phân bổ tổ chức</legend>
            <div class="grid gap-4 md:grid-cols-2">
                <div>
                    <label for="field-employee_code" class="mb-1 block text-xs font-semibold text-slate-700">Mã nhân viên <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <input id="field-employee_code" type="text" name="employee_code" value="{{ old('employee_code') }}" required autocorrect="off" autocapitalize="characters" spellcheck="false" placeholder="VD: EMP-2026-001" aria-describedby="hint-employee_code @error('employee_code') err-employee_code @enderror" @error('employee_code') aria-invalid="true" @enderror class="hr-mono min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900">
                    <p id="hint-employee_code" class="mt-1 text-xs text-slate-500">Chỉ gồm chữ cái, số và ký tự . _ - (hệ thống kiểm tra trùng duy nhất).</p>
                    @error('employee_code')<p id="err-employee_code" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-full_name" class="mb-1 block text-xs font-semibold text-slate-700">Họ và tên <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <input id="field-full_name" type="text" name="full_name" value="{{ old('full_name') }}" required autocomplete="name" @error('full_name') aria-invalid="true" aria-describedby="err-full_name" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900">
                    @error('full_name')<p id="err-full_name" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-work_email" class="mb-1 block text-xs font-semibold text-slate-700">Email công việc <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <input id="field-work_email" type="email" name="work_email" value="{{ old('work_email') }}" required autocomplete="email" autocorrect="off" autocapitalize="none" spellcheck="false" @error('work_email') aria-invalid="true" aria-describedby="err-work_email" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900">
                    @error('work_email')<p id="err-work_email" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-work_phone" class="mb-1 block text-xs font-semibold text-slate-700">Điện thoại công việc</label>
                    <input id="field-work_phone" type="tel" name="work_phone" value="{{ old('work_phone') }}" autocomplete="tel" inputmode="tel" @error('work_phone') aria-invalid="true" aria-describedby="err-work_phone" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900">
                    @error('work_phone')<p id="err-work_phone" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-company_id" class="mb-1 block text-xs font-semibold text-slate-700">Công ty / Đơn vị <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <select id="field-company_id" name="company_id" required @error('company_id') aria-invalid="true" aria-describedby="err-company_id" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                        <option value="">Chọn công ty</option>
                        @foreach ($companies as $company)
                            <option value="{{ $company->id }}" @selected((int) old('company_id') === $company->id)>{{ $company->code }} — {{ $company->name }}</option>
                        @endforeach
                    </select>
                    @error('company_id')<p id="err-company_id" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-department_id" class="mb-1 block text-xs font-semibold text-slate-700">Phòng ban <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <select id="field-department_id" name="department_id" required @error('department_id') aria-invalid="true" aria-describedby="err-department_id" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                        <option value="">Chọn phòng ban</option>
                        @foreach ($departments as $dept)
                            <option value="{{ $dept->id }}" @selected((int) old('department_id') === $dept->id)>{{ $dept->code }} — {{ $dept->name }}</option>
                        @endforeach
                    </select>
                    @error('department_id')<p id="err-department_id" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-position_id" class="mb-1 block text-xs font-semibold text-slate-700">Vị trí đã duyệt <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <select id="field-position_id" name="position_id" required @error('position_id') aria-invalid="true" aria-describedby="err-position_id" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                        <option value="">Chọn vị trí</option>
                        @foreach ($positions as $pos)
                            <option value="{{ $pos->id }}" @selected((int) old('position_id') === $pos->id)>{{ $pos->code }} — {{ $pos->title }}</option>
                        @endforeach
                    </select>
                    @error('position_id')<p id="err-position_id" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-job_title" class="mb-1 block text-xs font-semibold text-slate-700">Chức danh hiển thị <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <input id="field-job_title" type="text" name="job_title" value="{{ old('job_title') }}" required autocomplete="organization-title" @error('job_title') aria-invalid="true" aria-describedby="err-job_title" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900">
                    @error('job_title')<p id="err-job_title" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-manager_id" class="mb-1 block text-xs font-semibold text-slate-700">Quản lý trực tiếp</label>
                    <select id="field-manager_id" name="manager_id" @error('manager_id') aria-invalid="true" aria-describedby="err-manager_id" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                        <option value="">Chưa gán</option>
                        @foreach ($managers as $mgr)
                            <option value="{{ $mgr->id }}" @selected(old('manager_id') === $mgr->id)>{{ $mgr->employee_code }} — {{ $mgr->full_name }}</option>
                        @endforeach
                    </select>
                    @error('manager_id')<p id="err-manager_id" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-user_id" class="mb-1 block text-xs font-semibold text-slate-700">Liên kết tài khoản ERP (tùy chọn)</label>
                    <select id="field-user_id" name="user_id" @error('user_id') aria-invalid="true" aria-describedby="err-user_id" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                        <option value="">Chưa liên kết</option>
                        @foreach ($users as $u)
                            <option value="{{ $u->id }}" @selected((int) old('user_id') === $u->id)>{{ $u->name }} ({{ $u->email }})</option>
                        @endforeach
                    </select>
                    @error('user_id')<p id="err-user_id" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-start_date" class="mb-1 block text-xs font-semibold text-slate-700">Ngày bắt đầu làm việc <span class="text-rose-600" aria-hidden="true">*</span></label>
                    <input id="field-start_date" type="date" name="start_date" value="{{ old('start_date') }}" required @error('start_date') aria-invalid="true" aria-describedby="err-start_date" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900">
                    @error('start_date')<p id="err-start_date" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="field-effective_date" class="mb-1 block text-xs font-semibold text-slate-700">Ngày hiệu lực hồ sơ</label>
                    <input id="field-effective_date" type="date" name="effective_date" value="{{ old('effective_date') }}" @error('effective_date') aria-invalid="true" aria-describedby="err-effective_date" @enderror class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900">
                    @error('effective_date')<p id="err-effective_date" class="mt-1 text-xs font-medium text-rose-700">{{ $message }}</p>@enderror
                </div>
            </div>
        </fieldset>

        <fieldset class="space-y-3 border-t border-slate-200 pt-6">
            <legend class="text-base font-bold text-slate-900">2. Danh mục hồ sơ bắt buộc (Checklist)</legend>
            <p class="text-xs text-slate-600">Nếu còn thiếu mục bắt buộc, hồ sơ được lưu ở trạng thái <span class="hr-mono">pending_onboarding</span> và chưa thể trình xác nhận.</p>
            <div class="grid gap-2.5 sm:grid-cols-2">
                @foreach ($checklistDefinitions as $item)
                    <label for="chk-{{ $item['code'] }}" class="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition-colors hover:border-indigo-300 hover:bg-indigo-50/30">
                        <input type="hidden" name="checklist[{{ $item['code'] }}]" value="0">
                        <input id="chk-{{ $item['code'] }}" type="checkbox" name="checklist[{{ $item['code'] }}]" value="1" @checked((bool) old('checklist.'.$item['code'], false)) class="mt-0.5 h-5 w-5 cursor-pointer rounded border-slate-300 accent-indigo-600">
                        <span class="text-sm text-slate-800">
                            <span class="hr-mono block text-xs font-bold text-indigo-700">{{ $item['code'] }}</span>
                            <span class="font-medium">{{ $item['label'] }}</span>
                        </span>
                    </label>
                @endforeach
            </div>
        </fieldset>

        @can('employees.pii.manage')
            <fieldset class="space-y-4 border-t border-slate-200 pt-6">
                <legend class="text-base font-bold text-slate-900">3. Thông tin nhạy cảm (PII — mã hóa &amp; tách quyền riêng)</legend>
                <p class="text-xs text-slate-600">Các trường định danh và địa chỉ được mã hóa ở cơ sở dữ liệu; quản lý trực tiếp không tự động có quyền xem.</p>
                <div class="grid gap-4 rounded-xl border border-indigo-100 bg-indigo-50/30 p-4 md:grid-cols-2">
                    <div>
                        <label for="field-pii-national_id_number" class="mb-1 block text-xs font-semibold text-slate-700">Số CCCD / Định danh</label>
                        <input id="field-pii-national_id_number" type="text" name="pii[national_id_number]" value="{{ old('pii.national_id_number') }}" inputmode="numeric" autocorrect="off" spellcheck="false" class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    </div>
                    <div>
                        <label for="field-pii-tax_code" class="mb-1 block text-xs font-semibold text-slate-700">Mã số thuế</label>
                        <input id="field-pii-tax_code" type="text" name="pii[tax_code]" value="{{ old('pii.tax_code') }}" inputmode="numeric" autocorrect="off" spellcheck="false" class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    </div>
                    <div>
                        <label for="field-pii-personal_email" class="mb-1 block text-xs font-semibold text-slate-700">Email cá nhân</label>
                        <input id="field-pii-personal_email" type="email" name="pii[personal_email]" value="{{ old('pii.personal_email') }}" autocomplete="email" autocorrect="off" autocapitalize="none" spellcheck="false" class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    </div>
                    <div>
                        <label for="field-pii-personal_phone" class="mb-1 block text-xs font-semibold text-slate-700">Điện thoại cá nhân</label>
                        <input id="field-pii-personal_phone" type="tel" name="pii[personal_phone]" value="{{ old('pii.personal_phone') }}" autocomplete="tel" inputmode="tel" class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    </div>
                    <div>
                        <label for="field-pii-date_of_birth" class="mb-1 block text-xs font-semibold text-slate-700">Ngày sinh</label>
                        <input id="field-pii-date_of_birth" type="date" name="pii[date_of_birth]" value="{{ old('pii.date_of_birth') }}" autocomplete="bday" class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    </div>
                    <div class="md:col-span-2">
                        <label for="field-pii-home_address" class="mb-1 block text-xs font-semibold text-slate-700">Địa chỉ cư trú</label>
                        <textarea id="field-pii-home_address" name="pii[home_address]" rows="2" autocomplete="street-address" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">{{ old('pii.home_address') }}</textarea>
                    </div>
                </div>
            </fieldset>
        @endcan

        <div class="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-5">
            <a href="{{ route('modules.employees.onboarding.index') }}" class="hr-btn-secondary">Hủy</a>
            <button type="submit" class="hr-btn-primary px-6">Lưu hồ sơ tiếp nhận</button>
        </div>
    </form>
</div>
@if ($errors->any())
<script>
    document.getElementById('form-error-summary')?.focus();
</script>
@endif
@endsection
