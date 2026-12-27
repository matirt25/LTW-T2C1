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
<a href="{{ route('modules.employees.contracts.index') }}">← Hợp đồng lao động</a>
<h1>{{ $item->employee->full_name }} · {{ $item->type_code }}</h1>
<div class="split"><div>
<div class="panel">
<div class="line"><strong>{{ $period($item) }}</strong><span class="badge">{{ $labels[$item->status->value] }}</span></div>
<small>{{ $item->employee->employee_code }} · Lần cập nhật {{ $item->version }}</small>
<h2>Mẫu {{ $item->template_ref }} · Bản {{ $item->version_no }}</h2>
<p style="white-space:pre-wrap">{{ $item->terms }}</p>
@if($item->signed_document_ref && ($item->employee->user_id == auth()->id() || auth()->user()->can('employees.contract.download')))
<a class="cta" href="{{ route('modules.employees.contracts.download',$item->id) }}">Tải bản ký PDF</a>
@endif
<h2 class="mt-5">Lịch sử phiên bản</h2>
@foreach($versions as $v)<a class="line" href="{{ route('modules.employees.contracts.show',$v->id) }}">Bản {{ $v->version_no }} · {{ $labels[$v->status->value] }}<small>{{ $period($v) }}</small></a>@endforeach
</div>
<div class="panel"><h2>Lịch sử xử lý</h2>
@foreach($history as $event)
<div class="line"><div>{{ $verbs[$event->action] ?? $event->action }} · {{ $labels[$event->after_status] }}
<small>{{ $event->reason }}</small></div><small>{{ \Carbon\CarbonImmutable::parse($event->created_at)->format('d/m/Y H:i') }} · {{ $event->actor_id ? '#'.$event->actor_id : 'Hệ thống' }}</small></div>
@endforeach</div></div>
<div>
<div class="panel"><h2>Thao tác</h2>
@forelse($actions as $action)
@if($action === 'renew')
<a class="cta" href="{{ route('modules.employees.contracts.index',['renew'=>$item->id]) }}">Gia hạn</a>
@else
<form method="post" enctype="multipart/form-data" action="{{ route('modules.employees.contracts.decide',[$item->id,$action]) }}" class="mb-3 border-t pt-3">
@csrf
<input type="hidden" name="key" value="{{ Str::uuid() }}">
<input type="hidden" name="version" value="{{ $item->version }}">
@if($action==='sign')
<label>Bản đã ký (PDF, tối đa 4 MB)<input type="file" accept="application/pdf" name="document" required></label>
<label>Mã xác nhận từng chữ ký (tối thiểu {{ $item->required_signatures }}, cách nhau bằng dấu phẩy)<input name="signatures" required></label>
<label><input type="checkbox" name="verified" value="1" required> Đã đối chiếu đầy đủ chữ ký với bản gốc</label>
@endif
@if(!in_array($action,['submit','sign']))
<label>Lý do · {{ $verbs[$action] }}<input name="reason" required maxlength="500"></label>
@endif
@if($action !== 'submit')<label><input type="checkbox" required> Xác nhận {{ $verbs[$action] }}</label>@endif
<button @class(['danger'=>in_array($action,['cancel','reject','withdraw'])])>{{ $verbs[$action] }}</button>
</form>
@endif
@empty <small>Không có thao tác khả dụng.</small> @endforelse</div>
<div class="panel"><h2>Đồng bộ</h2>
@forelse($sync as $s)<div class="line">{{ $s->target_module }} · {{ $s->status }}<small>{{ $s->status_reason }}</small></div>
@empty <small>Chưa phát sinh yêu cầu đồng bộ.</small> @endforelse</div>
</div></div>
</section>
@endsection
