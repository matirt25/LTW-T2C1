import React, { useState } from 'react';
import { ArrowRight, CalendarClock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ConfirmDialog, RoleNoticeBanner, StatusPill } from '../components/SharedUI';

export default function TransfersMockView({ role, movements, setMovements, onLogAudit, onNotify }) {
  const [selectedId, setSelectedId] = useState(movements[0]?.id);
  const [asOfDate, setAsOfDate] = useState('2026-09-30');
  const [reconNote, setReconNote] = useState('');
  const [conflictAlert, setConflictAlert] = useState('');
  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const selected = movements.find((m) => m.id === selectedId) || movements[0];

  // HR-AC-02 temporal snapshot demonstration (30/09 -> old org, 01/10 -> new org)
  const isAfterCutoff = asOfDate >= '2026-10-01';

  const approveMovement = (mov) => {
    if (mov.retroactive && reconNote.trim().length < 5) {
      onNotify('Biến động hồi tố bắt buộc nhập ghi chú đối soát lịch/công trước khi duyệt.');
      return;
    }
    setMovements((prev) =>
      prev.map((m) =>
        m.id === mov.id
          ? {
              ...m,
              status: 'approved',
              version: m.version + 1,
              reconciliationNote: mov.retroactive ? reconNote.trim() : null,
              planningSync: 'queued_for_effective_date',
            }
          : m
      )
    );
    onLogAudit('movement.approved', `${mov.empCode} (${mov.basis})`, `proposed → approved · hiệu lực ${mov.effectiveLabel}`);
    setReconNote('');
    onNotify(`Đã phê duyệt đề nghị ${mov.basis}. Chỉ chuyển quyền quản lý và thông báo Planning đúng ngày hiệu lực.`);
  };

  const rejectMovement = () => {
    if (!selected) return;
    const reason = rejectReason.trim() || 'Chưa khớp kế hoạch định biên phòng ban Q1';
    setMovements((prev) =>
      prev.map((m) => (m.id === selected.id ? { ...m, status: 'rejected', decisionReason: reason, version: m.version + 1 } : m))
    );
    onLogAudit('movement.rejected', `${selected.empCode} (${selected.basis})`, `proposed → rejected (${reason})`);
    setRejectOpen(false);
    setRejectReason('');
    onNotify(`Đã từ chối đề nghị ${selected.basis}; phân công hiện hành của nhân sự giữ nguyên.`);
  };

  return (
    <div className="space-y-4">
      <RoleNoticeBanner role={role} />

      <header className="hr-hero !border-t-teal-600 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="rounded-md bg-teal-100 px-2.5 py-0.5 text-xs font-bold text-teal-900">Biến động nhân sự</span>
          <h2 className="mt-1.5 text-xl font-extrabold text-slate-900">Điều chuyển, Bổ nhiệm &amp; Lịch sử cơ cấu</h2>
        </div>
        <button
          type="button"
          onClick={() =>
            setConflictAlert(
              'Phát hiện trùng thời điểm hiệu lực (409 Conflict): Nhân viên EMP-2026-003 đã có quyết định điều chuyển chờ áp dụng ngày 15/01/2027 — hệ thống từ chối ghi đè.'
            )
          }
          className="hr-btn-secondary text-xs"
        >
          <AlertTriangle className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
          <span>Kiểm tra trùng lịch hiệu lực</span>
        </button>
      </header>

      {conflictAlert && (
        <div role="alert" className="flex items-start justify-between gap-3 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-900">
          <span>{conflictAlert}</span>
          <button type="button" onClick={() => setConflictAlert('')} className="cursor-pointer underline">Ẩn</button>
        </div>
      )}

      {/* Temporal Org Snapshot Card */}
      <section className="hr-card hr-kpi-teal p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-sm">
              <CalendarClock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Tra cứu cơ cấu tổ chức theo ngày hiệu lực</h3>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAsOfDate('2026-09-30')}
              className={`min-h-[36px] cursor-pointer rounded-lg border px-3 py-1 text-xs font-bold ${!isAfterCutoff ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white text-slate-700'}`}
            >
              30/09/2026 (Trước hiệu lực)
            </button>
            <button
              type="button"
              onClick={() => setAsOfDate('2026-10-01')}
              className={`min-h-[36px] cursor-pointer rounded-lg border px-3 py-1 text-xs font-bold ${isAfterCutoff ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white text-slate-700'}`}
            >
              01/10/2026 (Đúng ngày hiệu lực)
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 text-xs sm:grid-cols-4">
          <div>
            <span className="text-slate-500">Ngày tra cứu</span>
            <p className="hr-mono mt-0.5 font-extrabold text-indigo-700">{asOfDate}</p>
          </div>
          <div>
            <span className="text-slate-500">Đơn vị hiệu lực lúc đó</span>
            <p className="mt-0.5 font-bold text-slate-900">
              {isAfterCutoff ? 'Phòng Kiến trúc Nền tảng (ENG-ARCH)' : 'Phòng Kỹ thuật Phần mềm (Nhóm Core)'}
            </p>
          </div>
          <div>
            <span className="text-slate-500">Chức danh hiệu lực</span>
            <p className="mt-0.5 font-bold text-slate-900">
              {isAfterCutoff ? 'Tech Lead Phân hệ Nền tảng' : 'Kỹ sư Phần mềm Senior'}
            </p>
          </div>
          <div>
            <span className="text-slate-500">Quản lý có phạm vi quyền</span>
            <p className="mt-0.5 font-bold text-emerald-800">
              {isAfterCutoff ? 'Nguyễn Hoàng Long (Mới)' : 'Trần Quốc Bảo (Cũ — chưa mở quyền mới sớm)'}
            </p>
          </div>
        </div>
      </section>

      {/* Movements List + Before/After Diff */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="hr-card overflow-hidden lg:col-span-5">
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Đề nghị biến động nhân sự ({movements.length})
          </div>
          <ul className="divide-y divide-slate-100">
            {movements.map((mov) => (
              <li key={mov.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(mov.id)}
                  className={`flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                    selected?.id === mov.id ? 'bg-indigo-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{mov.empName}</p>
                    <p className="text-xs text-slate-600">{mov.type} · <span className="hr-mono">{mov.effectiveLabel}</span></p>
                    {mov.retroactive && (
                      <span className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">Hồi tố · Cần đối soát</span>
                    )}
                  </div>
                  <StatusPill tone={mov.status === 'applied' || mov.status === 'approved' ? 'emerald' : mov.status === 'rejected' ? 'rose' : 'amber'}>
                    {mov.status === 'applied' ? 'Đã áp dụng' : mov.status === 'approved' ? 'Đã duyệt' : mov.status === 'rejected' ? 'Từ chối' : 'Đề nghị'}
                  </StatusPill>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {selected && (
          <div className="hr-card space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <p className="hr-mono text-xs font-bold text-indigo-700">{selected.basis} · {selected.empCode} · v{selected.version}</p>
                <h3 className="text-lg font-extrabold text-slate-900">{selected.type} — {selected.empName}</h3>
                <p className="text-xs text-slate-600">Lý do: {selected.reason}</p>
              </div>
              <StatusPill tone="indigo">Planning: {selected.planningSync}</StatusPill>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                <p className="mb-2 font-bold uppercase tracking-wider text-slate-500">Trước thay đổi</p>
                <p className="font-semibold text-slate-900">{selected.before.dept}</p>
                <p className="mt-1 text-slate-700">Chức danh: {selected.before.title}</p>
                <p className="mt-1 text-slate-600">Quản lý: {selected.before.manager}</p>
              </div>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 text-xs">
                <p className="mb-2 flex items-center gap-1 font-bold uppercase tracking-wider text-indigo-700">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sau thay đổi ({selected.effectiveLabel})</span>
                </p>
                <p className="font-bold text-indigo-950">{selected.after.dept}</p>
                <p className="mt-1 font-semibold text-slate-900">Chức danh: {selected.after.title}</p>
                <p className="mt-1 text-slate-700">Quản lý mới: {selected.after.manager}</p>
              </div>
            </div>

            {selected.decisionReason && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">
                <strong>Lý do từ chối:</strong> {selected.decisionReason}
              </div>
            )}

            {selected.status === 'proposed' && role.canApproveTransfer && (
              <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                {selected.retroactive && (
                  <label className="block text-xs font-semibold text-amber-950">
                    Bắt buộc ghi nhận đối soát hồi tố (lịch làm việc, công/lương liên quan) *
                    <input
                      value={reconNote}
                      onChange={(e) => setReconNote(e.target.value)}
                      placeholder="VD: Đã đối soát Timesheets tháng 11, không lệch ca công bố..."
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-amber-300 bg-white px-3 text-slate-900"
                    />
                  </label>
                )}
                <div className="flex flex-wrap justify-end gap-2">
                  <button type="button" onClick={() => setRejectOpen(true)} className="min-h-[38px] cursor-pointer rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100">
                    Từ chối đề nghị
                  </button>
                  <button type="button" onClick={() => approveMovement(selected)} className="min-h-[38px] cursor-pointer rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700">
                    <CheckCircle2 className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                    Phê duyệt biến động
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <ConfirmDialog open={rejectOpen} onClose={() => setRejectOpen(false)} titleId="mov-reject-title" title="Từ chối đề nghị điều chuyển">
        <p className="mt-1 text-xs text-slate-600">Phân công hiện hành được giữ nguyên; bản đề nghị gốc lưu lại kèm lý do.</p>
        <textarea
          rows={3}
          value={rejectReason}
          onChange={(e) => setRejectReason(e.target.value)}
          placeholder="Nhập lý do từ chối..."
          className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
        />
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" onClick={() => setRejectOpen(false)} className="hr-btn-secondary text-xs">Hủy</button>
          <button type="button" onClick={rejectMovement} className="inline-flex min-h-[40px] cursor-pointer items-center rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700">
            Xác nhận từ chối
          </button>
        </div>
      </ConfirmDialog>
    </div>
  );
}
