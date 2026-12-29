@extends('layout')

@section('title', 'Điều chuyển & biến động nhân sự — Employees')

@section('content')
@php
    $initialsOf = static function (?string $name): string {
        $parts = preg_split('/\s+/u', trim((string) $name)) ?: [];
        $first = mb_substr($parts[0] ?? 'N', 0, 1);
        $last = count($parts) > 1 ? mb_substr($parts[count($parts) - 1], 0, 1) : '';
        return mb_strtoupper($first.$last);
    };
@endphp

<div class="hr-shell space-y-6">
    @include('employees::components.module-nav')

    <header class="hr-hero">
        <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="space-y-1.5">
                <span class="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-800">Biến động nhân sự</span>
                <h1 class="text-2xl font-extrabold tracking-tight text-slate-900">Điều chuyển &amp; biến động nhân sự</h1>
            </div>
            <div class="flex flex-wrap items-center gap-2.5">
                <a href="{{ route('modules.employees.reports.history') }}" class="hr-btn-secondary">
                    <svg class="h-4 w-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Lịch sử cơ cấu</span>
                </a>
                @can('create', \Modules\Employees\App\Models\EmployeeMovement::class)
                    <a href="{{ route('modules.employees.transfers.create') }}" class="hr-btn-primary">
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        <span>Tạo đề nghị biến động</span>
                    </a>
                @endcan
            </div>
        </div>
    </header>

    @if (session('status'))
        <div role="status" aria-live="polite" class="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900 shadow-sm">
            <svg class="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{{ session('status') }}</span>
        </div>
    @endif

    <search>
        <form method="get" action="{{ route('modules.employees.transfers.index') }}" aria-labelledby="movement-filter-heading" class="hr-card p-4">
            <h2 id="movement-filter-heading" class="sr-only">Tìm kiếm và lọc đề nghị biến động</h2>
            <div class="grid gap-3 md:grid-cols-12 md:items-end">
                <div class="md:col-span-5">
                    <label for="mov-q" class="mb-1 block text-xs font-semibold text-slate-700">Từ khóa tìm kiếm</label>
                    <input id="mov-q" type="search" name="q" value="{{ $search }}" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" placeholder="Mã NV, họ tên, chức danh mới, căn cứ..." class="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                </div>
                <div class="md:col-span-3">
                    <label for="mov-type" class="mb-1 block text-xs font-semibold text-slate-700">Loại biến động</label>
                    <select id="mov-type" name="change_type" class="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                        <option value="">Tất cả loại</option>
                        @foreach ($changeTypes as $ct)
                            <option value="{{ $ct->value }}" @selected($selectedChangeType === $ct->value)>{{ $ct->label() }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="md:col-span-2">
                    <label for="mov-status" class="mb-1 block text-xs font-semibold text-slate-700">Trạng thái</label>
                    <select id="mov-status" name="status" class="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                        <option value="">Tất cả</option>
                        @foreach ($statuses as $st)
                            <option value="{{ $st->value }}" @selected($selectedStatus === $st->value)>{{ $st->label() }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="flex gap-2 md:col-span-2">
                    <button type="submit" class="hr-btn-primary flex-1">Lọc</button>
                    <a href="{{ route('modules.employees.transfers.index') }}" class="hr-btn-secondary px-3">Xóa</a>
                </div>
            </div>
        </form>
    </search>

    <div tabindex="0" role="region" aria-labelledby="movements-table-caption" class="hr-table-region">
        <table class="min-w-full border-separate border-spacing-0 text-sm">
            <caption id="movements-table-caption" class="sr-only">Danh sách đề nghị điều chuyển và biến động nhân sự</caption>
            <thead class="sticky top-0 z-10 bg-slate-50/95 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                <tr>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3.5">Nhân viên</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3.5">Loại biến động</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3.5">Đơn vị / Chức danh mới</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3.5">Ngày hiệu lực</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3.5">Trạng thái</th>
                    <th scope="col" class="border-b border-slate-200 px-4 py-3.5 text-right">Thao tác</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
                @forelse ($movements as $mov)
                    @php
                        $isApplied = $mov->status === \Modules\Employees\App\Enums\MovementStatus::Applied;
                        $isRejected = $mov->status === \Modules\Employees\App\Enums\MovementStatus::Rejected;
                    @endphp
                    <tr class="transition-colors hover:bg-indigo-50/30">
                        <th scope="row" class="px-4 py-3.5 text-left font-normal">
                            <div class="flex items-center gap-3">
                                <span class="hr-avatar" aria-hidden="true">{{ $initialsOf($mov->employee?->full_name) }}</span>
                                <div>
                                    <div class="font-bold text-slate-900">{{ $mov->employee?->full_name }}</div>
                                    <div class="hr-mono text-xs text-slate-500">{{ $mov->employee?->employee_code }}</div>
                                </div>
                            </div>
                        </th>
                        <td class="px-4 py-3.5 font-medium text-slate-800">
                            <div>{{ $mov->change_type->label() }}</div>
                            @if ($mov->is_retroactive)
                                <span class="mt-1 inline-flex rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-900">Hồi tố</span>
                            @endif
                        </td>
                        <td class="px-4 py-3.5">
                            <div class="font-semibold text-slate-900">{{ $mov->targetDepartment?->name }}</div>
                            <div class="text-xs text-slate-500">{{ $mov->target_job_title }}</div>
                        </td>
                        <td class="hr-mono whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-slate-800">
                            {{ $mov->effective_date?->format('d/m/Y') }}
                        </td>
                        <td class="whitespace-nowrap px-4 py-3.5">
                            <span class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold {{ $isApplied ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : ($isRejected ? 'border-rose-200 bg-rose-50 text-rose-800' : 'border-indigo-200 bg-indigo-50 text-indigo-800') }}">
                                <span class="h-1.5 w-1.5 rounded-full {{ $isApplied ? 'bg-emerald-600' : ($isRejected ? 'bg-rose-600' : 'bg-indigo-600') }}" aria-hidden="true"></span>
                                {{ $mov->status->label() }}
                            </span>
                            <div class="hr-mono mt-0.5 text-[11px] text-slate-500">v{{ $mov->version }}</div>
                        </td>
                        <td class="whitespace-nowrap px-4 py-3.5 text-right">
                            <a href="{{ route('modules.employees.transfers.show', $mov->id) }}" class="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50/60 px-3 py-1.5 text-xs font-bold text-indigo-700 transition-colors hover:bg-indigo-600 hover:text-white">
                                <span>Xem chi tiết</span>
                                <span aria-hidden="true">→</span>
                            </a>
                        </td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="6" class="px-6 py-12 text-center">
                            <p class="text-sm font-semibold text-slate-800">Chưa có đề nghị điều chuyển hoặc biến động nhân sự nào.</p>
                            <p class="mt-1 text-xs text-slate-500">Nhấn "Tạo đề nghị biến động" để ghi nhận bổ nhiệm hoặc luân chuyển phòng ban.</p>
                        </td>
                    </tr>
                @endforelse
            </tbody>
        </table>
    </div>

    <div>{{ $movements->links() }}</div>
</div>
@endsection
