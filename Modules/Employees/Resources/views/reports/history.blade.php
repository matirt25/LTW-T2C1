@extends('layout')

@section('title', 'Báo cáo lịch sử cơ cấu theo ngày — Employees')

@section('content')
<div class="hr-shell space-y-6">
    @include('employees::components.module-nav')

    <header class="hr-hero">
        <div class="space-y-1.5">
            <span class="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-800">Lịch sử cơ cấu tổ chức</span>
            <h1 class="text-2xl font-extrabold tracking-tight text-slate-900">Tra cứu lịch sử cơ cấu tổ chức theo ngày</h1>
        </div>
    </header>

    <search>
        <form method="get" action="{{ route('modules.employees.reports.history') }}" aria-labelledby="history-filter-heading" class="hr-card p-4">
            <h2 id="history-filter-heading" class="sr-only">Chọn ngày tra cứu lịch sử cơ cấu</h2>
            <div class="grid gap-3 md:grid-cols-12 md:items-end">
                <div class="md:col-span-4">
                    <label for="as_of_date" class="mb-1 block text-xs font-semibold text-slate-700">Ngày tra cứu (as_of_date)</label>
                    <input id="as_of_date" type="date" name="as_of_date" value="{{ $as_of_date }}" required class="min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900">
                </div>
                <div class="md:col-span-5">
                    <label for="history-emp" class="mb-1 block text-xs font-semibold text-slate-700">Nhân viên (để trống để xem toàn bộ phạm vi quyền)</label>
                    <select id="history-emp" name="employee_id" class="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                        <option value="">Tất cả nhân viên trong phạm vi</option>
                        @foreach ($employees as $emp)
                            <option value="{{ $emp->id }}" @selected($selectedEmployeeId === $emp->id)>{{ $emp->employee_code }} — {{ $emp->full_name }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="md:col-span-3">
                    <button type="submit" class="hr-btn-primary w-full">Tra cứu tại ngày đã chọn</button>
                </div>
            </div>
        </form>
    </search>

    <div tabindex="0" role="region" aria-labelledby="history-table-caption" class="hr-table-region">
        <table class="min-w-full border-separate border-spacing-0 text-sm">
            <caption id="history-table-caption" class="sr-only">Cơ cấu nhân sự có hiệu lực tại ngày {{ $as_of_date }}</caption>
            <thead class="sticky top-0 z-10 bg-slate-50/95 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                <tr>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3.5">Mã NV</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3.5">Họ tên</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3.5">Đơn vị hiệu lực lúc đó</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3.5">Chức danh hiệu lực</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3.5">Quản lý trực tiếp</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3.5">Khoảng hiệu lực</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
                @forelse ($records as $row)
                    <tr class="transition-colors hover:bg-indigo-50/30">
                        <th scope="row" class="whitespace-nowrap px-4 py-3.5 text-left">
                            <span class="hr-mono rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-900">{{ $row['employee_code'] }}</span>
                        </th>
                        <td class="px-4 py-3.5 font-bold text-slate-900">{{ $row['full_name'] }}</td>
                        <td class="px-4 py-3.5 font-medium text-slate-800">{{ $row['department_name'] ?? '—' }}</td>
                        <td class="px-4 py-3.5 text-slate-800">{{ $row['job_title'] }}</td>
                        <td class="px-4 py-3.5 text-slate-700">{{ $row['manager_name'] ?? '—' }}</td>
                        <td class="hr-mono whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-indigo-700">
                            {{ $row['valid_from'] }} → {{ $row['valid_to'] ?? 'Hiện tại' }}
                        </td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="6" class="px-6 py-12 text-center text-sm text-slate-600">
                            Không có dữ liệu cơ cấu nào có hiệu lực tại ngày {{ $as_of_date }}.
                        </td>
                    </tr>
                @endforelse
            </tbody>
        </table>
    </div>

    @if ($selected_employee && $timeline && $timeline->isNotEmpty())
        <section aria-labelledby="full-timeline-heading" class="hr-card p-6">
            <h2 id="full-timeline-heading" class="mb-4 text-sm font-bold text-slate-900">
                Dòng lịch sử công tác đầy đủ của {{ $selected_employee->employee_code }} — {{ $selected_employee->full_name }}
            </h2>
            <ol class="space-y-4 text-sm">
                @foreach ($timeline as $slice)
                    <li class="relative border-l-2 border-indigo-300 pl-4">
                        <div class="hr-mono text-xs font-bold text-indigo-700">
                            {{ $slice->valid_from->toDateString() }} → {{ $slice->valid_to?->toDateString() ?? 'Hiện tại' }}
                        </div>
                        <div class="mt-0.5 font-bold text-slate-900">{{ $slice->department?->name }} · {{ $slice->job_title }}</div>
                        <div class="text-xs text-slate-500">Quản lý: {{ $slice->manager?->full_name ?? '—' }} · Nguồn: {{ $slice->source_type }}</div>
                    </li>
                @endforeach
            </ol>
        </section>
    @endif
</div>
@endsection
