@extends('layout')
@section('title', 'Nghỉ phép · Nhân sự')
@section('content')
@include('employees::components.module-nav')
@php
    $labels = ['draft' => 'Bản nháp', 'pending_approval' => 'Chờ duyệt', 'approved' => 'Đã duyệt', 'rejected' => 'Từ chối', 'cancellation_requested' => 'Chờ đối soát hủy', 'cancelled' => 'Đã hủy'];
    $verbs = ['create'=>'Tạo bản nháp','submit'=>'Gửi duyệt','approve'=>'Phê duyệt','reject'=>'Từ chối',
        'withdraw'=>'Rút đơn','cancel'=>'Đề nghị hủy',
        'refund'=>'Duyệt hủy và hoàn phép','retain'=>'Giữ đơn đã duyệt','reassign'=>'Chỉ định người duyệt'];
@endphp
@include('employees::layouts.leave-flow')
<section class="hr-flow">
@if(session('success'))<p role="status" class="panel">{{ session('success') }}</p>@endif
@if($errors->any())<div class="note" role="alert">@foreach($errors->all() as $error)<div>{{ $error }}</div>@endforeach</div>@endif
<a href="{{ route('modules.employees.leaves.index') }}">← Nghỉ phép</a>
<h1>{{ $item->employee->full_name }} · {{ $item->type_code }}</h1>
<small>Đang đăng nhập với hồ sơ <strong>{{ $mine->full_name }}</strong> · {{ $mine->employee_code }}</small>
<div class="split"><div>
<div class="panel">
<div class="line"><strong>@include('employees::leaves.period', ['period' => $item])</strong><span class="badge">{{ $labels[$item->status->value] }}</span></div>
<small>{{ $item->employee->employee_code }} · Lần cập nhật {{ $item->version }}</small>
<p>{{ $item->request_reason }}</p>
@if($item->shift_conflict)<div class="note">Giao ca đã công bố. Cần đối soát với Planning, ca gốc vẫn được giữ.</div>@endif
@if(!empty($reconciliation))<div class="note">Chờ HR đối soát người duyệt: {{ $reconciliation }}</div>@endif
@if($preview)
<p>Dự kiến theo bản nháp · <strong>{{ $preview['charge'] }} ngày phép</strong></p>
@if($preview['issues'])
<div class="note">
    <strong>Cần kiểm tra trước khi gửi</strong>
    @foreach($preview['issues'] as $issue)<p>{{ $issue }}</p>@endforeach
</div>
@endif
@elseif($item->charged_minutes !== null)
<p>Số ngày tính phép · <strong>{{ \Modules\Employees\App\Services\Leave\LeaveDays::label($item->charged_minutes) }}</strong></p>
@endif
@foreach($entries as $entry)
<div class="line">
    <span>{{ $entry->reason_code === 'refund' ? 'Hoàn' : 'Trừ' }} {{ \Modules\Employees\App\Services\Leave\LeaveDays::label(abs($entry->delta)) }}</span>
    <small>{{ \Carbon\CarbonImmutable::parse($entry->created_at)->format('d/m/Y') }}</small>
</div>
@endforeach
</div>
<div class="panel"><h2>Lịch sử xử lý</h2>
@foreach($history as $event)
<div class="line"><div>{{ $verbs[$event->action] ?? $event->action }} · {{ $labels[$event->after_status] }}
<small>{{ $event->reason }}</small></div><small>{{ \Carbon\CarbonImmutable::parse($event->created_at)->format('d/m/Y') }} · {{ $event->actor_id ? '#'.$event->actor_id : 'Hệ thống' }}</small></div>
@endforeach</div></div>
<div>
<div class="panel"><h2>Thao tác</h2>
@forelse($actions as $action)
<form method="post" action="{{ route('modules.employees.leaves.decide',[$item->id,$action]) }}" class="mb-3 border-t pt-3">
@csrf
<input type="hidden" name="request_id" value="{{ Str::uuid() }}">
<input type="hidden" name="version" value="{{ $item->version }}">
@if($action==='refund')<label><input type="checkbox" name="reviewed" value="1" required> Đã đối soát lịch làm và giao dịch trừ phép</label>@endif
@if($action==='reassign')<label>Người duyệt mới<select name="approver_id" required>@foreach($reassignCandidates as $candidate)<option value="{{ $candidate['id'] }}">{{ $candidate['name'] }}</option>@endforeach</select></label>@endif
@if($action === 'submit')
@php
    $start = \Carbon\CarbonImmutable::parse($item->starts_at, 'UTC')->setTimezone(config('app.timezone'));
    $end = \Carbon\CarbonImmutable::parse($item->ends_at, 'UTC')->setTimezone(config('app.timezone'));
@endphp
@if($start->isStartOfDay() && $end->isStartOfDay())
<p>Bạn có thể sửa ngày nghỉ trước khi gửi cho quản lý.</p>
@include('employees::leaves.dates', ['dates' => [
    'start_date' => $start->format('d/m/Y'),
    'end_date' => $start->addDay()->equalTo($end) ? '' : $end->subDay()->format('d/m/Y'),
]])
@endif
@else
<label>Lý do · {{ $verbs[$action] }}<input name="reason" required maxlength="500"></label>
<label><input type="checkbox" required> Xác nhận {{ $verbs[$action] }}</label>
@endif
<button @class(['danger'=>in_array($action,['cancel','reject','withdraw'])])>{{ $verbs[$action] }}</button>
</form>
@empty
@if($item->status->value === 'draft')
<p>Nhân viên chưa gửi đơn. Quản lý chỉ có thể duyệt khi đơn chuyển sang <strong>Chờ duyệt</strong>.</p>
<a class="cta mt-3" href="{{ route('modules.employees.leaves.index', ['status' => 'pending_approval']) }}">Xem đơn chờ duyệt</a>
@elseif($item->status->value === 'approved')
<p>Đơn đã được duyệt. Nhân viên có thể đề nghị hủy nếu cần.</p>
@elseif($item->status->value === 'cancellation_requested')
<p>Đang chờ quản lý đối soát yêu cầu hủy.</p>
@else
<small>Đơn đã kết thúc xử lý.</small>
@endif
@endforelse</div>
<div class="panel"><h2>Đồng bộ</h2>
@forelse($sync as $s)<div class="line">{{ $s->target_module }} · {{ $s->status }}<small>{{ $s->status_reason }}</small></div>
@empty <small>Chưa phát sinh yêu cầu đồng bộ.</small> @endforelse</div>
</div></div>
</section>
@endsection
