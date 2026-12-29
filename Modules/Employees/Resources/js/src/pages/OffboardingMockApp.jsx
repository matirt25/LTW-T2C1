import React, { useMemo, useRef, useState } from 'react';
import { Lock, RotateCcw, ShieldAlert, CheckCircle2, RefreshCw } from 'lucide-react';
import { ConfirmDialog, DisclosureBanner } from '../components/SharedUI';

const PRESETS = {
  khoi: {
    initials: 'LK',
    code: 'EMP-2026-003',
    version: 2,
    name: 'Lê Minh Khôi',
    meta: 'Kỹ sư Hệ thống & Nền tảng · Phòng Kỹ thuật Phần mềm · Mốc chấm dứt quyền: 31/01/2027 17:00 (+07:00)',
    revoked: false,
    work: [
      { id: 'w1', title: 'Bàn giao tài liệu vận hành ERP.Core', assignee: 'Trần Quốc Bảo (Quản lý trực tiếp)', done: true, ref: 'DOC-HO-2027-01' },
      { id: 'w2', title: 'Chuyển quyền phụ trách 2 nhiệm vụ dự án mở', assignee: 'Nguyễn Thảo Vy (Phòng Kỹ thuật)', done: false, ref: 'TASK-HO-2027-04' },
    ],
    assets: [
      { code: 'AST-LAP-019', name: 'Laptop doanh nghiệp Dell Latitude', returned: true, note: 'Biên bản #BB-019 (IT xác nhận)' },
      { code: 'AST-CARD-088', name: 'Thẻ từ ra vào tòa nhà', returned: false, note: 'Đang theo dõi đối soát — không làm chậm mốc thu hồi quyền truy cập' },
    ],
    handoffs: [
      { id: 'h1', target: 'identity_access', title: 'Thu hồi phiên ERP.Core & quyền access Employees', eventType: 'employee.offboarding.revoke', key: 'offboard:003:revoke', status: 'pending' },
      { id: 'h2', target: 'planning', title: 'Ngừng khả dụng nguồn lực trên phân hệ Planning', eventType: 'employee.availability.changed', key: 'offboard:003:plan', status: 'pending' },
    ],
    audits: [
      { action: 'offboarding.opened', v: 1, detail: 'Khởi tạo hồ sơ nghỉ việc theo QĐ #QD-2027-NV-05 · HR Specialist' },
      { action: 'handover.work.confirmed', v: 2, detail: 'Trần Quốc Bảo xác nhận tiếp nhận tài liệu vận hành ERP.Core' },
    ],
  },
  ha: {
    initials: 'PH',
    code: 'EMP-2026-004',
    version: 4,
    name: 'Phạm Thu Hà',
    meta: 'Chuyên viên Tuyển dụng & Đào tạo · Phòng Nhân sự · Mốc chấm dứt quyền: 15/02/2027 17:00 (+07:00)',
    revoked: false,
    work: [
      { id: 'w1', title: 'Bàn giao danh mục hồ sơ ứng viên & hợp đồng', assignee: 'Trần Quốc Bảo (Quản lý trực tiếp)', done: true, ref: 'DOC-HO-2027-11' },
      { id: 'w2', title: 'Đối soát tạm ứng công tác', assignee: 'Phòng Kế toán (Accounting)', done: true, ref: 'FIN-HO-2027-02' },
    ],
    assets: [
      { code: 'AST-LAP-007', name: 'MacBook Air M2 công ty', returned: true, note: 'Biên bản #BB-031' },
      { code: 'AST-SIM-012', name: 'SIM hotline doanh nghiệp', returned: true, note: 'Biên bản #BB-032' },
    ],
    handoffs: [
      { id: 'h1', target: 'identity_access', title: 'Thu hồi phiên ERP.Core & quyền access Employees', eventType: 'employee.offboarding.revoke', key: 'offboard:004:revoke', status: 'pending' },
      { id: 'h2', target: 'planning', title: 'Ngừng khả dụng nguồn lực trên phân hệ Planning', eventType: 'employee.availability.changed', key: 'offboard:004:plan', status: 'pending' },
    ],
    audits: [
      { action: 'offboarding.opened', v: 1, detail: 'Khởi tạo hồ sơ nghỉ việc theo đơn tự nguyện #NV-2027-18' },
      { action: 'handover.all_items.verified', v: 4, detail: 'Hoàn tất 100% bàn giao công việc & tài sản trước ngày nghỉ' },
    ],
  },
};

const STEPS = ['Quyết định nghỉ', 'Lập danh mục', 'Xác nhận bàn giao', 'Thu hồi quyền', 'Lưu trữ bất biến'];

export default function OffboardingMockApp({ initialContext = {} }) {
  const [presetKey, setPresetKey] = useState('khoi');
  const [state, setState] = useState(() => structuredClone(PRESETS.khoi));
  const [activeTab, setActiveTab] = useState('work');
  const [toast, setToast] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const tabRefs = useRef([]);

  const tabs = [
    { id: 'work', label: 'Công việc & Nhiệm vụ' },
    { id: 'assets', label: 'Tài sản thu hồi' },
    { id: 'access', label: 'Thu hồi quyền & Đồng bộ' },
    { id: 'audit', label: 'Nhật ký hoạt động' },
  ];

  const stats = useMemo(() => {
    const workDone = state.work.filter((x) => x.done).length;
    const assetDone = state.assets.filter((x) => x.returned).length;
    const total = state.work.length + state.assets.length;
    const done = workDone + assetDone;
    const unreturned = state.assets.length - assetDone;
    const currentStep = state.revoked
      ? (unreturned === 0 && workDone === state.work.length ? 5 : 4)
      : (done === total ? 4 : 3);
    const pct = state.revoked
      ? (currentStep === 5 ? 100 : 85)
      : Math.round(30 + (done / total) * 45);
    return { workDone, assetDone, total, done, unreturned, currentStep, pct };
  }, [state]);

  const switchPreset = (key) => {
    setPresetKey(key);
    setState(structuredClone(PRESETS[key]));
    setToast('');
  };

  const resetPreset = () => {
    setState(structuredClone(PRESETS[presetKey]));
    setToast('Đã khôi phục dữ liệu hồ sơ về trạng thái ban đầu.');
  };

  const confirmWorkItem = (idx) => {
    setState((prev) => {
      if (!prev.work[idx] || prev.work[idx].done) return prev;
      const next = structuredClone(prev);
      next.work[idx].done = true;
      next.version += 1;
      next.audits.push({
        action: 'handover.work.confirmed',
        v: next.version,
        detail: `Xác nhận tiếp nhận "${next.work[idx].title}" (${next.work[idx].ref})`,
      });
      return next;
    });
    setToast(`Đã xác nhận tiếp nhận hạng mục "${state.work[idx].title}".`);
  };

  const toggleAsset = (idx) => {
    const item = state.assets[idx];
    if (!item) return;
    setState((prev) => {
      const next = structuredClone(prev);
      next.assets[idx].returned = !next.assets[idx].returned;
      next.version += 1;
      next.audits.push({
        action: next.assets[idx].returned ? 'handover.asset.returned' : 'handover.asset.flagged_unreturned',
        v: next.version,
        detail: `${next.assets[idx].code} (${next.assets[idx].name}) → ${next.assets[idx].returned ? 'Đã hoàn trả' : 'Đánh dấu chưa hoàn trả'}`,
      });
      return next;
    });
    setToast(`Cập nhật đối soát tài sản ${item.code}.`);
  };

  const simulate503 = () => {
    setState((prev) => {
      const next = structuredClone(prev);
      next.handoffs[0].status = 'failed';
      next.version += 1;
      next.audits.push({
        action: 'access.revoke.handoff_failed',
        v: next.version,
        detail: 'Dịch vụ định danh trả lỗi 503 → giữ trạng thái thất bại để thử lại an toàn, không báo thành công giả.',
      });
      return next;
    });
    setToast('Đã mô phỏng lỗi kết nối 503 trên kênh đồng bộ thu hồi quyền.');
  };

  const retryHandoff = () => {
    setState((prev) => {
      const next = structuredClone(prev);
      next.handoffs.forEach((h) => { h.status = 'confirmed'; });
      next.version += 1;
      next.audits.push({
        action: 'access.revoke.retried_idempotent',
        v: next.version,
        detail: 'Thử lại đồng bộ thành công với cùng mã yêu cầu — không phát sinh bản ghi trùng.',
      });
      return next;
    });
    setToast('Thử lại đồng bộ thu hồi quyền thành công (không phát sinh bản ghi trùng).');
  };

  const confirmRevoke = () => {
    setState((prev) => {
      const next = structuredClone(prev);
      next.revoked = true;
      next.handoffs.forEach((h) => { h.status = 'confirmed'; });
      next.version += 1;
      const unret = next.assets.filter((a) => !a.returned).length;
      next.audits.push({
        action: 'access.revoked_at_cutoff',
        v: next.version,
        detail: unret > 0
          ? `Thu hồi quyền đúng mốc hiệu lực dù còn ${unret} tài sản đang đối soát. Toàn bộ lịch sử nhân sự được bảo toàn.`
          : 'Thu hồi quyền đúng mốc hiệu lực và chuyển hồ sơ sang lưu trữ bất biến.',
      });
      return next;
    });
    setDialogOpen(false);
    setToast('Đã gửi yêu cầu thu hồi quyền đúng mốc hiệu lực và bảo toàn lịch sử hồ sơ.');
  };

  const handleTabKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') nextIdx = 0;
    if (e.key === 'End') nextIdx = tabs.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTab(tabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="space-y-5">
      <header className="hr-hero !border-t-rose-600">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex items-start gap-4">
            <span className="hr-avatar hr-avatar-rose h-14 w-14 rounded-2xl text-base" aria-hidden="true">{state.initials}</span>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="hr-mono rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-800">
                  {state.code} · v{state.version}
                </span>
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                  state.revoked
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-amber-200 bg-amber-50 text-amber-900'
                }`}>
                  {state.revoked
                    ? (stats.unreturned > 0 ? `Đã thu hồi quyền đúng mốc · Còn ${stats.unreturned} tài sản đối soát` : 'Đã đóng hồ sơ & thu hồi quyền hoàn tất')
                    : (stats.unreturned > 0 ? `Đang bàn giao · Còn ${stats.unreturned} tài sản chưa trả` : 'Đã đủ bàn giao · Chờ thu hồi quyền')}
                </span>
                {initialContext.actorName && (
                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                    Người xử lý: {initialContext.actorName}
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">{state.name} — Nghỉ việc &amp; Bàn giao</h1>
              <p className="text-sm text-slate-600">{state.meta}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="off-case-select" className="sr-only">Chọn hồ sơ nghỉ việc</label>
            <select
              id="off-case-select"
              value={presetKey}
              onChange={(e) => switchPreset(e.target.value)}
              className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm"
            >
              <option value="khoi">Lê Minh Khôi (Còn tồn thẻ ra vào)</option>
              <option value="ha">Phạm Thu Hà (Đã bàn giao đủ hạng mục)</option>
            </select>
            <button type="button" onClick={resetPreset} className="hr-btn-secondary text-xs">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Đặt lại</span>
            </button>
            <button
              type="button"
              disabled={state.revoked}
              onClick={() => setDialogOpen(true)}
              className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-700 ${state.revoked ? 'cursor-not-allowed opacity-60' : ''}`}
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>{state.revoked ? 'Đã thu hồi quyền truy cập' : 'Thu hồi quyền đúng mốc'}</span>
            </button>
          </div>
        </div>

        <div className="mt-5 border-t border-slate-200/80 pt-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-500">Tiến độ quy trình nghỉ việc</span>
            <span className="hr-mono font-bold text-indigo-700">Bàn giao {stats.done}/{stats.total} hạng mục · Bước {stats.currentStep}/5</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80" aria-hidden="true">
            <div className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 transition-all duration-300" style={{ width: `${stats.pct}%` }} />
          </div>
          <nav aria-label="Tiến độ quy trình nghỉ việc" className="mt-3">
            <ol className="grid gap-2 sm:grid-cols-5">
              {STEPS.map((label, idx) => {
                const num = idx + 1;
                const done = num < stats.currentStep || (stats.currentStep === 5 && num === 5);
                const active = num === stats.currentStep && !done;
                return (
                  <li
                    key={label}
                    aria-current={active ? 'step' : undefined}
                    className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold ${
                      done ? 'bg-emerald-50/70 text-slate-900' : active ? 'bg-indigo-50 text-indigo-950 ring-1 ring-indigo-200' : 'bg-white/70 text-slate-500'
                    }`}
                  >
                    <span className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                      done ? 'bg-emerald-600 text-white' : active ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {done ? '✓' : num}
                    </span>
                    <span>{label}</span>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </header>

      {toast && (
        <div role="status" aria-live="polite" aria-atomic="true" className="flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-xs font-semibold text-indigo-950 shadow-sm">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      <div className="hr-card overflow-hidden">
        <div role="tablist" aria-label="Danh mục bàn giao nghỉ việc" className="hr-tablist bg-slate-50/70 px-4 pt-2">
          {tabs.map((tab, idx) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => { tabRefs.current[idx] = el; }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className="hr-tab"
              >
                <span>{tab.label}</span>
                {tab.id === 'work' && (
                  <span className="hr-mono ml-1.5 rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] text-indigo-800">{stats.workDone}/{state.work.length}</span>
                )}
                {tab.id === 'assets' && (
                  <span className="hr-mono ml-1.5 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] text-amber-900">{stats.assetDone}/{state.assets.length}</span>
                )}
                {tab.id === 'audit' && (
                  <span className="hr-mono ml-1.5 rounded-full bg-slate-200 px-2 py-0.5 text-[11px] text-slate-700">{state.audits.length}</span>
                )}
              </button>
            );
          })}
        </div>

        {activeTab === 'work' && (
          <div role="tabpanel" aria-labelledby="tab-work" tabIndex={0} className="p-5">
            <div className="hr-table-region border-0 shadow-none" tabIndex={0} role="region" aria-labelledby="work-handover-caption">
              <table className="min-w-full border-separate border-spacing-0 text-sm">
                <caption id="work-handover-caption" className="sr-only">Danh sách bàn giao công việc</caption>
                <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th scope="col" className="border-b border-slate-200 px-4 py-3">Hạng mục bàn giao</th>
                    <th scope="col" className="border-b border-slate-200 px-4 py-3">Người tiếp nhận</th>
                    <th scope="col" className="border-b border-slate-200 px-4 py-3">Trạng thái</th>
                    <th scope="col" className="border-b border-slate-200 px-4 py-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {state.work.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-slate-50/80">
                      <th scope="row" className="px-4 py-3.5 text-left font-semibold text-slate-900">
                        {item.title}
                        <div className="hr-mono text-[11px] font-normal text-slate-500">{item.ref}</div>
                      </th>
                      <td className="px-4 py-3.5 text-slate-700">{item.assignee}</td>
                      <td className="px-4 py-3.5">
                        {item.done ? (
                          <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">Đã xác nhận</span>
                        ) : (
                          <span className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900">Chờ người nhận xác nhận</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {item.done ? (
                          <span className="text-xs font-medium text-slate-400">Hoàn tất</span>
                        ) : (
                          <button type="button" onClick={() => confirmWorkItem(idx)} className="hr-btn-primary min-h-[34px] px-3 py-1 text-xs">
                            Xác nhận tiếp nhận
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'assets' && (
          <div role="tabpanel" aria-labelledby="tab-assets" tabIndex={0} className="space-y-3 p-5">
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-2.5 text-xs text-rose-950">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
              <span><strong>Quy định bảo mật:</strong> Dù còn tài sản chưa hoàn trả, hệ thống vẫn thực hiện thu hồi quyền truy cập đúng mốc hiệu lực và tách riêng biên bản đối soát tài sản.</span>
            </div>
            <div className="hr-table-region border-0 shadow-none" tabIndex={0} role="region" aria-labelledby="asset-handover-caption">
              <table className="min-w-full border-separate border-spacing-0 text-sm">
                <caption id="asset-handover-caption" className="sr-only">Danh sách tài sản cần hoàn trả</caption>
                <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th scope="col" className="border-b border-slate-200 px-4 py-3">Mã tài sản</th>
                    <th scope="col" className="border-b border-slate-200 px-4 py-3">Tên tài sản</th>
                    <th scope="col" className="border-b border-slate-200 px-4 py-3">Tình trạng</th>
                    <th scope="col" className="border-b border-slate-200 px-4 py-3 text-right">Cập nhật</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {state.assets.map((item, idx) => (
                    <tr key={item.code} className="hover:bg-slate-50/80">
                      <th scope="row" className="hr-mono px-4 py-3.5 text-left text-xs font-bold text-slate-900">{item.code}</th>
                      <td className="px-4 py-3.5 font-medium text-slate-800">
                        {item.name}
                        <div className="text-xs font-normal text-slate-500">{item.note}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        {item.returned ? (
                          <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">Đã hoàn trả</span>
                        ) : (
                          <span className="inline-flex rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-800">Chưa hoàn trả</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button type="button" onClick={() => toggleAsset(idx)} className="hr-btn-secondary min-h-[34px] px-3 py-1 text-xs">
                          {item.returned ? 'Đánh dấu chưa trả' : 'Ghi nhận hoàn trả'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'access' && (
          <div role="tabpanel" aria-labelledby="tab-access" tabIndex={0} className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div className="text-xs text-slate-700">
                <strong>Đồng bộ liên phân hệ:</strong> Theo dõi trạng thái thu hồi tài khoản ERP.Core và ngừng lịch làm việc; hỗ trợ thử lại an toàn khi dịch vụ gián đoạn.
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={simulate503} className="hr-btn-secondary text-xs">Kiểm tra lỗi kết nối (503)</button>
                <button type="button" onClick={retryHandoff} className="hr-btn-primary text-xs">
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Thử lại đồng bộ</span>
                </button>
              </div>
            </div>
            <ul className="divide-y divide-slate-100 text-sm">
              {state.handoffs.map((h) => (
                <li key={h.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                  <div>
                    <p className="font-bold text-slate-900">{h.title}</p>
                    <p className="hr-mono text-xs text-slate-500">
                      {h.target} · {h.eventType} · {h.key} · v{state.version}
                    </p>
                  </div>
                  {h.status === 'confirmed' ? (
                    <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">Đã đồng bộ đúng mốc</span>
                  ) : h.status === 'failed' ? (
                    <span className="inline-flex rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-800">Lỗi kết nối · Có thể thử lại</span>
                  ) : (
                    <span className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900">Chờ đến mốc hiệu lực</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'audit' && (
          <div role="tabpanel" aria-labelledby="tab-audit" tabIndex={0} className="p-5">
            <ol className="space-y-3.5 text-xs">
              {[...state.audits].reverse().map((a, idx) => (
                <li key={`${a.action}-${a.v}-${idx}`} className="border-l-2 border-indigo-400 pl-3.5">
                  <p className="font-bold text-slate-900">
                    {a.action} <span className="hr-mono font-normal text-slate-500">(v{a.v})</span>
                  </p>
                  <p className="text-slate-600">{a.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        titleId="mock-revoke-title"
        title="Xác nhận thu hồi quyền truy cập đúng mốc"
      >
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {stats.unreturned > 0
            ? `Nhân viên ${state.name} vẫn còn ${stats.unreturned} tài sản chưa hoàn trả. Hệ thống vẫn tiến hành thu hồi quyền truy cập đúng mốc đã duyệt và tách riêng biên bản đối soát tài sản, đồng thời giữ nguyên toàn bộ lịch sử công tác.`
            : `Xác nhận thu hồi quyền truy cập ERP.Core cho ${state.name} đúng mốc hiệu lực và chuyển hồ sơ sang lưu trữ bất biến.`}
        </p>
        <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
          Chế độ dữ liệu xem trước — thay đổi chỉ lưu tạm trên phiên trình duyệt hiện tại.
        </p>
        <div className="mt-5 flex justify-end gap-2.5">
          <button type="button" autoFocus onClick={() => setDialogOpen(false)} className="hr-btn-secondary">Hủy bỏ</button>
          <button type="button" onClick={confirmRevoke} className="inline-flex min-h-[42px] cursor-pointer items-center rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700">
            Xác nhận thu hồi quyền
          </button>
        </div>
      </ConfirmDialog>
    </div>
  );
}
