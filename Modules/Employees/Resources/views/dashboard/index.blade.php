@extends('layout')

@section('title', 'Tổng quan phân hệ Nhân sự — Employees')

@section('content')
@php
    $totalEmp = (int) ($metrics['total_employees'] ?? 0);
    $activeEmp = (int) ($metrics['active_employees'] ?? 0);
    $activeRatio = $totalEmp > 0 ? min(100, (int) round(($activeEmp / $totalEmp) * 100)) : 0;
    $linkedEmployee = $metrics['linked_employee'] ?? null;
    $departments = $metrics['department_breakdown'] ?? [];
    $recentEmployees = $metrics['recent_employees'] ?? collect();
    $initialsOf = static function (?string $name): string {
        $parts = preg_split('/\s+/u', trim((string) $name)) ?: [];
        $first = mb_substr($parts[0] ?? 'N', 0, 1);
        $last = count($parts) > 1 ? mb_substr($parts[count($parts) - 1], 0, 1) : '';
        return mb_strtoupper($first.$last);
    };
@endphp

<div class="hr-shell space-y-6">
    @include('employees::components.module-nav')

    {{-- Executive Dark Hero Banner --}}
    <header class="hr-hero-dark">
        <div class="flex flex-wrap items-center justify-between gap-5">
            <div class="space-y-2">
                <div class="flex flex-wrap items-center gap-2">
                    <span class="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-200">
                        <span class="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true"></span>
                        Trung tâm điều phối Nhân sự
                    </span>
                </div>
                <h1 class="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Tổng quan phân hệ Nhân sự
                </h1>
            </div>

            <div class="flex flex-wrap items-center gap-2.5">
                @can('create', \Modules\Employees\App\Models\Employee::class)
                    <a href="{{ route('modules.employees.onboarding.create') }}" class="hr-btn-accent">
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        <span>Tiếp nhận mới</span>
                    </a>
                @endcan
                @can('create', \Modules\Employees\App\Models\EmployeeMovement::class)
                    <a href="{{ route('modules.employees.transfers.create') }}" class="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/20">
                        <svg class="h-4 w-4 text-teal-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                        </svg>
                        <span>Đề nghị điều chuyển</span>
                    </a>
                @endcan
                <a href="{{ route('modules.employees.mock.studio') }}" class="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-500/20 px-4 py-2 text-sm font-semibold text-amber-100 transition-colors hover:bg-amber-500/30">
                    <span>Mở Cổng Nhân sự</span>
                </a>
            </div>
        </div>
    </header>

    {{-- Multi-Accent Bento KPI Row --}}
    <section aria-labelledby="kpi-heading">
        <h2 id="kpi-heading" class="sr-only">Chỉ số nhân sự trong phạm vi quyền</h2>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a href="{{ route('modules.employees.onboarding.index') }}" class="hr-card-interactive hr-kpi-indigo group flex flex-col justify-between p-5">
                <div>
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-bold uppercase tracking-wider text-indigo-900/75">Nhân sự trong phạm vi</span>
                        <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm">
                            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                            </svg>
                        </span>
                    </div>
                    <div class="mt-3 flex items-baseline gap-2">
                        <span class="hr-mono text-3xl font-extrabold text-slate-900">{{ $totalEmp }}</span>
                        <span class="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">{{ $activeRatio }}% chính thức</span>
                    </div>
                </div>
                <div class="mt-4 space-y-2">
                    <div class="h-1.5 w-full overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                        <div class="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500" style="width: {{ $activeRatio }}%"></div>
                    </div>
                    <p class="flex items-center justify-between text-xs text-slate-600">
                        <span>Đang làm việc: <strong class="text-emerald-700">{{ $activeEmp }}</strong></span>
                        <span>Tiếp nhận: <strong class="text-indigo-700">{{ $metrics['pending_onboarding'] }}</strong></span>
                    </p>
                </div>
            </a>

            <a href="{{ route('modules.employees.transfers.index', ['status' => 'proposed']) }}" class="hr-card-interactive hr-kpi-teal group flex flex-col justify-between p-5">
                <div>
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-bold uppercase tracking-wider text-teal-900/75">Điều chuyển &amp; Bổ nhiệm</span>
                        <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-sm">
                            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                            </svg>
                        </span>
                    </div>
                    <div class="mt-3 flex items-baseline gap-2">
                        <span class="hr-mono text-3xl font-extrabold text-slate-900">{{ $metrics['pending_transfers'] }}</span>
                        <span class="text-xs font-medium text-slate-500">đề nghị mới</span>
                    </div>
                </div>
                <p class="mt-4 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                    Đã phê duyệt chờ ngày hiệu lực: <strong class="hr-mono text-teal-800">{{ $metrics['approved_future_transfers'] }}</strong>
                </p>
            </a>

            <a href="{{ route('modules.employees.contracts.index') }}" class="hr-card-interactive hr-kpi-amber group flex flex-col justify-between p-5">
                <div>
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-bold uppercase tracking-wider text-amber-900/75">Hợp đồng cần xử lý</span>
                        <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm">
                            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                            </svg>
                        </span>
                    </div>
                    <div class="mt-3 flex items-baseline gap-2">
                        <span class="hr-mono text-3xl font-extrabold text-slate-900">{{ $metrics['pending_contracts'] }}</span>
                        <span class="text-xs font-medium text-slate-500">trình ký / xác nhận</span>
                    </div>
                </div>
                <p class="mt-4 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                    Sắp hết hạn (≤ 30 ngày): <strong class="hr-mono text-orange-700">{{ $metrics['expiring_contracts'] }}</strong>
                </p>
            </a>

            <a href="{{ route('modules.employees.leaves.index') }}" class="hr-card-interactive hr-kpi-emerald group flex flex-col justify-between p-5">
                <div>
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-bold uppercase tracking-wider text-emerald-900/75">Nghỉ phép &amp; Khả dụng</span>
                        <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
                            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                            </svg>
                        </span>
                    </div>
                    <div class="mt-3 flex items-baseline gap-2">
                        <span class="hr-mono text-3xl font-extrabold text-slate-900">{{ $metrics['pending_leaves'] }}</span>
                        <span class="text-xs font-medium text-slate-500">đơn cần xử lý</span>
                    </div>
                </div>
                <p class="mt-4 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                    Kỳ nghỉ sắp tới đã xác nhận: <strong class="hr-mono text-emerald-700">{{ $metrics['approved_upcoming_leaves'] }}</strong>
                </p>
            </a>
        </div>
    </section>

    {{-- Bento Middle Insights Row: Workforce Distribution + Recent Scoped Roster --}}
    <div class="grid gap-5 lg:grid-cols-12">
        <section aria-labelledby="dept-chart-heading" class="hr-card flex flex-col justify-between p-6 lg:col-span-5">
            <div>
                <div class="flex items-center justify-between gap-2">
                    <h2 id="dept-chart-heading" class="text-base font-bold text-slate-900">Cơ cấu nhân sự theo phòng ban</h2>
                    <a href="{{ route('modules.employees.reports.history') }}" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">Tra cứu theo ngày →</a>
                </div>

                @if ($departments === [])
                    <div class="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center">
                        <p class="text-sm font-semibold text-slate-700">Chưa có hồ sơ nhân sự trong phạm vi</p>
                        <p class="mt-1 text-xs text-slate-500">Khởi tạo hồ sơ tiếp nhận đầu tiên để xem biểu đồ cơ cấu tổ chức.</p>
                    </div>
                @else
                    <ul class="mt-5 space-y-4">
                        @foreach ($departments as $dept)
                            <li>
                                <div class="flex items-center justify-between text-xs">
                                    <span class="font-semibold text-slate-800">
                                        <span class="hr-mono rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-700">{{ $dept['code'] }}</span>
                                        <span class="ml-1">{{ $dept['name'] }}</span>
                                    </span>
                                    <span class="hr-mono font-semibold text-slate-700">{{ $dept['count'] }} NV ({{ $dept['percent'] }}%)</span>
                                </div>
                                <div class="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100" role="img" aria-label="{{ $dept['name'] }}: {{ $dept['count'] }} nhân sự ({{ $dept['percent'] }}%)">
                                    <div class="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" style="width: {{ max(6, $dept['percent']) }}%"></div>
                                </div>
                            </li>
                        @endforeach
                    </ul>
                @endif
            </div>

            <div class="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                <span>Tổng mục chờ xử lý liên luồng</span>
                <span class="hr-mono rounded-full bg-indigo-50 px-2.5 py-0.5 font-bold text-indigo-700">{{ $metrics['total_pending_actions'] }} tác vụ</span>
            </div>
        </section>

        <section aria-labelledby="recent-roster-heading" class="hr-card p-6 lg:col-span-7">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 id="recent-roster-heading" class="text-base font-bold text-slate-900">Hồ sơ nhân sự cập nhật gần nhất</h2>
                <a href="{{ route('modules.employees.onboarding.index') }}" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">Xem toàn bộ →</a>
            </div>

            @if ($recentEmployees->isEmpty())
                <div class="mt-5 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-8 text-center">
                    <span class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
                        </svg>
                    </span>
                    <p class="mt-3 text-sm font-semibold text-slate-800">Danh bạ nhân sự đang trống</p>
                    <p class="mt-1 max-w-sm text-xs text-slate-500">Tạo hồ sơ tiếp nhận mới để kích hoạt đầy đủ luồng Điều chuyển, Hợp đồng và Nghỉ phép.</p>
                </div>
            @else
                <ul class="mt-4 divide-y divide-slate-100">
                    @foreach ($recentEmployees as $emp)
                        @php
                            $isEmpActive = $emp->status === \Modules\Employees\App\Enums\EmployeeStatus::Active;
                            $isEmpRejected = $emp->onboarding_stage === \Modules\Employees\App\Enums\OnboardingStage::Rejected;
                        @endphp
                        <li>
                            <a href="{{ route('modules.employees.onboarding.show', $emp->id) }}" class="group -mx-2 flex flex-wrap items-center justify-between gap-3 rounded-xl px-2.5 py-3 transition-colors hover:bg-slate-50">
                                <div class="flex items-center gap-3">
                                    <span class="hr-avatar" aria-hidden="true">{{ $initialsOf($emp->full_name) }}</span>
                                    <div>
                                        <p class="text-sm font-bold text-slate-900 group-hover:text-indigo-700">
                                            {{ $emp->full_name }}
                                            <span class="hr-mono ml-1.5 text-xs font-medium text-slate-500">{{ $emp->employee_code }}</span>
                                        </p>
                                        <p class="text-xs text-slate-500">
                                            {{ $emp->job_title }} · {{ $emp->department?->name ?? 'Chưa phân phòng' }}
                                        </p>
                                    </div>
                                </div>
                                <div class="flex items-center gap-2.5">
                                    <span class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold {{ $isEmpActive ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : ($isEmpRejected ? 'border-rose-200 bg-rose-50 text-rose-800' : 'border-indigo-200 bg-indigo-50 text-indigo-800') }}">
                                        <span class="h-1.5 w-1.5 rounded-full {{ $isEmpActive ? 'bg-emerald-600' : ($isEmpRejected ? 'bg-rose-600' : 'bg-indigo-600') }}" aria-hidden="true"></span>
                                        {{ $emp->status->label() }}
                                    </span>
                                    <svg class="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                    </svg>
                                </div>
                            </a>
                        </li>
                    @endforeach
                </ul>
            @endif
        </section>
    </div>

    {{-- Nghiệp vụ Nhân sự --}}
    <section aria-labelledby="uc-map-heading" class="space-y-4">
        <div class="flex flex-wrap items-end justify-between gap-3">
            <h2 id="uc-map-heading" class="text-lg font-extrabold tracking-tight text-slate-900">Các nghiệp vụ Nhân sự</h2>
            <div class="flex flex-wrap items-center gap-3 text-xs">
                <span class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-semibold text-emerald-800">
                    <span class="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true"></span> Đang vận hành
                </span>
                <span class="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-semibold text-amber-900">
                    <span class="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true"></span> Dữ liệu xem trước
                </span>
            </div>
        </div>

        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            @php
                $useCases = [
                    [
                        'tag' => 'Tiếp nhận', 'title' => 'Tiếp nhận nhân viên mới',
                        'desc' => 'Khởi tạo hồ sơ, kiểm tra danh mục thủ tục bắt buộc, bảo vệ thông tin cá nhân nhạy cảm và bàn giao cấp quyền.',
                        'route' => route('modules.employees.onboarding.index'), 'live' => true, 'cta' => 'Mở danh sách tiếp nhận',
                    ],
                    [
                        'tag' => 'Điều chuyển', 'title' => 'Điều chuyển & Bổ nhiệm',
                        'desc' => 'Đề nghị thay đổi đơn vị, chức danh, quản lý trực tiếp theo ngày hiệu lực và bảo toàn lịch sử công tác theo ngày.',
                        'route' => route('modules.employees.transfers.index'), 'live' => true, 'cta' => 'Mở điều chuyển & lịch sử',
                    ],
                    [
                        'tag' => 'Hợp đồng', 'title' => 'Hợp đồng lao động & Gia hạn',
                        'desc' => 'Soạn thảo từ mẫu chuẩn, kiểm tra trùng thời hạn, lưu trữ bản ký PDF riêng tư, gia hạn phiên bản mới và nhắc sắp hết hạn.',
                        'route' => route('modules.employees.contracts.index'), 'live' => true, 'cta' => 'Mở quản lý hợp đồng',
                    ],
                    [
                        'tag' => 'Nghỉ phép', 'title' => 'Nghỉ phép & Khả dụng nguồn lực',
                        'desc' => 'Theo dõi quỹ phép theo ngày, cảnh báo giao ca đã công bố, đối soát hoàn phép và đồng bộ lịch khả dụng nhân sự.',
                        'route' => route('modules.employees.leaves.index'), 'live' => true, 'cta' => 'Mở quản lý nghỉ phép',
                    ],
                    [
                        'tag' => 'Nghỉ việc', 'title' => 'Nghỉ việc, bàn giao & Thu hồi quyền',
                        'desc' => 'Theo dõi tiến độ bàn giao công việc, thu hồi tài sản, thu hồi quyền truy cập đúng mốc và lưu trữ hồ sơ bất biến.',
                        'route' => route('modules.employees.mock.offboarding'), 'live' => false, 'cta' => 'Mở quy trình nghỉ việc',
                    ],
                    [
                        'tag' => 'Kỹ năng', 'title' => 'Phân tích & chuẩn hóa kỹ năng',
                        'desc' => 'Đối chiếu hồ sơ CV đã đồng ý với danh mục kỹ năng chuẩn, kiểm duyệt trực tiếp trước khi cập nhật hồ sơ chính thức.',
                        'route' => route('modules.employees.mock.skills'), 'live' => false, 'cta' => 'Mở phân tích kỹ năng',
                    ],
                    [
                        'tag' => 'Đào tạo', 'title' => 'Gợi ý lộ trình đào tạo',
                        'desc' => 'Chọn mục tiêu phát triển nghề nghiệp, xem các khóa học phù hợp điều kiện tiên quyết và lập kế hoạch học tập tự nguyện.',
                        'route' => route('modules.employees.mock.training'), 'live' => false, 'cta' => 'Mở lộ trình đào tạo',
                    ],
                ];
            @endphp

            @foreach ($useCases as $item)
                <a href="{{ $item['route'] }}" class="hr-card-interactive group flex flex-col justify-between p-5">
                    <div>
                        <div class="flex items-center justify-between gap-2">
                            <span class="rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700">{{ $item['tag'] }}</span>
                            @if ($item['live'])
                                <span class="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                                    <span class="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true"></span> Đang vận hành
                                </span>
                            @else
                                <span class="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                                    <span class="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true"></span> Xem trước
                                </span>
                            @endif
                        </div>
                        <h3 class="mt-3 text-base font-bold text-slate-900 group-hover:text-indigo-700">{{ $item['title'] }}</h3>
                        <p class="mt-1.5 text-sm leading-relaxed text-slate-600">{{ $item['desc'] }}</p>
                    </div>
                    <div class="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold text-indigo-600 group-hover:text-indigo-800">
                        <span>{{ $item['cta'] }}</span>
                        <svg class="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                    </div>
                </a>
            @endforeach
        </div>
    </section>
</div>
@endsection
