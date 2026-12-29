import React, { useMemo, useState } from 'react';
import {
  UserPlus, Search, ShieldCheck, Lock, CheckCircle2, FileText, CopyCheck, AlertTriangle,
} from 'lucide-react';
import { ConfirmDialog, RoleNoticeBanner, StatusPill } from '../components/SharedUI';

export default function OnboardingMockView({ role, employees, setEmployees, onLogAudit, onNotify }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedId, setSelectedId] = useState(employees[3]?.id || employees[0]?.id);
  const [createOpen, setCreateOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [idempotencyNotice, setIdempotencyNotice] = useState('');

  // Create form state
  const [newCode, setNewCode] = useState('EMP-2027-006');
  const [newName, setNewName] = useState('Võ Minh Nhật');
  const [newEmail, setNewEmail] = useState('nhat.vo@erp-demo.test');
  const [newDept, setNewDept] = useState('Phòng Kỹ thuật Phần mềm');
  const [newTitle, setNewTitle] = useState('Kỹ sư Frontend React');
  const [idemKey, setIdemKey] = useState('req-onb-2027-006');
  const [submittedKeys, setSubmittedKeys] = useState(() => new Set());

  const scopedEmployees = useMemo(() => {
    return employees.filter((e) => {
      if (role.id === 'employee' && !e.isSelf) return false;
      if (role.id === 'ai_delegate' && !e.resume?.consent) return false;
      if (statusFilter && e.status !== statusFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          e.fullName.toLowerCase().includes(q) ||
          e.code.toLowerCase().includes(q) ||
          e.department.toLowerCase().includes(q) ||
          e.jobTitle.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [employees, role, statusFilter, query]);

  const selected = useMemo(
    () => scopedEmployees.find((e) => e.id === selectedId) || scopedEmployees[0] || null,
    [scopedEmployees, selectedId]
  );

  const canSeeSelectedPii = selected
    ? role.id === 'hr' || (role.id === 'employee' && selected.isSelf)
    : false;

  const toggleChecklist = (empId, code) => {
    if (!role.canCreateOnboarding) return;
    setEmployees((prev) =>
      prev.map((e) => {
        if (e.id !== empId || e.status === 'active') return e;
        return {
          ...e,
          version: e.version + 1,
          checklist: e.checklist.map((c) => (c.code === code ? { ...c, done: !c.done } : c)),
        };
      })
    );
    onNotify(`Đã cập nhật mục checklist ${code} cho hồ sơ.`);
  };

  const toggleResumeConsent = (empId) => {
    setEmployees((prev) =>
      prev.map((e) =>
        e.id === empId
          ? { ...e, resume: { ...e.resume, consent: !e.resume.consent, updatedAt: '29/12/2026' } }
          : e
      )
    );
    onLogAudit('document.consent.updated', selected?.code || empId, 'Cập nhật ai_processing_consent trên CV nguồn');
    onNotify('Đã cập nhật trạng thái đồng ý (Consent AI) trên tài liệu CV.');
  };

  const submitForApproval = (emp) => {
    const missing = emp.checklist.filter((c) => !c.done);
    if (missing.length > 0) {
      onNotify(`Không thể trình duyệt: còn thiếu ${missing.length} mục thủ tục bắt buộc.`);
      return;
    }
    setEmployees((prev) =>
      prev.map((e) => (e.id === emp.id ? { ...e, stage: 'pending_approval', version: e.version + 1 } : e))
    );
    onLogAudit('onboarding.submitted', `${emp.code} (v${emp.version + 1})`, 'draft → pending_approval');
    onNotify(`Đã trình hồ sơ ${emp.code} cho Quản lý xác nhận.`);
  };

  const approveOnboarding = (emp) => {
    setEmployees((prev) =>
      prev.map((e) =>
        e.id === emp.id
          ? { ...e, status: 'active', stage: 'approved', accessHandoff: 'pending', version: e.version + 1 }
          : e
      )
    );
    onLogAudit('onboarding.activated', `${emp.code} (v${emp.version + 1})`, 'pending_onboarding → active · queued access handoff');
    onNotify(`Đã kích hoạt hồ sơ ${emp.code} và đẩy sự kiện bàn giao cấp quyền (pending).`);
  };

  const rejectOnboarding = () => {
    if (!selected) return;
    const reason = rejectReason.trim() || 'Cần bổ sung bản đối chiếu giấy tờ định danh';
    setEmployees((prev) =>
      prev.map((e) =>
        e.id === selected.id ? { ...e, stage: 'rejected', rejectionReason: reason, version: e.version + 1 } : e
      )
    );
    onLogAudit('onboarding.rejected', `${selected.code} (v${selected.version + 1})`, `pending_approval → rejected (${reason})`);
    setRejectOpen(false);
    setRejectReason('');
    onNotify(`Đã trả lại hồ sơ ${selected.code} kèm lý do kiểm toán.`);
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (submittedKeys.has(idemKey)) {
      setIdempotencyNotice(
        `Yêu cầu với mã chống trùng "${idemKey}" đã được xử lý trước đó — hệ thống trả về đúng 1 hồ sơ gốc, không tạo trùng nhân viên.`
      );
      return;
    }
    const parts = newName.trim().split(/\s+/);
    const initials = ((parts[0]?.[0] || 'N') + (parts[parts.length - 1]?.[0] || '')).toUpperCase();
    const created = {
      id: `emp-${Date.now()}`,
      code: newCode.trim().toUpperCase(),
      fullName: newName.trim(),
      initials,
      email: newEmail.trim(),
      phone: '0909 000 888',
      department: newDept,
      deptCode: newDept.includes('Nhân sự') ? 'HR' : 'ENG',
      jobTitle: newTitle.trim(),
      manager: 'Trần Quốc Bảo',
      startDate: '15/01/2027',
      status: 'pending_onboarding',
      stage: 'draft',
      version: 1,
      isSelf: false,
      pii: { cccd: '079201005599', taxCode: '9123456789', dob: '10/10/2001', address: 'Quận 1, TP. Hồ Chí Minh' },
      checklist: [
        { code: 'ID_VERIFIED', label: 'Đối chiếu CCCD/Định danh', done: true },
        { code: 'CONTRACT_TERMS', label: 'Thống nhất điều khoản tiếp nhận', done: false },
        { code: 'SECURITY_POLICY', label: 'Ký cam kết bảo mật & PII', done: false },
      ],
      resume: { file: `cv_${newCode.toLowerCase()}.pdf`, consent: false, updatedAt: '29/12/2026' },
      accessHandoff: 'none',
    };
    setEmployees((prev) => [created, ...prev]);
    setSubmittedKeys((prev) => new Set(prev).add(idemKey));
    setSelectedId(created.id);
    setIdempotencyNotice(`Tạo thành công hồ sơ ${created.code} với mã yêu cầu "${idemKey}". Nếu gửi lặp lại với cùng mã này, hệ thống sẽ tự động chống trùng.`);
    onLogAudit('onboarding.created', `${created.code} (v1)`, `idempotency_key=${idemKey}`);
    onNotify(`Đã khởi tạo hồ sơ tiếp nhận ${created.code}.`);
  };

  return (
    <div className="space-y-4">
      <RoleNoticeBanner role={role} />

      <header className="hr-hero flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="rounded-md bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-800">Hồ sơ nhân sự</span>
          <h2 className="mt-1.5 text-xl font-extrabold text-slate-900">Tiếp nhận nhân viên mới &amp; Danh bạ</h2>
        </div>
        {role.canCreateOnboarding && (
          <button
            type="button"
            onClick={() => { setCreateOpen(true); setIdempotencyNotice(''); }}
            className="hr-btn-accent text-xs"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>Tạo hồ sơ tiếp nhận</span>
          </button>
        )}
      </header>

      {/* Filter Toolbar (UI-03) */}
      <div className="hr-card grid gap-3 p-3.5 sm:grid-cols-12">
        <div className="relative sm:col-span-7">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo mã NV, họ tên, đơn vị, chức danh..."
            className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900"
          />
        </div>
        <div className="sm:col-span-5">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Lọc trạng thái nhân sự"
            className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
          >
            <option value="">Tất cả trạng thái ({scopedEmployees.length})</option>
            <option value="active">Đang làm việc (active)</option>
            <option value="pending_onboarding">Chờ tiếp nhận (pending_onboarding)</option>
          </select>
        </div>
      </div>

      {/* Split-Screen Roster + Inspector */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="hr-card overflow-hidden lg:col-span-5">
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Danh sách trong phạm vi quyền ({scopedEmployees.length})
          </div>
          <ul className="divide-y divide-slate-100">
            {scopedEmployees.map((emp, idx) => {
              const isSelected = selected?.id === emp.id;
              const avatarTones = ['', 'hr-avatar-teal', 'hr-avatar-amber', 'hr-avatar-rose', 'hr-avatar-emerald'];
              const avatarCls = avatarTones[idx % avatarTones.length];
              return (
                <li key={emp.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(emp.id)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                      isSelected ? 'border-l-4 border-l-indigo-600 bg-indigo-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`hr-avatar ${avatarCls}`} aria-hidden="true">{emp.initials}</span>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{emp.fullName}</p>
                        <p className="hr-mono text-[11px] text-slate-500">{emp.code} · {emp.deptCode} · v{emp.version}</p>
                      </div>
                    </div>
                    <StatusPill tone={emp.status === 'active' ? 'emerald' : emp.stage === 'rejected' ? 'rose' : 'amber'}>
                      {emp.status === 'active' ? 'Đang làm' : emp.stage === 'pending_approval' ? 'Chờ duyệt' : emp.stage === 'rejected' ? 'Trả lại' : 'Nháp'}
                    </StatusPill>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="space-y-4 lg:col-span-7">
          {selected ? (
            <>
              <section className="hr-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="hr-avatar h-12 w-12 rounded-2xl text-sm" aria-hidden="true">{selected.initials}</span>
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900">{selected.fullName}</h3>
                      <p className="text-xs text-slate-600">{selected.jobTitle} · {selected.department}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selected.status === 'pending_onboarding' && selected.stage !== 'pending_approval' && role.canCreateOnboarding && (
                      <button type="button" onClick={() => submitForApproval(selected)} className="hr-btn-primary text-xs">
                        Trình duyệt kích hoạt
                      </button>
                    )}
                    {selected.status === 'pending_onboarding' && selected.stage === 'pending_approval' && role.canApproveOnboarding && (
                      <>
                        <button type="button" onClick={() => setRejectOpen(true)} className="min-h-[38px] cursor-pointer rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100">
                          Từ chối
                        </button>
                        <button type="button" onClick={() => approveOnboarding(selected)} className="min-h-[38px] cursor-pointer rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700">
                          Xác nhận &amp; Kích hoạt
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {selected.rejectionReason && (
                  <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900">
                    <strong>Lý do trả lại gần nhất:</strong> {selected.rejectionReason}
                  </div>
                )}

                <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-3">
                  <div className="rounded-lg bg-slate-50 p-2.5"><dt className="text-slate-500">Email công việc</dt><dd className="mt-0.5 font-semibold text-slate-900">{selected.email}</dd></div>
                  <div className="rounded-lg bg-slate-50 p-2.5"><dt className="text-slate-500">Ngày bắt đầu</dt><dd className="hr-mono mt-0.5 font-semibold text-slate-900">{selected.startDate}</dd></div>
                  <div className="rounded-lg bg-slate-50 p-2.5"><dt className="text-slate-500">Bàn giao cấp quyền Core</dt><dd className="hr-mono mt-0.5 font-bold text-indigo-700">{selected.accessHandoff}</dd></div>
                </dl>

                {/* Checklist */}
                <div className="mt-4">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-bold uppercase tracking-wider text-slate-500">Checklist hồ sơ bắt buộc</span>
                    <span className="hr-mono font-bold text-indigo-700">
                      {selected.checklist.filter((c) => c.done).length}/{selected.checklist.length} hoàn tất
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {selected.checklist.map((item) => (
                      <label key={item.code} className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs hover:bg-slate-50">
                        <span className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={item.done}
                            disabled={!role.canCreateOnboarding || selected.status === 'active'}
                            onChange={() => toggleChecklist(selected.id, item.code)}
                            className="h-4 w-4 accent-indigo-600"
                          />
                          <span className="hr-mono font-semibold text-slate-500">{item.code}</span>
                          <span className="font-medium text-slate-900">{item.label}</span>
                        </span>
                        <span className={`font-semibold ${item.done ? 'text-emerald-700' : 'text-amber-700'}`}>
                          {item.done ? 'Đã đủ' : 'Thiếu'}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </section>

              {/* PII Vault (Role-gated!) + Resume Consent */}
              <div className="grid gap-4 sm:grid-cols-2">
                <section className="hr-card border-indigo-200 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-800">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Thông tin định danh (Bảo mật)</span>
                    </h4>
                    <span className="text-[10px] font-bold text-indigo-600">Tách quyền xem</span>
                  </div>
                  {canSeeSelectedPii ? (
                    <dl className="space-y-1.5 text-xs">
                      <div className="flex justify-between"><dt className="text-slate-500">CCCD:</dt><dd className="hr-mono font-bold text-slate-900">{selected.pii.cccd}</dd></div>
                      <div className="flex justify-between"><dt className="text-slate-500">Mã số thuế:</dt><dd className="hr-mono font-bold text-slate-900">{selected.pii.taxCode}</dd></div>
                      <div className="flex justify-between"><dt className="text-slate-500">Ngày sinh:</dt><dd className="hr-mono font-semibold text-slate-900">{selected.pii.dob}</dd></div>
                      <div className="flex justify-between gap-2"><dt className="text-slate-500">Địa chỉ:</dt><dd className="text-right text-slate-800">{selected.pii.address}</dd></div>
                    </dl>
                  ) : (
                    <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-xs text-rose-900">
                      <p className="font-bold">Đã che trường nhạy cảm PII</p>
                      <p className="mt-1">Vai trò <strong>{role.short}</strong> không có quyền <span className="hr-mono">employees.pii.view</span> — server loại bỏ CCCD, MST và địa chỉ khỏi phản hồi.</p>
                    </div>
                  )}
                </section>

                <section className="hr-card p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                      <FileText className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      <span>Tài liệu CV &amp; Consent AI</span>
                    </h4>
                  </div>
                  <p className="hr-mono text-xs font-bold text-slate-900">{selected.resume.file}</p>
                  <p className="mt-1 text-xs text-slate-500">Kho riêng tư (private local disk) · Cập nhật {selected.resume.updatedAt}</p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <StatusPill tone={selected.resume.consent ? 'emerald' : 'amber'}>
                      {selected.resume.consent ? 'Đã cấp Consent AI' : 'Chưa có Consent (Chặn AI)'}
                    </StatusPill>
                    {(role.id === 'hr' || (role.id === 'employee' && selected.isSelf)) && (
                      <button type="button" onClick={() => toggleResumeConsent(selected.id)} className="hr-btn-secondary min-h-[32px] px-2.5 py-1 text-[11px]">
                        {selected.resume.consent ? 'Thu hồi' : 'Cấp consent'}
                      </button>
                    )}
                  </div>
                </section>
              </div>
            </>
          ) : (
            <div className="hr-card p-8 text-center text-sm text-slate-500">Không có hồ sơ nào trong bộ lọc hiện tại.</div>
          )}
        </div>
      </div>

      {/* Create Onboarding Dialog */}
      <ConfirmDialog open={createOpen} onClose={() => setCreateOpen(false)} titleId="onb-create-title" title="Tạo hồ sơ tiếp nhận nhân viên mới" maxWidth="max-w-lg">
        <form onSubmit={handleCreateSubmit} className="mt-4 space-y-3 text-xs">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-indigo-950">
            <div className="flex items-center gap-1.5 font-bold">
              <CopyCheck className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              <span>Mã chống gửi trùng:</span>
              <span className="hr-mono rounded bg-white px-1.5 py-0.5 text-[11px]">{idemKey}</span>
            </div>
            <p className="mt-1 text-[11px] text-indigo-900">Bấm “Lưu hồ sơ” lặp lại với cùng mã này để kiểm tra cơ chế chống tạo trùng nhân viên.</p>
          </div>
          {idempotencyNotice && (
            <div role="status" className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-emerald-950">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>{idempotencyNotice}</span>
            </div>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block font-semibold text-slate-700">Mã nhân viên
              <input value={newCode} onChange={(e) => setNewCode(e.target.value)} required className="hr-mono mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3" />
            </label>
            <label className="block font-semibold text-slate-700">Họ và tên
              <input value={newName} onChange={(e) => setNewName(e.target.value)} required className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3" />
            </label>
            <label className="block font-semibold text-slate-700">Email công việc
              <input type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} required className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3" />
            </label>
            <label className="block font-semibold text-slate-700">Phòng ban
              <select value={newDept} onChange={(e) => setNewDept(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3">
                <option>Phòng Kỹ thuật Phần mềm</option>
                <option>Phòng Nhân sự</option>
                <option>Phòng Vận hành &amp; QA</option>
              </select>
            </label>
            <label className="block font-semibold text-slate-700 sm:col-span-2">Chức danh đã duyệt
              <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} required className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3" />
            </label>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-3">
            <button type="button" onClick={() => { setIdemKey(`req-onb-${Math.floor(Math.random() * 900 + 100)}`); setIdempotencyNotice(''); }} className="hr-btn-secondary text-xs">
              Sinh key mới
            </button>
            <div className="flex gap-2">
              <button type="button" onClick={() => setCreateOpen(false)} className="hr-btn-secondary text-xs">Đóng</button>
              <button type="submit" className="hr-btn-primary text-xs">Lưu hồ sơ tiếp nhận</button>
            </div>
          </div>
        </form>
      </ConfirmDialog>

      <ConfirmDialog open={rejectOpen} onClose={() => setRejectOpen(false)} titleId="onb-reject-title" title="Từ chối & trả lại hồ sơ tiếp nhận">
        <p className="mt-1 text-xs text-slate-600">Hồ sơ giữ trạng thái <span className="hr-mono">pending_onboarding</span> và lưu lý do vào nhật ký kiểm toán.</p>
        <textarea
          rows={3}
          value={rejectReason}
          onChange={(e) => setRejectReason(e.target.value)}
          placeholder="Nhập lý do yêu cầu bổ sung hồ sơ..."
          className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
        />
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" onClick={() => setRejectOpen(false)} className="hr-btn-secondary text-xs">Hủy</button>
          <button type="button" onClick={rejectOnboarding} className="inline-flex min-h-[40px] cursor-pointer items-center rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700">
            Xác nhận từ chối
          </button>
        </div>
      </ConfirmDialog>
    </div>
  );
}
