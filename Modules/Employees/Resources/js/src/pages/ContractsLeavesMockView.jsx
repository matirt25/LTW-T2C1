import React, { useMemo, useState } from 'react';
import { FileCheck2, FilePlus2, ShieldCheck, CalendarDays, AlertTriangle, RotateCcw } from 'lucide-react';
import { RoleNoticeBanner, StatusPill } from '../components/SharedUI';

export function ContractsMockView({ role, contracts, setContracts, onLogAudit, onNotify }) {
  const visible = useMemo(() => {
    if (role.id === 'employee') {
      return contracts.filter((c) => c.empCode === 'EMP-2026-002' && !['draft', 'pending_approval', 'rejected'].includes(c.status));
    }
    return contracts;
  }, [contracts, role]);

  const [selectedId, setSelectedId] = useState(visible[0]?.id);
  const selected = visible.find((c) => c.id === selectedId) || visible[0] || null;

  const renewContract = (orig) => {
    const renewed = {
      id: `ctr-ren-${Date.now()}`,
      empCode: orig.empCode,
      empName: orig.empName,
      type: 'INDEFINITE',
      template: 'HDLD-KTH-2026',
      versionNo: orig.versionNo + 1,
      validFrom: '01/02/2027',
      validTo: 'Không thời hạn',
      status: 'pending_signature',
      expiringSoon: false,
      signatures: '0/2 (Chờ ký bản gia hạn)',
      sha256: 'Chưa phát sinh — tệp PDF Bản ' + orig.versionNo + ' giữ nguyên bất biến',
      terms: `Gia hạn kế tiếp từ Bản ${orig.versionNo} (${orig.validFrom} – ${orig.validTo}). Không ghi đè checksum bản gốc (${orig.sha256}).`,
      handoff: 'Sign (pending signature)',
    };
    setContracts((prev) => [renewed, ...prev]);
    setSelectedId(renewed.id);
    onLogAudit('contract.renewed', `${orig.empCode} · Bản ${renewed.versionNo}`, `Tạo phiên bản gia hạn mới; tệp ký gốc ${orig.sha256} giữ nguyên bất biến`);
    onNotify(`Đã tạo Bản ${renewed.versionNo} gia hạn cho ${orig.empName}. Bản ký gốc Bản ${orig.versionNo} vẫn được giữ nguyên vẹn.`);
  };

  return (
    <div className="space-y-4">
      <RoleNoticeBanner role={role} />
      <header className="hr-hero !border-t-amber-600 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">Quản lý hợp đồng</span>
          <h2 className="mt-1.5 text-xl font-extrabold text-slate-900">Hợp đồng lao động &amp; Gia hạn phiên bản</h2>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="hr-card overflow-hidden lg:col-span-5">
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Hợp đồng trong phạm vi ({visible.length})
          </div>
          <ul className="divide-y divide-slate-100">
            {visible.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(c.id)}
                  className={`flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                    selected?.id === c.id ? 'bg-indigo-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {c.empName} <span className="hr-mono text-xs text-indigo-700">· Bản {c.versionNo}</span>
                    </p>
                    <p className="hr-mono text-[11px] text-slate-500">{c.validFrom} – {c.validTo}</p>
                    {c.expiringSoon && (
                      <span className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">Nhắc sắp hết hạn ≤ 30 ngày</span>
                    )}
                  </div>
                  <StatusPill tone={c.status === 'active' ? 'emerald' : c.status === 'pending_signature' ? 'indigo' : 'amber'}>
                    {c.status === 'active' ? 'Có hiệu lực' : c.status === 'pending_signature' ? 'Chờ ký' : 'Đang xét duyệt'}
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
                <p className="hr-mono text-xs font-bold text-indigo-700">{selected.empCode} · {selected.template} · Bản {selected.versionNo}</p>
                <h3 className="text-lg font-extrabold text-slate-900">{selected.empName} — {selected.type}</h3>
                <p className="hr-mono text-xs text-slate-600">Hiệu lực: {selected.validFrom} – {selected.validTo}</p>
              </div>
              {selected.status === 'active' && role.canManageContract && (
                <button type="button" onClick={() => renewContract(selected)} className="hr-btn-accent text-xs">
                  <FilePlus2 className="h-4 w-4" aria-hidden="true" />
                  <span>Gia hạn (tạo Bản {selected.versionNo + 1})</span>
                </button>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-800">
              {selected.terms}
            </div>

            <dl className="grid gap-3 text-xs sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3">
                <dt className="flex items-center gap-1 font-bold text-emerald-900"><FileCheck2 className="h-3.5 w-3.5" /> Trạng thái chữ ký</dt>
                <dd className="mt-1 font-semibold text-slate-900">{selected.signatures}</dd>
              </div>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3">
                <dt className="flex items-center gap-1 font-bold text-indigo-900"><ShieldCheck className="h-3.5 w-3.5" /> Mã xác thực toàn vẹn PDF (SHA-256)</dt>
                <dd className="hr-mono mt-1 text-[11px] font-bold text-slate-900">{selected.sha256}</dd>
              </div>
            </dl>
            <p className="text-xs text-slate-500">
              Đồng bộ ngoài module: <strong className="hr-mono text-indigo-700">{selected.handoff}</strong> (chỉ truyền tham chiếu logic, không gửi tệp PDF thô trong event).
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function LeavesMockView({ role, leaves, setLeaves, onLogAudit, onNotify }) {
  const [balanceDays, setBalanceDays] = useState(12);
  const [ledger, setLedger] = useState([
    { id: 'tx-0', date: '01/01/2026', label: 'Cấp quỹ phép năm 2026', delta: '+12 ngày phép', key: 'grant:2026' },
  ]);
  const [processedKeys, setProcessedKeys] = useState(() => new Set());

  const approveLeave = (lv) => {
    const key = `leave:${lv.id}:approve`;
    if (processedKeys.has(key)) {
      onNotify(`Đơn nghỉ phép này đã được phê duyệt trước đó — hệ thống giữ nguyên số dư, không trừ phép lần hai.`);
      return;
    }
    setBalanceDays((d) => Math.max(0, d - lv.days));
    setProcessedKeys((prev) => new Set(prev).add(key));
    setLedger((prev) => [
      { id: `tx-${Date.now()}`, date: '29/12/2026', label: `Trừ phép đơn ${lv.empCode} (${lv.period})`, delta: `-${lv.days} ngày phép`, key },
      ...prev,
    ]);
    setLeaves((prev) =>
      prev.map((x) =>
        x.id === lv.id
          ? { ...x, status: 'approved', version: x.version + 1, planningEvent: 'employee.availability.changed (dispatched)' }
          : x
      )
    );
    onLogAudit('leave.approved', `${lv.empCode} (${lv.period})`, `pending_approval → approved · debit ${lv.days} ngày · notify Planning`);
    onNotify(`Đã duyệt đơn nghỉ ${lv.period}, trừ đúng ${lv.days} ngày phép và cập nhật lịch khả dụng Planning!`);
  };

  const refundLeave = (lv) => {
    setBalanceDays((d) => d + lv.days);
    setLedger((prev) => [
      { id: `tx-${Date.now()}`, date: '29/12/2026', label: `Hoàn phép sau đối soát hủy (${lv.period})`, delta: `+${lv.days} ngày phép`, key: `leave:${lv.id}:refund` },
      ...prev,
    ]);
    setLeaves((prev) =>
      prev.map((x) =>
        x.id === lv.id
          ? { ...x, status: 'cancelled', version: x.version + 1, planningEvent: 'employee.availability.changed (leave_cancelled)' }
          : x
      )
    );
    onLogAudit('leave.refunded', `${lv.empCode} (${lv.period})`, `approved → cancelled · hoàn +${lv.days} ngày phép`);
    onNotify(`Đã đối soát hủy đơn và hoàn lại ${lv.days} ngày phép vào sổ cái.`);
  };

  return (
    <div className="space-y-4">
      <RoleNoticeBanner role={role} />
      <header className="hr-hero !border-t-emerald-600 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900">Quản lý nghỉ phép</span>
          <h2 className="mt-1.5 text-xl font-extrabold text-slate-900">Nghỉ phép, Quỹ phép năm &amp; Lịch khả dụng</h2>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-500 to-teal-600 px-4 py-2.5 text-right text-white shadow-sm">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-100">Số dư quỹ phép năm (Nguyễn Thảo Vy)</span>
          <span className="hr-mono text-xl font-extrabold">{balanceDays} ngày phép</span>
        </div>
      </header>

      {/* Team Availability Strip */}
      <section className="hr-card p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600">
            <CalendarDays className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            <span>Lịch khả dụng nguồn lực tuần 05/01 – 12/01/2027 (Đồng bộ Planning)</span>
          </h3>
          <span className="text-[11px] text-slate-500">Ca đã công bố không bị xóa tự động khi giao ca</span>
        </div>
        <div className="grid grid-cols-6 gap-2 text-center text-xs">
          {[
            { day: 'T2 · 05/01', state: leaves[0]?.status === 'approved' ? 'leave' : 'conflict' },
            { day: 'T3 · 06/01', state: leaves[0]?.status === 'approved' ? 'leave' : 'conflict' },
            { day: 'T4 · 07/01', state: 'avail' },
            { day: 'T5 · 08/01', state: 'avail' },
            { day: 'T6 · 09/01', state: 'avail' },
            { day: 'T2 · 12/01', state: leaves[1]?.status === 'approved' ? 'leave' : 'avail' },
          ].map((slot) => (
            <div
              key={slot.day}
              className={`rounded-xl border p-2.5 ${
                slot.state === 'leave'
                  ? 'border-rose-200 bg-rose-50 text-rose-900'
                  : slot.state === 'conflict'
                  ? 'border-amber-300 bg-amber-50 text-amber-950'
                  : 'border-emerald-200 bg-emerald-50/60 text-emerald-900'
              }`}
            >
              <p className="hr-mono text-[11px] font-bold">{slot.day}</p>
              <p className="mt-1 text-[11px] font-semibold">
                {slot.state === 'leave' ? 'Nghỉ đã duyệt' : slot.state === 'conflict' ? 'Giao ca công bố' : 'Khả dụng 100%'}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          {leaves.map((lv) => (
            <article key={lv.id} className="hr-card space-y-3 p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="hr-mono text-xs font-bold text-indigo-700">{lv.empCode} · {lv.typeLabel} · v{lv.version}</p>
                  <h3 className="text-base font-extrabold text-slate-900">{lv.empName} · {lv.period} ({lv.days} ngày phép)</h3>
                </div>
                <StatusPill tone={lv.status === 'approved' ? 'emerald' : lv.status === 'cancelled' ? 'slate' : 'amber'}>
                  {lv.status === 'approved' ? 'Đã duyệt' : lv.status === 'cancelled' ? 'Đã hủy & hoàn phép' : 'Đang xét duyệt'}
                </StatusPill>
              </div>
              <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700">{lv.reason}</p>
              {lv.shiftConflict && (
                <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-950">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  <span><strong>Cảnh báo giao ca đã công bố:</strong> Hệ thống giữ nguyên ca gốc và phát sự kiện đối soát sang phân hệ Planning sau commit.</span>
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
                <span className="hr-mono text-slate-500">Planning: {lv.planningEvent}</span>
                <div className="flex gap-2">
                  {lv.status === 'pending_approval' && role.canApproveLeave && (
                    <button type="button" onClick={() => approveLeave(lv)} className="min-h-[36px] cursor-pointer rounded-lg bg-emerald-600 px-3.5 py-1 text-xs font-semibold text-white hover:bg-emerald-700">
                      Phê duyệt &amp; Trừ {lv.days} ngày
                    </button>
                  )}
                  {lv.status === 'approved' && role.canApproveLeave && (
                    <>
                      <button type="button" onClick={() => approveLeave(lv)} className="hr-btn-secondary min-h-[36px] px-3 py-1 text-xs">
                        Kiểm tra duyệt lặp
                      </button>
                      <button type="button" onClick={() => refundLeave(lv)} className="min-h-[36px] cursor-pointer rounded-lg border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800 hover:bg-rose-100">
                        <RotateCcw className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                        Đối soát hủy &amp; Hoàn phép
                      </button>
                    </>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="hr-card p-5 lg:col-span-5">
          <h3 className="text-sm font-extrabold text-slate-900">Sổ cái biến động phép</h3>
          <ul className="mt-4 divide-y divide-slate-100 text-xs">
            {ledger.map((tx) => (
              <li key={tx.id} className="flex items-start justify-between gap-2 py-2.5">
                <div>
                  <p className="font-semibold text-slate-900">{tx.label}</p>
                  <p className="hr-mono text-[10px] text-slate-400">{tx.date} · {tx.key}</p>
                </div>
                <span className={`hr-mono font-extrabold ${tx.delta.startsWith('-') ? 'text-rose-700' : 'text-emerald-700'}`}>
                  {tx.delta}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
