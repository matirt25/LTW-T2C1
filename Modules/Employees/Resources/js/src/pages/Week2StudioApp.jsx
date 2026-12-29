import React, { useMemo, useState } from 'react';
import {
  LayoutGrid, UserPlus, ArrowLeftRight, FileSignature, CalendarCheck,
  UserMinus, Sparkles, GraduationCap, Activity, ShieldCheck, Bell,
  Search, Power, CheckCircle2, RotateCcw, Lock, Palette, Users,
} from 'lucide-react';
import {
  ROLES,
  INITIAL_EMPLOYEES,
  INITIAL_MOVEMENTS,
  INITIAL_CONTRACTS,
  INITIAL_LEAVES,
  INITIAL_JOBS,
  INITIAL_AUDITS,
} from '../data/mockDataset';
import OnboardingMockView from './OnboardingMockView';
import TransfersMockView from './TransfersMockView';
import { ContractsMockView, LeavesMockView } from './ContractsLeavesMockView';
import OffboardingMockApp from './OffboardingMockApp';
import SkillsAiMockApp from './SkillsAiMockApp';
import TrainingAiMockApp from './TrainingAiMockApp';
import { StudioDashboardView, JobsOutboxView, AuditLogView } from './GovernanceViews';

const THEMES = [
  { id: 'indigo', label: 'Xanh Đêm & Cam', dot: 'bg-indigo-500', ring: 'ring-indigo-400' },
  { id: 'terracotta', label: 'Cam Đất Ấm', dot: 'bg-orange-500', ring: 'ring-orange-400' },
  { id: 'emerald', label: 'Ngọc Lục Bảo', dot: 'bg-emerald-500', ring: 'ring-emerald-400' },
];

const NAV_GROUPS = [
  {
    title: 'Tổng quan',
    items: [
      { id: 'dashboard', label: 'Bảng điều phối', icon: LayoutGrid, dot: 'bg-amber-400', iconBg: 'bg-amber-500/20 text-amber-300' },
    ],
  },
  {
    title: 'Nghiệp vụ nhân sự',
    items: [
      { id: 'uc01', label: 'Hồ sơ & Tiếp nhận', icon: UserPlus, dot: 'bg-indigo-400', iconBg: 'bg-indigo-500/20 text-indigo-300' },
      { id: 'uc02', label: 'Điều chuyển & Cơ cấu', icon: ArrowLeftRight, dot: 'bg-teal-400', iconBg: 'bg-teal-500/20 text-teal-300' },
      { id: 'uc03', label: 'Hợp đồng lao động', icon: FileSignature, dot: 'bg-amber-400', iconBg: 'bg-amber-500/20 text-amber-300' },
      { id: 'uc04', label: 'Nghỉ phép & Khả dụng', icon: CalendarCheck, dot: 'bg-emerald-400', iconBg: 'bg-emerald-500/20 text-emerald-300' },
      { id: 'uc05', label: 'Quy trình nghỉ việc', icon: UserMinus, dot: 'bg-rose-400', iconBg: 'bg-rose-500/20 text-rose-300' },
    ],
  },
  {
    title: 'Phát triển năng lực',
    items: [
      { id: 'uc06', label: 'Phân tích kỹ năng', icon: Sparkles, dot: 'bg-violet-400', iconBg: 'bg-violet-500/20 text-violet-300' },
      { id: 'uc07', label: 'Lộ trình đào tạo', icon: GraduationCap, dot: 'bg-fuchsia-400', iconBg: 'bg-fuchsia-500/20 text-fuchsia-300' },
    ],
  },
  {
    title: 'Hệ thống & Bảo mật',
    items: [
      { id: 'ui10', label: 'Tác vụ & Đồng bộ', icon: Activity, dot: 'bg-sky-400', iconBg: 'bg-sky-500/20 text-sky-300' },
      { id: 'ui11', label: 'Nhật ký hoạt động', icon: ShieldCheck, dot: 'bg-lime-400', iconBg: 'bg-lime-500/20 text-lime-300' },
    ],
  },
];

export default function Week2StudioApp({ initialContext = {} }) {
  const [activeView, setActiveView] = useState('dashboard');
  const [theme, setTheme] = useState('indigo');
  const [roleId, setRoleId] = useState('hr');
  const [moduleEnabled, setModuleEnabled] = useState(true);
  const [globalQuery, setGlobalQuery] = useState('');
  const [showNotif, setShowNotif] = useState(false);

  const [employees, setEmployees] = useState(() => structuredClone(INITIAL_EMPLOYEES));
  const [movements, setMovements] = useState(() => structuredClone(INITIAL_MOVEMENTS));
  const [contracts, setContracts] = useState(() => structuredClone(INITIAL_CONTRACTS));
  const [leaves, setLeaves] = useState(() => structuredClone(INITIAL_LEAVES));
  const [jobs, setJobs] = useState(() => structuredClone(INITIAL_JOBS));
  const [audits, setAudits] = useState(() => structuredClone(INITIAL_AUDITS));
  const [notifications, setNotifications] = useState([
    { id: 'n1', text: 'Hợp đồng của Nguyễn Thảo Vy (EMP-2026-002) sắp hết hạn trong 30 ngày', target: 'uc03', unread: true, tone: 'amber' },
    { id: 'n2', text: 'Đơn nghỉ phép của Nguyễn Thảo Vy trùng ca trực đã công bố', target: 'uc04', unread: true, tone: 'emerald' },
    { id: 'n3', text: '1 tác vụ thu hồi quyền truy cập cần thử lại đồng bộ', target: 'ui10', unread: true, tone: 'rose' },
  ]);
  const [liveToast, setLiveToast] = useState('');

  const role = useMemo(() => ROLES.find((r) => r.id === roleId) || ROLES[0], [roleId]);

  const badgeCounts = useMemo(() => ({
    uc01: employees.filter((e) => e.status === 'pending_onboarding').length,
    uc02: movements.filter((m) => m.status === 'proposed').length,
    uc03: contracts.filter((c) => c.expiringSoon).length,
    uc04: leaves.filter((l) => l.status === 'pending_approval').length,
    ui10: jobs.filter((j) => j.status === 'failed').length,
  }), [employees, movements, contracts, leaves, jobs]);

  const logAudit = (action, target, diff) => {
    setAudits((prev) => [
      {
        id: `aud-${Date.now()}`,
        time: 'Vừa xong',
        actor: `${initialContext.actorName || 'Quản trị'} (${role.short})`,
        action,
        target,
        diff,
        piiSafe: true,
      },
      ...prev,
    ]);
  };

  const pushNotify = (msg) => {
    setLiveToast(msg);
    setNotifications((prev) => [{ id: `n-${Date.now()}`, text: msg, target: activeView, unread: true, tone: 'indigo' }, ...prev].slice(0, 8));
  };

  const resetStudio = () => {
    setEmployees(structuredClone(INITIAL_EMPLOYEES));
    setMovements(structuredClone(INITIAL_MOVEMENTS));
    setContracts(structuredClone(INITIAL_CONTRACTS));
    setLeaves(structuredClone(INITIAL_LEAVES));
    setJobs(structuredClone(INITIAL_JOBS));
    setAudits(structuredClone(INITIAL_AUDITS));
    setModuleEnabled(true);
    setRoleId('hr');
    setLiveToast('Đã khôi phục toàn bộ dữ liệu làm việc về trạng thái ban đầu.');
  };

  const searchHits = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return [];
    const hits = [];
    employees.forEach((e) => {
      if (e.fullName.toLowerCase().includes(q) || e.code.toLowerCase().includes(q)) {
        hits.push({ label: `${e.code} — ${e.fullName}`, sub: `Hồ sơ nhân sự · ${e.department}`, target: 'uc01' });
      }
    });
    movements.forEach((m) => {
      if (m.empName.toLowerCase().includes(q) || m.basis.toLowerCase().includes(q)) {
        hits.push({ label: `${m.basis} — ${m.empName}`, sub: `Điều chuyển · ${m.type}`, target: 'uc02' });
      }
    });
    contracts.forEach((c) => {
      if (c.empName.toLowerCase().includes(q) || c.template.toLowerCase().includes(q)) {
        hits.push({ label: `${c.template} — ${c.empName}`, sub: `Hợp đồng · Bản ${c.versionNo}`, target: 'uc03' });
      }
    });
    return hits.slice(0, 6);
  }, [globalQuery, employees, movements, contracts]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div data-hr-theme={theme} className="space-y-4">
      {/* Executive Dark Command Bar */}
      <div className="hr-hero-dark !overflow-visible !px-4 !py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-sm font-extrabold text-white shadow-md">
              HR
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold tracking-tight text-white">Quản trị Nhân sự</h1>
                <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                  ERP.Core
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Global Search */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-300" aria-hidden="true" />
              <input
                type="search"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Tìm nhanh NV, QĐ, HĐ..."
                aria-label="Tìm nhanh toàn phân hệ"
                className="min-h-[38px] w-44 rounded-lg border border-white/15 bg-white/10 pl-8 pr-2.5 text-xs text-white placeholder-slate-300 focus:border-amber-400 focus:bg-slate-900 sm:w-52"
              />
              {searchHits.length > 0 && (
                <ul className="absolute right-0 top-11 z-40 w-72 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white p-1.5 text-slate-900 shadow-2xl">
                  {searchHits.map((h, i) => (
                    <li key={i}>
                      <button
                        type="button"
                        onClick={() => { setActiveView(h.target); setGlobalQuery(''); }}
                        className="w-full cursor-pointer rounded-lg px-2.5 py-2 text-left text-xs hover:bg-indigo-50"
                      >
                        <p className="font-bold text-slate-900">{h.label}</p>
                        <p className="text-[11px] text-slate-500">{h.sub}</p>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Live Role Perspective Switcher */}
            <label htmlFor="studio-role-select" className="sr-only">Chọn vai trò xem</label>
            <select
              id="studio-role-select"
              value={roleId}
              onChange={(e) => {
                setRoleId(e.target.value);
                setLiveToast(`Đã chuyển sang góc nhìn vai trò: ${ROLES.find((r) => r.id === e.target.value)?.label}`);
              }}
              className="min-h-[38px] cursor-pointer rounded-lg border border-amber-400/40 bg-white/10 px-2.5 py-1.5 text-xs font-bold text-white"
            >
              {ROLES.map((r) => (
                <option key={r.id} value={r.id} className="bg-slate-900 text-white">
                  Vai trò: {r.short}
                </option>
              ))}
            </select>

            {/* 3-Tone Palette Swatch Switcher */}
            <div
              role="group"
              aria-label="Chọn bảng màu giao diện"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5"
            >
              <Palette className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  title={`Bảng màu: ${t.label}`}
                  aria-label={`Chọn bảng màu ${t.label}`}
                  aria-pressed={theme === t.id}
                  onClick={() => setTheme(t.id)}
                  className={`h-4 w-4 cursor-pointer rounded-full transition-transform ${t.dot} ${
                    theme === t.id ? `scale-110 ring-2 ring-white ring-offset-1 ring-offset-slate-900` : 'opacity-70 hover:opacity-100'
                  }`}
                />
              ))}
            </div>

            {/* Module Active Switch */}
            <button
              type="button"
              onClick={() => setModuleEnabled((v) => !v)}
              title="Bật hoặc tắt trạng thái hoạt động của phân hệ Nhân sự"
              className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${
                moduleEnabled
                  ? 'border-emerald-400/40 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30'
                  : 'border-rose-400 bg-rose-600 text-white hover:bg-rose-700'
              }`}
            >
              <Power className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{moduleEnabled ? 'Đang bật' : 'Đã tắt'}</span>
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowNotif((v) => !v);
                  setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
                }}
                aria-label="Thông báo công việc"
                className="relative inline-flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/20"
              >
                <Bell className="h-4 w-4" aria-hidden="true" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white shadow">
                    {unreadCount}
                  </span>
                )}
              </button>
              {showNotif && (
                <div className="absolute right-0 top-11 z-40 w-80 rounded-xl border border-slate-200 bg-white p-3 text-slate-900 shadow-2xl">
                  <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-extrabold text-slate-900">Thông báo công việc</span>
                    <button type="button" onClick={() => setShowNotif(false)} className="cursor-pointer text-[11px] font-semibold text-indigo-600">Đóng</button>
                  </div>
                  <ul className="divide-y divide-slate-100 text-xs">
                    {notifications.map((n) => (
                      <li key={n.id}>
                        <button
                          type="button"
                          onClick={() => { setActiveView(n.target); setShowNotif(false); }}
                          className="flex w-full cursor-pointer items-start gap-2 py-2 text-left text-slate-700 hover:text-indigo-700"
                        >
                          <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                            n.tone === 'rose' ? 'bg-rose-500' : n.tone === 'amber' ? 'bg-amber-500' : n.tone === 'emerald' ? 'bg-emerald-500' : 'bg-indigo-500'
                          }`} aria-hidden="true" />
                          <span>{n.text}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={resetStudio}
              title="Khôi phục dữ liệu ban đầu"
              aria-label="Khôi phục dữ liệu ban đầu"
              className="inline-flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {liveToast && (
        <div role="status" aria-live="polite" aria-atomic="true" className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 px-4 py-2.5 text-xs font-semibold text-emerald-950 shadow-sm">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            <span>{liveToast}</span>
          </span>
          <button type="button" onClick={() => setLiveToast('')} className="cursor-pointer text-[11px] font-bold text-emerald-800 underline">Ẩn</button>
        </div>
      )}

      {/* Module Disabled Guard Screen */}
      {!moduleEnabled ? (
        <div className="hr-card flex flex-col items-center justify-center border-rose-200 bg-gradient-to-b from-rose-50/70 to-white px-6 py-16 text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-orange-500 text-white shadow-lg">
            <Lock className="h-7 w-7" aria-hidden="true" />
          </span>
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-rose-700">404 · Phân hệ tạm ngừng hoạt động</p>
          <h2 className="mt-1 text-xl font-extrabold text-slate-900">Phân hệ Nhân sự đang bị tắt trong Cấu hình hệ thống</h2>
          <p className="mt-2 max-w-lg text-sm text-slate-600">
            Khi quản trị viên tắt phân hệ Nhân sự tại Cấu hình hệ thống, toàn bộ trang làm việc, API, tải tệp và tác vụ nền đều bị chặn truy cập để đảm bảo an toàn dữ liệu.
          </p>
          <button type="button" onClick={() => setModuleEnabled(true)} className="hr-btn-accent mt-5">
            Bật lại phân hệ Nhân sự
          </button>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Dark Executive Navigation Rail */}
          <aside className="lg:col-span-3">
            <nav aria-label="Danh mục nghiệp vụ Nhân sự" className="hr-sidebar-dark sticky top-4 flex flex-col gap-4 p-3.5">
              {NAV_GROUPS.map((group) => (
                <div key={group.title}>
                  <p className="px-2.5 pb-1.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                    {group.title}
                  </p>
                  <ul className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = activeView === item.id;
                      const count = badgeCounts[item.id] || 0;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => setActiveView(item.id)}
                            aria-current={active ? 'page' : undefined}
                            className={`group flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                              active
                                ? 'bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-white shadow-md'
                                : 'text-slate-200 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <span className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                                active ? 'bg-white/20 text-white' : item.iconBg
                              }`}>
                                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                              <span>{item.label}</span>
                            </span>
                            {count > 0 && (
                              <span className={`hr-mono rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                                active
                                  ? 'bg-white/25 text-white'
                                  : item.id === 'ui10'
                                  ? 'bg-rose-500/30 text-rose-200'
                                  : 'bg-amber-400/20 text-amber-200'
                              }`}>
                                {count}
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}

              {/* Compact Role & Headcount Summary Card inside Sidebar */}
              <div className="mt-1 rounded-xl border border-white/10 bg-white/5 p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-bold text-amber-300">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{role.short}</span>
                  </span>
                  <span className="hr-mono rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                    {employees.filter((e) => e.status === 'active').length}/{employees.length} chính thức
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
                  {role.badge}
                </p>
              </div>
            </nav>
          </aside>

          {/* Main Interactive Workspace */}
          <div key={activeView} className="hr-view-enter min-w-0 lg:col-span-9">
            {activeView === 'dashboard' && (
              <StudioDashboardView
                role={role}
                employees={employees}
                movements={movements}
                contracts={contracts}
                leaves={leaves}
                jobs={jobs}
                onNavigate={setActiveView}
              />
            )}
            {activeView === 'uc01' && (
              <OnboardingMockView
                role={role}
                employees={employees}
                setEmployees={setEmployees}
                onLogAudit={logAudit}
                onNotify={pushNotify}
              />
            )}
            {activeView === 'uc02' && (
              <TransfersMockView
                role={role}
                movements={movements}
                setMovements={setMovements}
                onLogAudit={logAudit}
                onNotify={pushNotify}
              />
            )}
            {activeView === 'uc03' && (
              <ContractsMockView
                role={role}
                contracts={contracts}
                setContracts={setContracts}
                onLogAudit={logAudit}
                onNotify={pushNotify}
              />
            )}
            {activeView === 'uc04' && (
              <LeavesMockView
                role={role}
                leaves={leaves}
                setLeaves={setLeaves}
                onLogAudit={logAudit}
                onNotify={pushNotify}
              />
            )}
            {activeView === 'uc05' && <OffboardingMockApp initialContext={initialContext} />}
            {activeView === 'uc06' && (
              <SkillsAiMockApp initialContext={initialContext} onLogAudit={logAudit} onNotify={pushNotify} />
            )}
            {activeView === 'uc07' && <TrainingAiMockApp initialContext={initialContext} />}
            {activeView === 'ui10' && (
              <JobsOutboxView jobs={jobs} setJobs={setJobs} onLogAudit={logAudit} onNotify={pushNotify} />
            )}
            {activeView === 'ui11' && <AuditLogView audits={audits} />}
          </div>
        </div>
      )}
    </div>
  );
}
