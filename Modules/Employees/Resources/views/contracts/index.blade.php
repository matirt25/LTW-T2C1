@extends('layout')
@section('title', 'Hợp đồng lao động · Nhân sự')
@section('content')
@include('employees::components.module-nav')
@php
    $labels = ['draft' => 'Bản nháp', 'pending_approval' => 'Chờ duyệt', 'pending_signature' => 'Chờ ký', 'signed' => 'Đã ký • Chờ hiệu lực', 'active' => 'Có hiệu lực', 'expired' => 'Hết hạn', 'rejected' => 'Từ chối', 'terminated' => 'Đã chấm dứt'];
    $tones = ['draft' => 'slate', 'pending_approval' => 'amber', 'pending_signature' => 'amber', 'signed' => 'indigo', 'active' => 'emerald', 'expired' => 'slate', 'rejected' => 'rose', 'terminated' => 'rose'];
    $verbs = ['create'=>'Tạo bản nháp','submit'=>'Trình duyệt','approve'=>'Phê duyệt','reject'=>'Từ chối',
        'sign'=>'Ghi nhận bản ký','renew'=>'Gia hạn','withdraw'=>'Rút hợp đồng',
        'reminder'=>'Sắp hết hạn','effective_date'=>'Cập nhật hiệu lực'];
    $period = fn ($row) => $row->valid_from->format('d/m/Y').' – '.($row->valid_to?->format('d/m/Y') ?? 'Không thời hạn');
    $initialsOf = static function (?string $name): string {
        $parts = preg_split('/\s+/u', trim((string) $name)) ?: [];
        $first = mb_substr($parts[0] ?? 'N', 0, 1);
        $last = count($parts) > 1 ? mb_substr($parts[count($parts) - 1], 0, 1) : '';
        return mb_strtoupper($first.$last);
    };
@endphp
@include('employees::layouts.contract-flow')
<section class="hr-flow space-y-5">
    <header class="hr-hero">
        <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="space-y-1">
                <span class="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-800">Quản lý hợp đồng</span>
                <h1>Hợp đồng lao động</h1>
            </div>
            <div class="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-right shadow-sm">
                <span class="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">Tổng hợp đồng trong phạm vi</span>
                <span class="hr-mono text-xl font-extrabold text-indigo-700">{{ $records->total() }}</span>
            </div>
        </div>
    </header>

    @if(session('success'))
        <p role="status" class="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">{{ session('success') }}</p>
    @endif
    @if($errors->any())
        <div class="note" role="alert">@foreach($errors->all() as $error)<div>{{ $error }}</div>@endforeach</div>
    @endif

    @if($alerts->isNotEmpty())
        <div class="hr-card p-3">
            @foreach($alerts as $alert)
                <a href="{{ route('modules.employees.contracts.show',$alert->record_id) }}" class="line">
                    <span>{{ $verbs[$alert->action] ?? $alert->action }} · {{ $labels[$alert->after_status] }}</span>
                    <small class="hr-mono">{{ \Carbon\CarbonImmutable::parse($alert->created_at)->format('d/m/Y H:i') }}</small>
                </a>
            @endforeach
        </div>
    @endif

    <div class="split">
        <div>
            @foreach($reminders as $notice)
                <p class="note">Sắp hết hạn · <a href="{{ route('modules.employees.contracts.show',$notice->id) }}">{{ $period($notice) }}</a></p>
            @endforeach

            <div class="panel">
                <div class="mb-3 flex items-center justify-between">
                    <h2 class="mb-0">Danh sách hợp đồng · {{ $records->total() }}</h2>
                </div>
                <form method="get" class="mb-4 grid gap-3 sm:grid-cols-12 sm:items-end">
                    <label class="m-0 sm:col-span-6">Nhân viên
                        <input name="q" value="{{ request('q') }}" placeholder="Tên hoặc mã nhân viên">
                    </label>
                    <label class="m-0 sm:col-span-4">Trạng thái
                        <select name="status">
                            <option value="">Tất cả</option>
                            @foreach($statuses as $value)
                                <option value="{{ $value }}" @selected(request('status')===$value)>{{ $labels[$value] }}</option>
                            @endforeach
                        </select>
                    </label>
                    <div class="sm:col-span-2">
                        <button type="submit" class="w-full">Lọc</button>
                    </div>
                </form>

                @forelse($records as $row)
                    <a class="line" href="{{ route('modules.employees.contracts.show',$row->id) }}">
                        <span class="flex items-center gap-3">
                            <span class="hr-avatar" aria-hidden="true">{{ $initialsOf($row->employee->full_name) }}</span>
                            <span>
                                <span class="font-bold text-slate-900">{{ $row->employee->full_name }}</span>
                                <span class="hr-mono ml-1 rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-700">{{ $row->type_code }}</span>
                                <small class="hr-mono">{{ $period($row) }}</small>
                            </span>
                        </span>
                        <span class="badge" data-tone="{{ $tones[$row->status->value] ?? 'indigo' }}">{{ $labels[$row->status->value] }}</span>
                    </a>
                @empty
                    <div class="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center">
                        <p class="font-semibold text-slate-700">Chưa có hồ sơ phù hợp.</p>
                    </div>
                @endforelse
                <div class="mt-4">{{ $records->withQueryString()->links() }}</div>
            </div>
        </div>

        @if($employees->isNotEmpty())
            <form class="panel" method="post" action="{{ route('modules.employees.contracts.store') }}">
                @csrf
                <h2>{{ $renew ? 'Gia hạn hợp đồng' : 'Lập hợp đồng mới' }}</h2>
                <input type="hidden" name="request_id" value="{{ Str::uuid() }}">
                @if($options->isEmpty())
                    <p class="note">Chưa có mẫu hợp đồng được duyệt. Liên hệ nhân sự.</p>
                @else
                    @if($renew)
                        <input type="hidden" name="previous_version_id" value="{{ $renew->id }}">
                        <p class="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-900">Bản gốc · {{ $period($renew) }}</p>
                    @endif
                    <label>Nhân viên
                        <select name="employee_id" required>
                            @foreach($employees as $staff)
                                @if(!$renew || $renew->employee_id === $staff->id)
                                    <option value="{{ $staff->id }}" @selected(old('employee_id')===$staff->id)>{{ $staff->full_name }} · {{ $staff->employee_code }}</option>
                                @endif
                            @endforeach
                        </select>
                    </label>
                    <label>Mẫu đã duyệt
                        <select name="template_ref" required>
                            @foreach($options as $tpl)
                                <option value="{{ $tpl->ref }}" @selected(old('template_ref')===$tpl->ref)>{{ $tpl->type_code }} · {{ $tpl->ref }}</option>
                            @endforeach
                        </select>
                    </label>
                    @include('employees::contracts.dates', ['dates' => ['valid_from' => $renew?->valid_to?->addDay()->format('d/m/Y')]])
                    <label>Điều khoản bổ sung
                        <textarea name="terms" rows="3" maxlength="8000" placeholder="Ghi chú phụ lục hoặc thỏa thuận công việc...">{{ old('terms') }}</textarea>
                    </label>
                    <button type="submit" class="mt-2 w-full">Lưu bản nháp</button>
                @endif
            </form>
        @endif
    </div>
</section>
@endsection
