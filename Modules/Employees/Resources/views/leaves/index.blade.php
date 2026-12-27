@extends('layout')
@section('title', 'Nghỉ phép · Nhân sự')
@section('content')
@include('employees::components.module-nav')
@php
    $labels = ['draft' => 'Bản nháp', 'pending_approval' => 'Chờ duyệt', 'approved' => 'Đã duyệt', 'rejected' => 'Từ chối', 'cancellation_requested' => 'Chờ đối soát hủy', 'cancelled' => 'Đã hủy'];
    $verbs = ['create'=>'Tạo bản nháp','submit'=>'Gửi duyệt','approve'=>'Phê duyệt','reject'=>'Từ chối',
        'sign'=>'Ghi nhận bản ký','renew'=>'Gia hạn','withdraw'=>'Rút đơn','cancel'=>'Đề nghị hủy',
        'refund'=>'Duyệt hủy và hoàn phép','retain'=>'Giữ đơn đã duyệt','reminder'=>'Sắp hết hạn','effective_date'=>'Cập nhật hiệu lực'];
@endphp
@include('employees::layouts.leave-flow')
<section class="hr-flow">
@if(session('success'))<p role="status" class="panel">{{ session('success') }}</p>@endif
@if($errors->any())<div class="note" role="alert">@foreach($errors->all() as $error)<div>{{ $error }}</div>@endforeach</div>@endif
<h1>Nghỉ phép</h1>
<small>Đang đăng nhập với hồ sơ <strong>{{ $mine->full_name }}</strong> · {{ $mine->employee_code }}</small>
@foreach($alerts as $alert)
<a href="{{ route('modules.employees.leaves.show',$alert->record_id) }}" class="line">{{ $verbs[$alert->action] ?? $alert->action }} · {{ $labels[$alert->after_status] }} <small>{{ \Carbon\CarbonImmutable::parse($alert->created_at)->format('d/m/Y') }}</small></a>
@endforeach
<div class="split">
<div>
<div class="panel"><h2>Ngày phép còn lại</h2>
@forelse($balances as $balance)
<div class="line"><span>{{ $balance->type_code }}<small>@include('employees::leaves.period', ['period' => $balance])</small></span><strong>{{ \Modules\Employees\App\Services\Leave\LeaveDays::label($balance->remaining_minutes) }}</strong></div>
@empty <small>Chưa được cấp kỳ phép. Liên hệ nhân sự để kiểm tra.</small> @endforelse</div>
<div class="panel">
<h2>Danh sách · {{ $records->total() }}</h2>
<form method="get" class="flex flex-wrap items-end gap-2 mb-4">
<label class="flex-1">Nhân viên<input name="q" value="{{ request('q') }}" placeholder="Tên hoặc mã nhân viên"></label>
<label>Trạng thái<select name="status"><option value="">Tất cả</option>
@foreach($labels as $value=>$label)<option value="{{ $value }}" @selected(request('status')===$value)>{{ $label }}</option>@endforeach
</select></label><button style="margin-bottom:12px">Lọc</button></form>
@forelse($records as $row)
<a class="line" href="{{ route('modules.employees.leaves.show',$row->id) }}">
<span>{{ $row->employee->full_name }} · {{ $row->type_code }}<small>@include('employees::leaves.period', ['period' => $row])</small></span>
<span class="badge">{{ $labels[$row->status->value] }}</span></a>
@empty <p>Chưa có hồ sơ phù hợp.</p> @endforelse
{{ $records->withQueryString()->links() }}
</div>
<div class="panel"><h2>Lịch nghỉ đã duyệt · 12 khoảng gần nhất</h2>
@forelse($calendar as $row)
<a class="line" href="{{ route('modules.employees.leaves.show',$row->id) }}">{{ $row->employee->full_name }} <small>@include('employees::leaves.period', ['period' => $row])</small></a>
@empty <small>Không có lịch nghỉ sắp tới.</small> @endforelse</div>
</div>
@if(!$mine->manager_id || $balances->isEmpty())
<aside class="panel">
<h2>Đơn nghỉ cá nhân</h2>
<p class="note">Hồ sơ này chưa có {{ !$mine->manager_id ? 'người duyệt' : 'kỳ phép' }}. Hãy liên hệ nhân sự trước khi xin nghỉ.</p>
@can('employees.leave.approve')
<p>Bạn có thể duyệt đơn nhân viên đã gửi. Bản nháp vẫn đang do nhân viên chỉnh sửa.</p>
<a class="cta" href="{{ route('modules.employees.leaves.index', ['status' => 'pending_approval']) }}">Xem đơn chờ duyệt</a>
@endcan
</aside>
@else
<form class="panel" method="post" action="{{ route('modules.employees.leaves.store') }}">
@csrf
<h2>Tạo đơn nghỉ</h2>
<input type="hidden" name="key" value="{{ Str::uuid() }}">
@if($options->isEmpty())<p class="note">Chưa có chính sách nghỉ được duyệt. Liên hệ nhân sự.</p>
@else
<input type="hidden" name="employee_id" value="{{ $mine->id }}">
<label>Loại nghỉ<select name="type_code" required>@foreach($options as $type)<option value="{{ $type->type_code }}" @selected(old('type_code')===$type->type_code)>{{ $type->label }}</option>@endforeach</select></label>
@include('employees::leaves.dates')
<label>Lý do nghỉ<textarea name="request_reason" maxlength="500" required>{{ old('request_reason') }}</textarea></label>
<div class="flex flex-wrap gap-2">
    <button class="secondary" name="intent" value="draft">Lưu bản nháp</button>
    <button name="intent" value="submit">Gửi duyệt</button>
</div>
<small>Chọn Gửi duyệt để chuyển đơn cho quản lý. Lưu bản nháp chỉ lưu đơn để bạn xem lại.</small>
@endif
</form>
@endif
</div>
</section>
@endsection
