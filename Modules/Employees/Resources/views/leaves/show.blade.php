@extends('layout')
@section('title', 'Nghỉ phép · Nhân sự')
@section('content')
@include('employees::components.module-nav')
@php
    $labels = ['draft' => 'Bản nháp', 'pending_approval' => 'Chờ duyệt', 'approved' => 'Đã duyệt', 'rejected' => 'Từ chối', 'cancellation_requested' => 'Chờ đối soát hủy', 'cancelled' => 'Đã hủy'];
    $tones = ['draft' => 'slate', 'pending_approval' => 'amber', 'approved' => 'emerald', 'rejected' => 'rose', 'cancellation_requested' => 'amber', 'cancelled' => 'slate'];
    $verbs = ['create'=>'Tạo bản nháp','submit'=>'Gửi duyệt','approve'=>'Phê duyệt','reject'=>'Từ chối',
        'withdraw'=>'Rút đơn','cancel'=>'Đề nghị hủy',
        'refund'=>'Duyệt hủy và hoàn phép','retain'=>'Giữ đơn đã duyệt','reassign'=>'Chỉ định người duyệt'];
@endphp
@include('employees::layouts.leave-flow')
<section class="hr-flow space-y-5">
    @if(session('success'))
        <p role="status" class="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">{{ session('success') }}</p>
    @endif
    @if($errors->any())
        <div class="note" role="alert">@foreach($errors->all() as $error)<div>{{ $error }}</div>@endforeach</div>
    @endif

    <header class="hr-hero">
        <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                    <span class="hr-mono rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-800">{{ $item->employee->employee_code }} · Lần cập nhật {{ $item->version }}</span>
                    <span class="badge" data-tone="{{ $tones[$item->status->value] ?? 'indigo' }}">{{ $labels[$item->status->value] }}</span>
                </div>
                <h1>{{ $item->employee->full_name }} · {{ $item->type_code }}</h1>
                <small>Đang đăng nhập với hồ sơ <strong>{{ $mine->full_name }}</strong> · <span class="hr-mono">{{ $mine->employee_code }}</span></small>
            </div>
            <a href="{{ route('modules.employees.leaves.index') }}" class="hr-btn-secondary">← Nghỉ phép</a>
        </div>
    </header>

    <div class="split">
        <div>
            <div class="panel">
                <div class="line">
                    <strong class="hr-mono">@include('employees::leaves.period', ['period' => $item])</strong>
                    <span class="badge" data-tone="{{ $tones[$item->status->value] ?? 'indigo' }}">{{ $labels[$item->status->value] }}</span>
                </div>
                <p class="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-800">{{ $item->request_reason }}</p>
                @if($item->shift_conflict)
                    <div class="note">Giao ca đã công bố. Cần đối soát với Planning, ca gốc vẫn được giữ.</div>
                @endif
                @if(!empty($reconciliation))
                    <div class="note">Chờ HR đối soát người duyệt: {{ $reconciliation }}</div>
                @endif
                @if($preview)
                    <p class="mt-3 text-sm">Dự kiến theo bản nháp · <strong>{{ $preview['charge'] }} ngày phép</strong></p>
                    @if($preview['issues'])
                        <div class="note">
                            <strong>Cần kiểm tra trước khi gửi</strong>
                            @foreach($preview['issues'] as $issue)<p>{{ $issue }}</p>@endforeach
                        </div>
                    @endif
                @elseif($item->charged_minutes !== null)
                    <p class="mt-3 text-sm">Số ngày tính phép · <strong>{{ \Modules\Employees\App\Services\Leave\LeaveDays::label($item->charged_minutes) }}</strong></p>
                @endif

                @foreach($entries as $entry)
                    <div class="line">
                        <span class="font-semibold {{ $entry->reason_code === 'refund' ? 'text-emerald-700' : 'text-slate-900' }}">{{ $entry->reason_code === 'refund' ? 'Hoàn' : 'Trừ' }} {{ \Modules\Employees\App\Services\Leave\LeaveDays::label(abs($entry->delta)) }}</span>
                        <small class="hr-mono">{{ \Carbon\CarbonImmutable::parse($entry->created_at)->format('d/m/Y') }}</small>
                    </div>
                @endforeach
            </div>

            <div class="panel">
                <h2>Lịch sử xử lý</h2>
                @foreach($history as $event)
                    <div class="line">
                        <div>
                            <span class="font-semibold text-slate-900">{{ $verbs[$event->action] ?? $event->action }} · {{ $labels[$event->after_status] }}</span>
                            <small>{{ $event->reason }}</small>
                        </div>
                        <small class="hr-mono">{{ \Carbon\CarbonImmutable::parse($event->created_at)->format('d/m/Y') }} · {{ $event->actor_id ? '#'.$event->actor_id : 'Hệ thống' }}</small>
                    </div>
                @endforeach
            </div>
        </div>

        <div>
            <div class="panel">
                <h2>Thao tác quy trình</h2>
                @forelse($actions as $action)
                    <form method="post" action="{{ route('modules.employees.leaves.decide',[$item->id,$action]) }}" class="mb-4 border-t border-slate-100 pt-3">
                        @csrf
                        <input type="hidden" name="request_id" value="{{ Str::uuid() }}">
                        <input type="hidden" name="version" value="{{ $item->version }}">
                        @if($action==='refund')
                            <label class="flex items-center gap-2"><input type="checkbox" name="reviewed" value="1" required class="h-4 w-4 accent-indigo-600"> <span>Đã đối soát lịch làm và giao dịch trừ phép</span></label>
                        @endif
                        @if($action==='reassign')
                            <label>Người duyệt mới
                                <select name="approver_id" required>
                                    @foreach($reassignCandidates as $candidate)
                                        <option value="{{ $candidate['id'] }}">{{ $candidate['name'] }}</option>
                                    @endforeach
                                </select>
                            </label>
                        @endif
                        @if($action === 'submit')
                            @php
                                $start = \Carbon\CarbonImmutable::parse($item->starts_at, 'UTC')->setTimezone(config('app.timezone'));
                                $end = \Carbon\CarbonImmutable::parse($item->ends_at, 'UTC')->setTimezone(config('app.timezone'));
                            @endphp
                            @if($start->isStartOfDay() && $end->isStartOfDay())
                                <p class="text-xs text-slate-600">Bạn có thể sửa ngày nghỉ trước khi gửi cho quản lý.</p>
                                @include('employees::leaves.dates', ['dates' => [
                                    'start_date' => $start->format('d/m/Y'),
                                    'end_date' => $start->addDay()->equalTo($end) ? '' : $end->subDay()->format('d/m/Y'),
                                ]])
                            @endif
                        @else
                            <label>Lý do · {{ $verbs[$action] }}<input name="reason" required maxlength="500"></label>
                            <label class="flex items-center gap-2"><input type="checkbox" required class="h-4 w-4 accent-indigo-600"> <span>Xác nhận {{ $verbs[$action] }}</span></label>
                        @endif
                        <button @class(['w-full', 'danger'=>in_array($action,['cancel','reject','withdraw'])])>{{ $verbs[$action] }}</button>
                    </form>
                @empty
                    @if($item->status->value === 'draft')
                        <p class="text-sm text-slate-700">Nhân viên chưa gửi đơn. Quản lý chỉ có thể duyệt khi đơn chuyển sang <strong>Chờ duyệt</strong>.</p>
                        <a class="cta mt-3 w-full" href="{{ route('modules.employees.leaves.index', ['status' => 'pending_approval']) }}">Xem đơn chờ duyệt</a>
                    @elseif($item->status->value === 'approved')
                        <p class="text-sm text-slate-700">Đơn đã được duyệt. Nhân viên có thể đề nghị hủy nếu cần.</p>
                    @elseif($item->status->value === 'cancellation_requested')
                        <p class="text-sm text-slate-700">Đang chờ quản lý đối soát yêu cầu hủy.</p>
                    @else
                        <small>Đơn đã kết thúc xử lý.</small>
                    @endif
                @endforelse
            </div>

            <div class="panel">
                <h2>Đồng bộ liên phân hệ</h2>
                @forelse($sync as $s)
                    <div class="line">
                        <span class="font-semibold text-slate-900">{{ $s->target_module }} · <span class="hr-mono text-xs">{{ $s->status }}</span></span>
                        <small>{{ $s->status_reason }}</small>
                    </div>
                @empty
                    <small>Chưa phát sinh yêu cầu đồng bộ.</small>
                @endforelse
            </div>
        </div>
    </div>
</section>
@endsection
