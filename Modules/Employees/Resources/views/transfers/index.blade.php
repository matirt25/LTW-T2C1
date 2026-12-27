@extends('layout')

@section('title', 'Điều chuyển & biến động nhân sự — Employees')

@section('content')
<div class="space-y-6">
    @include('employees::components.module-nav')

    <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
        <div class="space-y-1">
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">Điều chuyển & biến động nhân sự</h1>
            <p class="text-sm text-slate-600">Quản lý đề nghị thay đổi đơn vị, chức danh, quản lý trực tiếp theo ngày hiệu lực và giữ nguyên lịch sử quá khứ.</p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
            @can('create', \Modules\Employees\App\Models\EmployeeMovement::class)
                <a href="{{ route('modules.employees.transfers.create') }}" class="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs motion-safe:transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    <span>Tạo đề nghị biến động</span>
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
        <form method="get" action="{{ route('modules.employees.transfers.index') }}" aria-labelledby="movement-filter-heading" class="rounded-xl border border-slate-200 bg-white p-4">
            <h2 id="movement-filter-heading" class="sr-only">Tìm kiếm và lọc đề nghị biến động</h2>
            <div class="grid gap-3 md:grid-cols-12 md:items-end">
                <div class="md:col-span-5">
                    <label for="mov-q" class="mb-1 block text-xs font-semibold text-slate-700">Từ khóa tìm kiếm</label>
                    <input id="mov-q" type="search" name="q" value="{{ $search }}" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" placeholder="Mã NV, họ tên, chức danh mới, căn cứ..." class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                </div>
                <div class="md:col-span-3">
                    <label for="mov-type" class="mb-1 block text-xs font-semibold text-slate-700">Loại biến động</label>
                    <select id="mov-type" name="change_type" class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        <option value="">Tất cả loại</option>
                        @foreach ($changeTypes as $ct)
                            <option value="{{ $ct->value }}" @selected($selectedChangeType === $ct->value)>{{ $ct->label() }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="md:col-span-2">
                    <label for="mov-status" class="mb-1 block text-xs font-semibold text-slate-700">Trạng thái</label>
                    <select id="mov-status" name="status" class="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">
                        <option value="">Tất cả</option>
                        @foreach ($statuses as $st)
                            <option value="{{ $st->value }}" @selected($selectedStatus === $st->value)>{{ $st->label() }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="flex gap-2 md:col-span-2">
                    <button type="submit" class="min-h-[44px] flex-1 cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">Lọc</button>
                    <a href="{{ route('modules.employees.transfers.index') }}" class="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Xóa</a>
                </div>
            </div>
        </form>
    </search>

    <div tabindex="0" role="region" aria-labelledby="movements-table-caption" class="overflow-x-auto rounded-xl border border-slate-200 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
        <table class="min-w-full border-separate border-spacing-0 text-sm">
            <caption id="movements-table-caption" class="sr-only">Danh sách đề nghị điều chuyển và biến động nhân sự</caption>
            <thead class="sticky top-0 z-10 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                <tr>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Nhân viên</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Loại biến động</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Đơn vị / Chức danh mới</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Ngày hiệu lực</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3">Trạng thái</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3 text-right">Thao tác</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
                @forelse ($movements as $mov)
                    @php
                        $isApplied = $mov->status === \Modules\Employees\App\Enums\MovementStatus::Applied;
                        $isRejected = $mov->status === \Modules\Employees\App\Enums\MovementStatus::Rejected;
                    @endphp
                    <tr class="motion-safe:transition-colors hover:bg-slate-50">
                        <th scope="row" class="px-4 py-3.5 text-left font-normal">
                            <div class="font-mono text-xs font-semibold text-slate-600">{{ $mov->employee?->employee_code }}</div>
                            <div class="font-semibold text-slate-900">{{ $mov->employee?->full_name }}</div>
                        </th>
                        <td class="px-4 py-3.5 text-slate-800">
                            <div>{{ $mov->change_type->label() }}</div>
                            @if ($mov->is_retroactive)
                                <span class="mt-1 inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">Hồi tố</span>
                            @endif
                        </td>
                        <td class="px-4 py-3.5">
                            <div class="text-slate-900">{{ $mov->targetDepartment?->name }}</div>
                            <div class="text-xs text-slate-600">{{ $mov->target_job_title }}</div>
                        </td>
                        <td class="whitespace-nowrap px-4 py-3.5 text-slate-800">
                            {{ $mov->effective_date?->format('d/m/Y') }}
                        </td>
                        <td class="whitespace-nowrap px-4 py-3.5">
                            <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold {{ $isApplied ? 'bg-emerald-100 text-emerald-900' : ($isRejected ? 'bg-rose-100 text-rose-900' : 'bg-blue-100 text-blue-900') }}">
                                <span class="h-1.5 w-1.5 rounded-full {{ $isApplied ? 'bg-emerald-600' : ($isRejected ? 'bg-rose-600' : 'bg-blue-600') }}" aria-hidden="true"></span>
                                {{ $mov->status->label() }}
                            </span>
                            <div class="mt-0.5 font-mono text-[11px] text-slate-500">v{{ $mov->version }}</div>
                        </td>
                        <td class="whitespace-nowrap px-4 py-3.5 text-right">
                            <a href="{{ route('modules.employees.transfers.show', $mov->id) }}" class="inline-flex min-h-[36px] cursor-pointer items-center rounded-md px-2.5 py-1 text-sm font-semibold text-blue-700 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                                Xem chi tiết
                            </a>
                        </td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="6" class="px-4 py-10 text-center text-sm text-slate-600">
                            Chưa có đề nghị điều chuyển hoặc biến động nhân sự nào.
                        </td>
                    </tr>
                @endforelse
            </tbody>
        </table>
    </div>

    <div>{{ $movements->links() }}</div>
</div>
@endsection
