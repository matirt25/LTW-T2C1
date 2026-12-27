@extends('layout')
@section('title', 'Hợp đồng lao động · Nhân sự')
@section('content')
@include('employees::components.module-nav')
@php
    $labels = ['draft' => 'Bản nháp', 'pending_approval' => 'Chờ duyệt', 'pending_signature' => 'Chờ ký', 'signed' => 'Đã ký • Chờ hiệu lực', 'active' => 'Có hiệu lực', 'expired' => 'Hết hạn', 'rejected' => 'Từ chối', 'terminated' => 'Đã chấm dứt'];
    $verbs = ['create'=>'Tạo bản nháp','submit'=>'Trình duyệt','approve'=>'Phê duyệt','reject'=>'Từ chối',
        'sign'=>'Ghi nhận bản ký','renew'=>'Gia hạn','withdraw'=>'Rút đơn','cancel'=>'Đề nghị hủy',
        'refund'=>'Duyệt hủy và hoàn phép','retain'=>'Giữ đơn đã duyệt','reminder'=>'Sắp hết hạn','effective_date'=>'Cập nhật hiệu lực'];
    $period = fn ($row) => $row->valid_from->format('d/m/Y').' – '.($row->valid_to?->format('d/m/Y') ?? 'Không thời hạn');
@endphp
@include('employees::layouts.contract-flow')
<section class="hr-flow">
@if(session('success'))<p role="status" class="panel">{{ session('success') }}</p>@endif
@if($errors->any())<div class="note" role="alert">@foreach($errors->all() as $error)<div>{{ $error }}</div>@endforeach</div>@endif
<h1>Hợp đồng lao động</h1>
<small>Theo dõi thời hạn, phiên bản và hồ sơ ký.</small>
@foreach($alerts as $alert)
<a href="{{ route('modules.employees.contracts.show',$alert->record_id) }}" class="line">{{ $verbs[$alert->action] ?? $alert->action }} · {{ $labels[$alert->after_status] }} <small>{{ \Carbon\CarbonImmutable::parse($alert->created_at)->format('d/m/Y H:i') }}</small></a>
@endforeach
<div class="split">
<div>
@foreach($reminders as $notice)
<p class="note">Sắp hết hạn · <a href="{{ route('modules.employees.contracts.show',$notice->id) }}">{{ $period($notice) }}</a></p>
@endforeach
<div class="panel">
<h2>Danh sách · {{ $records->total() }}</h2>
<form method="get" class="flex flex-wrap items-end gap-2 mb-4">
<label class="flex-1">Nhân viên<input name="q" value="{{ request('q') }}" placeholder="Tên hoặc mã nhân viên"></label>
<label>Trạng thái<select name="status"><option value="">Tất cả</option>
@foreach($statuses as $value)<option value="{{ $value }}" @selected(request('status')===$value)>{{ $labels[$value] }}</option>@endforeach
</select></label><button style="margin-bottom:12px">Lọc</button></form>
@forelse($records as $row)
<a class="line" href="{{ route('modules.employees.contracts.show',$row->id) }}">
<span>{{ $row->employee->full_name }} · {{ $row->type_code }}<small>{{ $period($row) }}</small></span>
<span class="badge">{{ $labels[$row->status->value] }}</span></a>
@empty <p>Chưa có hồ sơ phù hợp.</p> @endforelse
{{ $records->withQueryString()->links() }}
</div>

</div>
@if($employees->isNotEmpty())
<form class="panel" method="post" action="{{ route('modules.employees.contracts.store') }}">
@csrf
<h2>{{ $renew ? 'Gia hạn hợp đồng' : 'Lập hợp đồng' }}</h2>
<input type="hidden" name="key" value="{{ Str::uuid() }}">
@if($options->isEmpty())<p class="note">Chưa có mẫu hợp đồng được duyệt. Liên hệ nhân sự.</p>
@else
@if($renew)<input type="hidden" name="previous_version_id" value="{{ $renew->id }}"><p>Bản gốc · {{ $period($renew) }}</p>@endif
<label>Nhân viên<select name="employee_id" required>
@foreach($employees as $staff)
@if(!$renew || $renew->employee_id === $staff->id)
<option value="{{ $staff->id }}" @selected(old('employee_id')===$staff->id)>{{ $staff->full_name }} · {{ $staff->employee_code }}</option>
@endif
@endforeach</select></label>
<label>Mẫu đã duyệt<select name="template_ref" required>
@foreach($options as $tpl)<option value="{{ $tpl->ref }}" @selected(old('template_ref')===$tpl->ref)>{{ $tpl->type_code }} · {{ $tpl->ref }}</option>@endforeach
</select></label>
@include('employees::contracts.dates', ['dates' => ['valid_from' => $renew?->valid_to?->addDay()->format('d/m/Y')]])
<label>Điều khoản bổ sung<textarea name="terms" maxlength="8000">{{ old('terms') }}</textarea></label>
<button>Lưu bản nháp</button>
@endif
</form>
@endif
</div>
</section>
@endsection
