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
@endphp
@include('employees::layouts.contract-flow')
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
                    <span class="hr-mono rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-800">{{ $item->employee->employee_code }} · Bản {{ $item->version_no }}</span>
                    <span class="badge" data-tone="{{ $tones[$item->status->value] ?? 'indigo' }}">{{ $labels[$item->status->value] }}</span>
                </div>
                <h1>{{ $item->employee->full_name }} · {{ $item->type_code }}</h1>
                <small class="hr-mono">Hiệu lực: {{ $period($item) }} · Lần cập nhật {{ $item->version }}</small>
            </div>
            <a href="{{ route('modules.employees.contracts.index') }}" class="hr-btn-secondary">← Hợp đồng lao động</a>
        </div>
    </header>

    <div class="split">
        <div>
            <div class="panel">
                <div class="line">
                    <strong class="hr-mono">{{ $period($item) }}</strong>
                    <span class="badge" data-tone="{{ $tones[$item->status->value] ?? 'indigo' }}">{{ $labels[$item->status->value] }}</span>
                </div>
                <h2 class="mt-3">Mẫu {{ $item->template_ref }} · Bản {{ $item->version_no }}</h2>
                @if($item->terms)
                    <div class="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800" style="white-space:pre-wrap">{{ $item->terms }}</div>
                @endif
                @if($item->signed_document_ref && ($item->employee->user_id == auth()->id() || auth()->user()->can('employees.contract.download')))
                    <div class="mt-4">
                        <a class="cta" href="{{ route('modules.employees.contracts.download',$item->id) }}">Tải bản ký PDF</a>
                    </div>
                @endif

                <h2 class="mt-6">Lịch sử phiên bản</h2>
                @foreach($versions as $v)
                    <a class="line" href="{{ route('modules.employees.contracts.show',$v->id) }}">
                        <span>Bản {{ $v->version_no }} · {{ $labels[$v->status->value] }}</span>
                        <small class="hr-mono">{{ $period($v) }}</small>
                    </a>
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
                        <small class="hr-mono">{{ \Carbon\CarbonImmutable::parse($event->created_at)->format('d/m/Y H:i') }} · {{ $event->actor_id ? '#'.$event->actor_id : 'Hệ thống' }}</small>
                    </div>
                @endforeach
            </div>
        </div>

        <div>
            <div class="panel">
                <h2>Thao tác quy trình</h2>
                @forelse($actions as $action)
                    @if($action === 'renew')
                        <a class="cta w-full" href="{{ route('modules.employees.contracts.index',['renew'=>$item->id]) }}">Gia hạn</a>
                    @else
                        <form method="post" enctype="multipart/form-data" action="{{ route('modules.employees.contracts.decide',[$item->id,$action]) }}" class="mb-4 border-t border-slate-100 pt-3">
                            @csrf
                            <input type="hidden" name="request_id" value="{{ Str::uuid() }}">
                            <input type="hidden" name="version" value="{{ $item->version }}">
                            @if($action==='sign')
                                <label>Bản đã ký (PDF, tối đa 4 MB)<input type="file" accept="application/pdf" name="document" required></label>
                                <label>Mã xác nhận từng chữ ký (tối thiểu {{ $item->required_signatures }}, cách nhau bằng dấu phẩy)<input name="signatures" required></label>
                                <label class="flex items-center gap-2"><input type="checkbox" name="verified" value="1" required class="h-4 w-4 accent-indigo-600"> <span>Đã đối chiếu đầy đủ chữ ký với bản gốc</span></label>
                            @endif
                            @if(!in_array($action,['submit','sign']))
                                <label>Lý do · {{ $verbs[$action] }}<input name="reason" required maxlength="500"></label>
                            @endif
                            @if($action !== 'submit')
                                <label class="flex items-center gap-2"><input type="checkbox" required class="h-4 w-4 accent-indigo-600"> <span>Xác nhận {{ $verbs[$action] }}</span></label>
                            @endif
                            <button @class(['w-full', 'danger'=>in_array($action,['reject','withdraw'])])>{{ $verbs[$action] }}</button>
                        </form>
                    @endif
                @empty
                    <small>Không có thao tác khả dụng.</small>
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
