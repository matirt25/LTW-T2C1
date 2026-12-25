@extends('layout')

@section('title', 'Tiếp nhận nhân viên mới — Employees')

@section('content')
<div class="space-y-6">
    @include('employees::components.module-nav')

    <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
        <div class="space-y-1">
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">Tiếp nhận nhân viên mới</h1>
            <p class="text-sm text-slate-600">Quản lý hồ sơ tiếp nhận, kiểm tra checklist bắt buộc, trình duyệt và kích hoạt có truy vết.</p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
            <a href="/modules/employees/examples" class="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 motion-safe:transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                <svg class="h-4 w-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
                <span>Mẫu thực hành</span>
            </a>
            @can('create', \Modules\Employees\App\Models\Employee::class)
                <a href="{{ route('modules.employees.onboarding.create') }}" class="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs motion-safe:transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    <span>Tạo hồ sơ tiếp nhận</span>
                </a>
            @endcan
        </div>
    </div>

    @if (session('status'))
        <div role="status" aria-live="polite" class="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <svg class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{{ session('status') }}</span>
        </div>
    @endif

    <search>
        <form method="get" action="{{ route('modules.employees.onboarding.index') }}" aria-labelledby="onboarding-filter-heading" class="rounded-xl border border-slate-200 bg-white p-4">
            <h2 id="onboarding-filter-heading" class="sr-only">Tìm kiếm và lọc hồ sơ tiếp nhận</h2>
            <div class="grid gap-3 md:grid-cols-12 md:items-end">
                <div class="md:col-span-5">
                    <label for="filter-q" class="mb-1 block text-xs font-semibold text-slate-700">Từ khóa tìm kiếm</label>
                    <input
                        id="filter-q"
                        type="search"
                        name="q"
                        value="{{ $search }}"
                        autocorrect="off"
                        autocapitalize="none"
                        spellcheck="false"
                        enterkeyhint="search"
                        placeholder="Mã NV, họ tên, email công việc, chức danh..."
                        class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600"
                    >
                </div>
                <div class="md:col-span-3">
                    <label for="filter-status" class="mb-1 block text-xs font-semibold text-slate-700">Trạng thái nhân sự</label>
                    <select id="filter-status" name="status" class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        <option value="">Tất cả trạng thái</option>
                        @foreach ($statuses as $st)
                            <option value="{{ $st->value }}" @selected($selectedStatus === $st->value)>{{ $st->label() }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="md:col-span-2">
                    <label for="filter-stage" class="mb-1 block text-xs font-semibold text-slate-700">Giai đoạn duyệt</label>
                    <select id="filter-stage" name="stage" class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        <option value="">Tất cả</option>
                        @foreach ($stages as $stg)
                            <option value="{{ $stg->value }}" @selected($selectedStage === $stg->value)>{{ $stg->label() }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="flex gap-2 md:col-span-2">
                    <button type="submit" class="min-h-[44px] flex-1 cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white motion-safe:transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                        Lọc
                    </button>
                    <a href="{{ route('modules.employees.onboarding.index') }}" class="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 motion-safe:transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                        Xóa
                    </a>
                </div>
            </div>
        </form>
    </search>

    <div tabindex="0" role="region" aria-labelledby="onboarding-table-caption" class="overflow-x-auto rounded-xl border border-slate-200 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
        <table class="min-w-full border-separate border-spacing-0 text-sm">
            <caption id="onboarding-table-caption" class="sr-only">Danh sách hồ sơ tiếp nhận nhân viên mới thuộc phạm vi quyền xem</caption>
            <thead class="sticky top-0 z-10 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                <tr>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Mã NV</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Nhân viên</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Đơn vị / Chức danh</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Ngày bắt đầu</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Trạng thái</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Phiên bản</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3 text-right">Thao tác</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
                @forelse ($employees as $emp)
                    @php
                        $isActive = $emp->status === \Modules\Employees\App\Enums\EmployeeStatus::Active;
                        $isRejected = $emp->onboarding_stage === \Modules\Employees\App\Enums\OnboardingStage::Rejected;
                    @endphp
                    <tr class="motion-safe:transition-colors hover:bg-slate-50">
                        <th scope="row" class="whitespace-nowrap px-4 py-3.5 text-left font-mono text-xs font-semibold text-slate-900">
                            {{ $emp->employee_code }}
                        </th>
                        <td class="px-4 py-3.5">
                            <div class="font-semibold text-slate-900">{{ $emp->full_name }}</div>
                            <div class="text-xs text-slate-600">{{ $emp->work_email }}</div>
                        </td>
                        <td class="px-4 py-3.5">
                            <div class="text-slate-900">{{ $emp->department?->name }}</div>
                            <div class="text-xs text-slate-600">{{ $emp->job_title }}</div>
                        </td>
                        <td class="whitespace-nowrap px-4 py-3.5 text-slate-700">
                            {{ $emp->start_date?->format('d/m/Y') }}
                        </td>
                        <td class="whitespace-nowrap px-4 py-3.5">
                            <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold {{ $isActive ? 'bg-emerald-100 text-emerald-900' : ($isRejected ? 'bg-rose-100 text-rose-900' : 'bg-blue-100 text-blue-900') }}">
                                <span class="h-1.5 w-1.5 rounded-full {{ $isActive ? 'bg-emerald-600' : ($isRejected ? 'bg-rose-600' : 'bg-blue-600') }}" aria-hidden="true"></span>
                                {{ $emp->status->label() }}
                            </span>
                            <div class="mt-1 text-xs text-slate-600">{{ $emp->onboarding_stage->label() }}</div>
                        </td>
                        <td class="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-600">
                            v{{ $emp->version }}
                        </td>
                        <td class="whitespace-nowrap px-4 py-3.5 text-right">
                            <a href="{{ route('modules.employees.onboarding.show', $emp->id) }}" class="inline-flex min-h-[36px] cursor-pointer items-center rounded-md px-2.5 py-1 text-sm font-semibold text-blue-700 motion-safe:transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                                Xem chi tiết
                            </a>
                        </td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="7" class="px-4 py-10 text-center text-sm text-slate-600">
                            Chưa có hồ sơ nhân viên nào trong phạm vi quyền xem của bạn.
                        </td>
                    </tr>
                @endforelse
            </tbody>
        </table>
    </div>

    <div>{{ $employees->links() }}</div>
</div>
@endsection
