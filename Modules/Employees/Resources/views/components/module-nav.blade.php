@include('employees::components.design-system')

@php
    $currentRoute = request()->route()?->getName() ?? '';
    $isDashboard = in_array($currentRoute, ['modules.employees.dashboard', 'modules.employees.index'], true);
    $isOnboarding = str_starts_with($currentRoute, 'modules.employees.onboarding.');
    $isTransfers = str_starts_with($currentRoute, 'modules.employees.transfers.');
    $isHistory = $currentRoute === 'modules.employees.reports.history';
    $isContracts = str_starts_with($currentRoute, 'modules.employees.contracts.');
    $isLeaves = str_starts_with($currentRoute, 'modules.employees.leaves.');
    $isOffboarding = $currentRoute === 'modules.employees.mock.offboarding';
    $isSkills = $currentRoute === 'modules.employees.mock.skills';
    $isTraining = $currentRoute === 'modules.employees.mock.training';
    $isStudio = $currentRoute === 'modules.employees.mock.studio';

    $isPeopleGroup = $isOnboarding || $isTransfers || $isHistory || $isOffboarding;
    $isTalentGroup = $isSkills || $isTraining;
@endphp

<div class="hr-shell hr-appbar mb-5">
    <nav aria-label="Điều hướng phân hệ Nhân sự" class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-1">
            <a href="{{ route('modules.employees.dashboard') }}" class="mr-1.5 inline-flex items-center gap-2 rounded-lg px-2 py-1 text-slate-900 hover:bg-slate-100">
                <span class="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 via-violet-600 to-orange-500 text-[11px] font-extrabold text-white shadow-sm">
                    HR
                </span>
                <span class="hidden text-sm font-extrabold tracking-tight sm:inline">Nhân sự</span>
            </a>

            <span class="hidden h-5 w-px bg-slate-200 sm:inline-block" aria-hidden="true"></span>

            <a href="{{ route('modules.employees.dashboard') }}" @if ($isDashboard) aria-current="page" @endif class="hr-nav-link">
                <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                </svg>
                <span>Tổng quan</span>
            </a>

            <details class="hr-nav-dropdown">
                <summary class="hr-nav-link" @if ($isPeopleGroup) data-active="true" @endif>
                    <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                    </svg>
                    <span>Hồ sơ &amp; Biến động</span>
                    <svg class="hr-chevron h-3.5 w-3.5 opacity-70" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
                    </svg>
                </summary>
                <div class="hr-nav-menu" role="menu">
                    <a href="{{ route('modules.employees.onboarding.index') }}" @if ($isOnboarding) aria-current="page" @endif class="hr-nav-menu-item">
                        <span class="h-2 w-2 rounded-full bg-indigo-500" aria-hidden="true"></span>
                        <span>Tiếp nhận nhân viên</span>
                    </a>
                    <a href="{{ route('modules.employees.transfers.index') }}" @if ($isTransfers) aria-current="page" @endif class="hr-nav-menu-item">
                        <span class="h-2 w-2 rounded-full bg-teal-500" aria-hidden="true"></span>
                        <span>Điều chuyển &amp; Bổ nhiệm</span>
                    </a>
                    <a href="{{ route('modules.employees.reports.history') }}" @if ($isHistory) aria-current="page" @endif class="hr-nav-menu-item">
                        <span class="h-2 w-2 rounded-full bg-sky-500" aria-hidden="true"></span>
                        <span>Lịch sử cơ cấu tổ chức</span>
                    </a>
                    <div class="my-1 border-t border-slate-100"></div>
                    <a href="{{ route('modules.employees.mock.offboarding') }}" @if ($isOffboarding) aria-current="page" @endif class="hr-nav-menu-item">
                        <span class="h-2 w-2 rounded-full bg-rose-500" aria-hidden="true"></span>
                        <span>Nghỉ việc &amp; Bàn giao</span>
                    </a>
                </div>
            </details>

            <a href="{{ route('modules.employees.contracts.index') }}" @if ($isContracts) aria-current="page" @endif class="hr-nav-link">
                <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                <span>Hợp đồng</span>
            </a>

            <a href="{{ route('modules.employees.leaves.index') }}" @if ($isLeaves) aria-current="page" @endif class="hr-nav-link">
                <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                </svg>
                <span>Nghỉ phép</span>
            </a>

            <details class="hr-nav-dropdown">
                <summary class="hr-nav-link" @if ($isTalentGroup) data-active="true" @endif>
                    <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
                    </svg>
                    <span>Đào tạo &amp; Kỹ năng</span>
                    <svg class="hr-chevron h-3.5 w-3.5 opacity-70" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
                    </svg>
                </summary>
                <div class="hr-nav-menu" role="menu">
                    <a href="{{ route('modules.employees.mock.skills') }}" @if ($isSkills) aria-current="page" @endif class="hr-nav-menu-item">
                        <span class="h-2 w-2 rounded-full bg-violet-500" aria-hidden="true"></span>
                        <span>Phân tích kỹ năng</span>
                    </a>
                    <a href="{{ route('modules.employees.mock.training') }}" @if ($isTraining) aria-current="page" @endif class="hr-nav-menu-item">
                        <span class="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true"></span>
                        <span>Lộ trình đào tạo</span>
                    </a>
                </div>
            </details>
        </div>

        <a
            href="{{ route('modules.employees.mock.studio') }}"
            @if ($isStudio) aria-current="page" @endif
            class="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors {{ $isStudio ? 'bg-slate-900 text-white shadow-sm' : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm hover:opacity-95' }}"
        >
            <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
            <span>Cổng Nhân sự</span>
        </a>
    </nav>
</div>

@once
<script>
document.addEventListener('click', function (e) {
    document.querySelectorAll('.hr-nav-dropdown[open]').forEach(function (dd) {
        if (!dd.contains(e.target)) dd.removeAttribute('open');
    });
});
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.hr-nav-dropdown[open]').forEach(function (dd) {
            dd.removeAttribute('open');
        });
    }
});
</script>
@endonce
