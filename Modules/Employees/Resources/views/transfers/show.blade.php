@extends('layout')

@section('title', 'Chi tiết biến động nhân sự — Employees')

@section('content')
@php
    $before = $movement->before_snapshot ?? [];
    $after = $movement->after_snapshot ?? [];
    $status = $movement->status;
@endphp

<style>
    dialog:modal { overscroll-behavior: contain; }
    dialog::backdrop { overflow: hidden; overscroll-behavior: contain; background: rgb(15 23 42 / 0.45); }
</style>

<div class="space-y-6">
    @include('employees::components.module-nav')

    <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
        <div class="space-y-1">
            <p class="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
                {{ $movement->employee?->employee_code }} · Version v{{ $movement->version }}
            </p>
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">
                {{ $movement->change_type->label() }} — {{ $movement->employee?->full_name }}
            </h1>
            <p class="text-sm text-slate-600">
                Ngày hiệu lực: <strong>{{ $movement->effective_date?->format('d/m/Y') }}</strong> ·
                Trạng thái: <strong>{{ $status->label() }}</strong>
                @if ($movement->is_retroactive)
                    · <span class="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">Biến động hồi tố</span>
                @endif
            </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
            <a href="{{ route('modules.employees.transfers.index') }}" class="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                Quay lại danh sách
            </a>
            @if (in_array($status, [\Modules\Employees\App\Enums\MovementStatus::Rejected, \Modules\Employees\App\Enums\MovementStatus::Cancelled], true))
                @can('create', \Modules\Employees\App\Models\EmployeeMovement::class)
                    <a href="{{ route('modules.employees.transfers.create', ['parent_movement_id' => $movement->id]) }}" class="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                        Tạo đề nghị điều chỉnh từ bản gốc
                    </a>
                @endcan
            @endif
        </div>
    </div>

    @if (session('status'))
        <div role="status" aria-live="polite" class="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            {{ session('status') }}
        </div>
    @endif

    @if ($errors->any())
        <div role="alert" tabindex="-1" class="rounded-lg border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-900">
            <ul class="list-disc space-y-1 pl-5">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <div class="grid gap-6 lg:grid-cols-3">
        <div class="space-y-6 lg:col-span-2">
            <section aria-labelledby="compare-heading" class="rounded-xl border border-slate-200 bg-white p-5">
                <h2 id="compare-heading" class="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-600">So sánh thông tin Trước / Sau</h2>
                <div class="grid gap-4 md:grid-cols-2">
                    <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
                        <h3 class="mb-2 text-xs font-semibold uppercase text-slate-500">Trước thay đổi</h3>
                        <dl class="space-y-2 text-sm">
                            <div><dt class="text-xs text-slate-500">Công ty</dt><dd class="font-medium text-slate-900">{{ $before['company_name'] ?? '—' }}</dd></div>
                            <div><dt class="text-xs text-slate-500">Phòng ban</dt><dd class="font-medium text-slate-900">{{ $before['department_name'] ?? '—' }}</dd></div>
                            <div><dt class="text-xs text-slate-500">Vị trí</dt><dd class="font-medium text-slate-900">{{ $before['position_title'] ?? '—' }}</dd></div>
                            <div><dt class="text-xs text-slate-500">Chức danh</dt><dd class="font-medium text-slate-900">{{ $before['job_title'] ?? '—' }}</dd></div>
                            <div><dt class="text-xs text-slate-500">Quản lý trực tiếp</dt><dd class="font-medium text-slate-900">{{ $before['manager_name'] ?? '—' }}</dd></div>
                        </dl>
                    </div>
                    <div class="rounded-lg border border-blue-200 bg-blue-50/50 p-4">
                        <h3 class="mb-2 text-xs font-semibold uppercase text-blue-700">Sau thay đổi (từ {{ $movement->effective_date?->format('d/m/Y') }})</h3>
                        <dl class="space-y-2 text-sm">
                            <div><dt class="text-xs text-slate-500">Công ty</dt><dd class="font-semibold text-slate-900">{{ $after['company_name'] ?? '—' }}</dd></div>
                            <div><dt class="text-xs text-slate-500">Phòng ban</dt><dd class="font-semibold text-slate-900">{{ $after['department_name'] ?? '—' }}</dd></div>
                            <div><dt class="text-xs text-slate-500">Vị trí</dt><dd class="font-semibold text-slate-900">{{ $after['position_title'] ?? '—' }}</dd></div>
                            <div><dt class="text-xs text-slate-500">Chức danh</dt><dd class="font-semibold text-slate-900">{{ $after['job_title'] ?? '—' }}</dd></div>
                            <div><dt class="text-xs text-slate-500">Quản lý trực tiếp</dt><dd class="font-semibold text-slate-900">{{ $after['manager_name'] ?? '—' }}</dd></div>
                        </dl>
                    </div>
                </div>

                <dl class="mt-4 grid gap-3 border-t border-slate-200 pt-4 text-sm sm:grid-cols-2">
                    <div><dt class="text-xs text-slate-500">Lý do biến động</dt><dd class="mt-0.5 text-slate-900">{{ $movement->reason }}</dd></div>
                    <div><dt class="text-xs text-slate-500">Căn cứ tham chiếu</dt><dd class="mt-0.5 text-slate-900">{{ $movement->reference_basis ?? '—' }}</dd></div>
                    @if ($movement->parentMovement)
                        <div class="sm:col-span-2">
                            <dt class="text-xs text-slate-500">Liên kết đề nghị gốc</dt>
                            <dd class="mt-0.5"><a href="{{ route('modules.employees.transfers.show', $movement->parentMovement->id) }}" class="font-semibold text-blue-700 underline">Xem đề nghị gốc #{{ substr($movement->parentMovement->id, 0, 8) }}</a></dd>
                        </div>
                    @endif
                    @if ($movement->decision_reason)
                        <div class="sm:col-span-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-950">
                            <strong>Ghi chú quyết định / từ chối:</strong> {{ $movement->decision_reason }}
                        </div>
                    @endif
                    @if ($movement->retroactive_reconciliation_note)
                        <div class="sm:col-span-2 rounded-lg border border-blue-200 bg-blue-50 p-3 text-blue-950">
                            <strong>Xác nhận đối soát hồi tố:</strong> {{ $movement->retroactive_reconciliation_note }}
                        </div>
                    @endif
                </dl>
            </section>

            <section aria-labelledby="mov-handoffs-heading" class="rounded-xl border border-slate-200 bg-white p-5">
                <h2 id="mov-handoffs-heading" class="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-600">Đồng bộ liên phân hệ (Planning)</h2>
                @if ($handoffs->isEmpty())
                    <p class="text-sm text-slate-600">Chưa phát sinh sự kiện đồng bộ (chỉ tạo sau khi biến động được áp dụng đúng ngày hiệu lực).</p>
                @else
                    <ul class="divide-y divide-slate-100 text-sm">
                        @foreach ($handoffs as $h)
                            <li class="py-2.5">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="font-semibold text-slate-900">{{ $h->target_module }} — {{ $h->handoff_type }}</span>
                                    <span class="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">{{ $h->status->value }}</span>
                                </div>
                                <p class="mt-1 text-xs text-slate-700">{{ $h->status_reason }}</p>
                                <p class="mt-0.5 font-mono text-[11px] text-slate-500">event={{ $h->event_id }} · v{{ $h->source_version }}</p>
                            </li>
                        @endforeach
                    </ul>
                @endif
            </section>
        </div>

        <aside class="space-y-6">
            @if ($status === \Modules\Employees\App\Enums\MovementStatus::Proposed)
                @can('approve', $movement)
                    <section aria-labelledby="approve-mov-heading" class="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
                        <h2 id="approve-mov-heading" class="text-xs font-semibold uppercase tracking-wider text-slate-600">Phê duyệt đề nghị</h2>

                        <form method="post" action="{{ route('modules.employees.transfers.approve', $movement->id) }}" class="space-y-3">
                            @csrf
                            <input type="hidden" name="version" value="{{ $movement->version }}">
                            @if ($movement->is_retroactive)
                                <div class="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
                                    Biến động hồi tố bắt buộc xác nhận đối soát (lịch làm việc, công/lương liên quan) trước khi duyệt.
                                </div>
                                <div>
                                    <label for="reconciliation-note" class="mb-1 block text-xs font-semibold text-slate-700">Ghi chú đối soát hồi tố <span class="text-rose-600" aria-hidden="true">*</span></label>
                                    <textarea id="reconciliation-note" name="reconciliation_note" rows="2" required class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"></textarea>
                                </div>
                            @endif
                            <div>
                                <label for="decision-reason" class="mb-1 block text-xs font-semibold text-slate-700">Ghi chú phê duyệt (tùy chọn)</label>
                                <input id="decision-reason" type="text" name="decision_reason" class="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900">
                            </div>
                            <button type="submit" class="min-h-[44px] w-full cursor-pointer rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                                Phê duyệt đề nghị
                            </button>
                        </form>

                        <div class="border-t border-slate-200 pt-3">
                            <button type="button" data-open-dialog="reject-movement-dialog" class="min-h-[44px] w-full cursor-pointer rounded-lg border border-rose-300 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-800 hover:bg-rose-100">
                                Từ chối đề nghị
                            </button>
                        </div>

                        <dialog id="reject-movement-dialog" aria-labelledby="reject-mov-title" class="m-auto w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
                            <h1 id="reject-mov-title" class="text-lg font-bold text-slate-900">Xác nhận từ chối biến động</h1>
                            <p class="mt-1 text-sm text-slate-600">Lý do từ chối sẽ được lưu lại cùng bản gốc để đối soát hoặc lập đề nghị điều chỉnh.</p>
                            <form method="post" action="{{ route('modules.employees.transfers.reject', $movement->id) }}" class="mt-4 space-y-4">
                                @csrf
                                <input type="hidden" name="version" value="{{ $movement->version }}">
                                <div>
                                    <label for="reject-mov-reason" class="mb-1 block text-xs font-semibold text-slate-700">Lý do từ chối <span class="text-rose-600" aria-hidden="true">*</span></label>
                                    <textarea id="reject-mov-reason" name="reason" rows="3" required minlength="5" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"></textarea>
                                </div>
                                <div class="flex justify-end gap-2">
                                    <button type="button" autofocus data-close-dialog="reject-movement-dialog" class="min-h-[44px] cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700">Hủy bỏ</button>
                                    <button type="submit" class="min-h-[44px] cursor-pointer rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700">Xác nhận từ chối</button>
                                </div>
                            </form>
                        </dialog>
                    </section>
                @endcan
            @endif

            @if ($status === \Modules\Employees\App\Enums\MovementStatus::Approved && $isDueForApply)
                @can('apply', $movement)
                    <section class="rounded-xl border border-slate-200 bg-white p-5">
                        <h2 class="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-600">Áp dụng biến động đến hạn</h2>
                        <form method="post" action="{{ route('modules.employees.transfers.apply', $movement->id) }}">
                            @csrf
                            <input type="hidden" name="version" value="{{ $movement->version }}">
                            <button type="submit" class="min-h-[44px] w-full cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                                Áp dụng ngay vào hồ sơ & lịch sử
                            </button>
                        </form>
                    </section>
                @endcan
            @endif

            <section aria-labelledby="mov-audit-heading" class="rounded-xl border border-slate-200 bg-white p-5">
                <h2 id="mov-audit-heading" class="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-600">Nhật ký truy vết (Audit Log)</h2>
                <ol class="space-y-3 text-xs">
                    @foreach ($movement->audits as $audit)
                        <li class="border-l-2 border-blue-200 pl-3">
                            <div class="font-semibold text-slate-900">{{ $audit->action }} <span class="font-mono text-slate-500">(v{{ $audit->movement_version }})</span></div>
                            <div class="text-slate-700">{{ $audit->from_status ?? '—' }} → {{ $audit->to_status ?? '—' }}</div>
                            @if ($audit->reason)
                                <div class="mt-0.5 text-slate-800">Lý do: {{ $audit->reason }}</div>
                            @endif
                            <div class="mt-0.5 text-slate-500">{{ $audit->actor?->name ?? 'User #'.$audit->actor_id }} · {{ $audit->created_at?->format('d/m/Y H:i:s') }}</div>
                        </li>
                    @endforeach
                </ol>
            </section>
        </aside>
    </div>
</div>
<script>
    document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const dialog = document.getElementById(btn.getAttribute('data-open-dialog'));
            if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
        });
    });
    document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const dialog = document.getElementById(btn.getAttribute('data-close-dialog'));
            if (dialog && typeof dialog.close === 'function') dialog.close();
        });
    });
</script>
@endsection
