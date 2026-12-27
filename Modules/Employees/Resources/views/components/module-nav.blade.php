@php
    $currentRoute = request()->route()?->getName() ?? '';
    $isOnboarding = str_starts_with($currentRoute, 'modules.employees.onboarding.') || $currentRoute === 'modules.employees.index';
    $isTransfers = str_starts_with($currentRoute, 'modules.employees.transfers.');
    $isHistory = $currentRoute === 'modules.employees.reports.history';
@endphp

<nav aria-label="Điều hướng phân hệ Nhân sự" class="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
    <a href="{{ route('modules.employees.onboarding.index') }}" @if ($isOnboarding) aria-current="page" @endif class="inline-flex min-h-[40px] cursor-pointer items-center rounded-lg px-3.5 py-2 text-sm font-semibold motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 {{ $isOnboarding ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-100' }}">
        Tiếp nhận nhân viên
    </a>
    <a href="{{ route('modules.employees.contracts.index') }}" class="rounded-lg px-4 py-2 text-sm font-semibold {{ request()->routeIs('modules.employees.contracts.*') ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-100' }}">Hợp đồng</a>
    <a href="{{ route('modules.employees.transfers.index') }}" @if ($isTransfers) aria-current="page" @endif class="inline-flex min-h-[40px] cursor-pointer items-center rounded-lg px-3.5 py-2 text-sm font-semibold motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 {{ $isTransfers ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-100' }}">
        Điều chuyển & biến động
    </a>
    <a href="{{ route('modules.employees.reports.history') }}" @if ($isHistory) aria-current="page" @endif class="inline-flex min-h-[40px] cursor-pointer items-center rounded-lg px-3.5 py-2 text-sm font-semibold motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 {{ $isHistory ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-100' }}">
        Lịch sử cơ cấu theo ngày
    </a>
    <a href="{{ route('modules.employees.leaves.index') }}" class="rounded-lg px-4 py-2 text-sm font-semibold {{ request()->routeIs('modules.employees.leaves.*') ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-100' }}">Nghỉ phép</a>
</nav>
