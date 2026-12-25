@extends('layout')

@section('title', 'Báo cáo lịch sử cơ cấu theo ngày — Employees')

@section('content')
<div class="space-y-6">
    @include('employees::components.module-nav')

    <div class="border-b border-slate-200 pb-5">
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Tra cứu lịch sử cơ cấu tổ chức theo ngày</h1>
        <p class="mt-1 text-sm text-slate-600">Xem chính xác đơn vị, chức danh và quản lý trực tiếp có hiệu lực của nhân viên tại bất kỳ ngày quá khứ hoặc hiện tại nào.</p>
    </div>

    <search>
        <form method="get" action="{{ route('modules.employees.reports.history') }}" aria-labelledby="history-filter-heading" class="rounded-xl border border-slate-200 bg-white p-4">
            <h2 id="history-filter-heading" class="sr-only">Chọn ngày tra cứu lịch sử cơ cấu</h2>
            <div class="grid gap-3 md:grid-cols-12 md:items-end">
                <div class="md:col-span-4">
                    <label for="as_of_date" class="mb-1 block text-xs font-semibold text-slate-700">Ngày tra cứu (as_of_date)</label>
                    <input id="as_of_date" type="date" name="as_of_date" value="{{ $as_of_date }}" required class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                </div>
                <div class="md:col-span-5">
                    <label for="history-emp" class="mb-1 block text-xs font-semibold text-slate-700">Nhân viên (để trống để xem toàn bộ phạm vi quyền)</label>
                    <select id="history-emp" name="employee_id" class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        <option value="">Tất cả nhân viên trong phạm vi</option>
                        @foreach ($employees as $emp)
                            <option value="{{ $emp->id }}" @selected($selectedEmployeeId === $emp->id)>{{ $emp->employee_code }} — {{ $emp->full_name }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="md:col-span-3">
                    <button type="submit" class="min-h-[44px] w-full cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                        Tra cứu tại ngày đã chọn
                    </button>
                </div>
            </div>
        </form>
    </search>

    <div tabindex="0" role="region" aria-labelledby="history-table-caption" class="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table class="min-w-full border-separate border-spacing-0 text-sm">
            <caption id="history-table-caption" class="sr-only">Cơ cấu nhân sự có hiệu lực tại ngày {{ $as_of_date }}</caption>
            <thead class="sticky top-0 z-10 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                <tr>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Mã NV</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Họ tên</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Đơn vị hiệu lực lúc đó</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Chức danh hiệu lực</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Quản lý trực tiếp</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Khoảng hiệu lực</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
                @forelse ($records as $row)
                    <tr class="hover:bg-slate-50">
                        <th scope="row" class="whitespace-nowrap px-4 py-3.5 text-left font-mono text-xs font-semibold text-slate-900">{{ $row['employee_code'] }}</th>
                        <td class="px-4 py-3.5 font-medium text-slate-900">{{ $row['full_name'] }}</td>
                        <td class="px-4 py-3.5 text-slate-800">{{ $row['department_name'] ?? '—' }}</td>
                        <td class="px-4 py-3.5 text-slate-800">{{ $row['job_title'] }}</td>
                        <td class="px-4 py-3.5 text-slate-700">{{ $row['manager_name'] ?? '—' }}</td>
                        <td class="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-600">
                            {{ $row['valid_from'] }} → {{ $row['valid_to'] ?? 'Hiện tại' }}
                        </td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="6" class="px-4 py-10 text-center text-sm text-slate-600">
                            Không có dữ liệu cơ cấu nào có hiệu lực tại ngày {{ $as_of_date }}.
                        </td>
                    </tr>
                @endforelse
            </tbody>
        </table>
    </div>

    @if ($selected_employee && $timeline && $timeline->isNotEmpty())
        <section aria-labelledby="full-timeline-heading" class="rounded-xl border border-slate-200 bg-white p-5">
            <h2 id="full-timeline-heading" class="mb-4 text-sm font-semibold text-slate-900">
                Toàn bộ dòng lịch sử công việc của {{ $selected_employee->employee_code }} — {{ $selected_employee->full_name }}
            </h2>
            <ol class="space-y-3 text-sm">
                @foreach ($timeline as $slice)
                    <li class="border-l-2 border-blue-300 pl-4">
                        <div class="font-mono text-xs font-semibold text-blue-700">
                            {{ $slice->valid_from->toDateString() }} → {{ $slice->valid_to?->toDateString() ?? 'Hiện tại' }}
                        </div>
                        <div class="font-semibold text-slate-900">{{ $slice->department?->name }} · {{ $slice->job_title }}</div>
                        <div class="text-xs text-slate-600">Quản lý: {{ $slice->manager?->full_name ?? '—' }} · Nguồn: {{ $slice->source_type }}</div>
                    </li>
                @endforeach
            </ol>
        </section>
    @endif
</div>
@endsection
