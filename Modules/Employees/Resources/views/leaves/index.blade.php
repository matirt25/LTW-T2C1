@extends('layout')
@section('title', 'Nghỉ phép · Nhân sự')
@section('content')
@include('employees::components.module-nav')
@php
    $labels = ['draft' => 'Bản nháp', 'pending_approval' => 'Chờ duyệt', 'approved' => 'Đã duyệt', 'rejected' => 'Từ chối', 'cancellation_requested' => 'Chờ đối soát hủy', 'cancelled' => 'Đã hủy'];
    $tones = ['draft' => 'slate', 'pending_approval' => 'amber', 'approved' => 'emerald', 'rejected' => 'rose', 'cancellation_requested' => 'amber', 'cancelled' => 'slate'];
    $verbs = ['create'=>'Tạo bản nháp','submit'=>'Gửi duyệt','approve'=>'Phê duyệt','reject'=>'Từ chối',
        'withdraw'=>'Rút đơn','cancel'=>'Đề nghị hủy',
        'refund'=>'Duyệt hủy và hoàn phép','retain'=>'Giữ đơn đã duyệt'];
    $initialsOf = static function (?string $name): string {
        $parts = preg_split('/\s+/u', trim((string) $name)) ?: [];
        $first = mb_substr($parts[0] ?? 'N', 0, 1);
        $last = count($parts) > 1 ? mb_substr($parts[count($parts) - 1], 0, 1) : '';
        return mb_strtoupper($first.$last);
    };
@endphp
@include('employees::layouts.leave-flow')
<section class="hr-flow space-y-5">
    <header class="hr-hero">
        <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="space-y-1">
                <span class="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-800">Quản lý nghỉ phép</span>
                <h1>Nghỉ phép &amp; Khả dụng</h1>
                <small>Đang đăng nhập với hồ sơ <strong>{{ $mine->full_name }}</strong> · <span class="hr-mono">{{ $mine->employee_code }}</span></small>
            </div>
            <div class="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-right shadow-sm">
                <span class="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">Tổng đơn trong phạm vi</span>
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
                <a href="{{ route('modules.employees.leaves.show',$alert->record_id) }}" class="line">
                    <span>{{ $verbs[$alert->action] ?? $alert->action }} · {{ $labels[$alert->after_status] }}</span>
                    <small class="hr-mono">{{ \Carbon\CarbonImmutable::parse($alert->created_at)->format('d/m/Y') }}</small>
                </a>
            @endforeach
        </div>
    @endif

    <div class="split">
        <div>
            <div class="panel">
                <h2>Ngày phép còn lại</h2>
                @forelse($balances as $balance)
                    <div class="line">
                        <span>
                            <span class="hr-mono rounded bg-indigo-50 px-2 py-0.5 text-xs font-bold text-indigo-800">{{ $balance->type_code }}</span>
                            <small class="hr-mono">@include('employees::leaves.period', ['period' => $balance])</small>
                        </span>
                        <strong class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-800">{{ \Modules\Employees\App\Services\Leave\LeaveDays::label($balance->remaining_minutes) }}</strong>
                    </div>
                @empty
                    <small>Chưa được cấp kỳ phép. Liên hệ nhân sự để kiểm tra.</small>
                @endforelse
            </div>

            <div class="panel">
                <h2>Danh sách đơn · {{ $records->total() }}</h2>
                <form method="get" class="mb-4 grid gap-3 sm:grid-cols-12 sm:items-end">
                    <label class="m-0 sm:col-span-6">Nhân viên
                        <input name="q" value="{{ request('q') }}" placeholder="Tên hoặc mã nhân viên">
                    </label>
                    <label class="m-0 sm:col-span-4">Trạng thái
                        <select name="status">
                            <option value="">Tất cả</option>
                            @foreach($labels as $value=>$label)
                                <option value="{{ $value }}" @selected(request('status')===$value)>{{ $label }}</option>
                            @endforeach
                        </select>
                    </label>
                    <div class="sm:col-span-2">
                        <button type="submit" class="w-full">Lọc</button>
                    </div>
                </form>

                @forelse($records as $row)
                    <a class="line" href="{{ route('modules.employees.leaves.show',$row->id) }}">
                        <span class="flex items-center gap-3">
                            <span class="hr-avatar" aria-hidden="true">{{ $initialsOf($row->employee->full_name) }}</span>
                            <span>
                                <span class="font-bold text-slate-900">{{ $row->employee->full_name }}</span>
                                <span class="hr-mono ml-1 rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-700">{{ $row->type_code }}</span>
                                <small class="hr-mono">@include('employees::leaves.period', ['period' => $row])</small>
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

            <div class="panel">
                <h2>Lịch nghỉ đã duyệt · 12 khoảng gần nhất</h2>
                @forelse($calendar as $row)
                    <a class="line" href="{{ route('modules.employees.leaves.show',$row->id) }}">
                        <span class="font-semibold text-slate-900">{{ $row->employee->full_name }}</span>
                        <small class="hr-mono">@include('employees::leaves.period', ['period' => $row])</small>
                    </a>
                @empty
                    <small>Không có lịch nghỉ sắp tới.</small>
                @endforelse
            </div>
        </div>

        @if(!$mine->manager_id || $balances->isEmpty())
            <aside class="panel">
                <h2>Đơn nghỉ cá nhân</h2>
                <p class="note">Hồ sơ này chưa có {{ !$mine->manager_id ? 'người duyệt' : 'kỳ phép' }}. Hãy liên hệ nhân sự trước khi xin nghỉ.</p>
                @can('employees.leave.approve')
                    <p class="mb-3 text-sm text-slate-600">Bạn có thể duyệt đơn nhân viên đã gửi. Bản nháp vẫn đang do nhân viên chỉnh sửa.</p>
                    <a class="cta w-full" href="{{ route('modules.employees.leaves.index', ['status' => 'pending_approval']) }}">Xem đơn chờ duyệt</a>
                @endcan
            </aside>
        @else
            <form class="panel" method="post" action="{{ route('modules.employees.leaves.store') }}">
                @csrf
                <h2>Tạo đơn nghỉ</h2>
                <input type="hidden" name="request_id" value="{{ Str::uuid() }}">
                @if($options->isEmpty())
                    <p class="note">Chưa có chính sách nghỉ được duyệt. Liên hệ nhân sự.</p>
                @else
                    <input type="hidden" name="employee_id" value="{{ $mine->id }}">
                    <label>Loại nghỉ
                        <select name="type_code" required>
                            @foreach($options as $type)
                                <option value="{{ $type->type_code }}" @selected(old('type_code')===$type->type_code)>{{ $type->label }}</option>
                            @endforeach
                        </select>
                    </label>
                    @include('employees::leaves.dates')
                    <label>Lý do nghỉ
                        <textarea name="request_reason" rows="3" maxlength="500" required placeholder="Nêu rõ lý do và bàn giao công việc trong thời gian nghỉ...">{{ old('request_reason') }}</textarea>
                    </label>
                    <div class="mt-3 flex flex-wrap gap-2">
                        <button type="submit" class="secondary flex-1" name="intent" value="draft">Lưu bản nháp</button>
                        <button type="submit" class="flex-1" name="intent" value="submit">Gửi duyệt</button>
                    </div>
                    <small class="mt-2">Chọn Gửi duyệt để chuyển đơn cho quản lý. Lưu bản nháp chỉ lưu đơn để bạn xem lại.</small>
                @endif
            </form>
        @endif
    </div>
</section>
@endsection
