import React, { useMemo, useState } from 'react';
import {
  Users, ArrowLeftRight, FileSignature, CalendarCheck, Sparkles, RefreshCw,
  ShieldCheck, Search, ArrowRight, UserPlus, UserMinus, GraduationCap, TrendingUp,
} from 'lucide-react';
import { RoleNoticeBanner, StatusPill } from '../components/SharedUI';

const DEPT_COLORS = ['#4f46e5', '#0d9488', '#f59e0b', '#e11d48', '#7c3aed'];

function MiniSparkline({ points, stroke }) {
  return (
    <svg viewBox="0 0 88 26" className="h-6 w-20 shrink-0" aria-hidden="true">
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export function StudioDashboardView({ role, employees, movements, contracts, leaves, jobs, onNavigate }) {
  const scopedEmployees = role.id === 'employee' ? employees.filter((e) => e.isSelf) : employees;
  const activeCount = scopedEmployees.filter((e) => e.status === 'active').length;
  const pendingOnb = scopedEmployees.filter((e) => e.status === 'pending_onboarding').length;
  const pendingMov = movements.filter((m) => m.status === 'proposed').length;
  const expiringCtr = contracts.filter((c) => c.expiringSoon).length;
  const pendingLv = leaves.filter((l) => l.status === 'pending_approval').length;
  const failedJobs = jobs.filter((j) => j.status === 'failed').length;
  const activeRate = scopedEmployees.length ? Math.round((activeCount / scopedEmployees.length) * 100) : 0;

  const deptStats = useMemo(() => {
    const map = {};
    scopedEmployees.forEach((e) => {
      map[e.deptCode] = map[e.deptCode] || { code: e.deptCode, name: e.department, count: 0 };
      map[e.deptCode].count += 1;
    });
    const total = scopedEmployees.length || 1;
    return Object.values(map)
      .sort((a, b) => b.count - a.count)
      .map((d, idx) => ({
        ...d,
        pct: Math.round((d.count / total) * 100),
        color: DEPT_COLORS[idx % DEPT_COLORS.length],
      }));
  }, [scopedEmployees]);

  // Modern Web Guidance: CSS conic-gradient Donut chart paired with accessible legend
  const donutGradient = useMemo(() => {
    if (deptStats.length === 0) return 'conic-gradient(#e2e8f0 0% 100%)';
    let acc = 0;
    const stops = deptStats.map((d) => {
      const start = acc;
      acc += d.pct;
      return `${d.color} ${start}% ${Math.min(100, acc)}%`;
    });
    if (acc < 100) stops.push(`${deptStats[deptStats.length - 1].color} ${acc}% 100%`);
    return `conic-gradient(${stops.join(', ')})`;
  }, [deptStats]);

  const totalPendingActions = pendingOnb + pendingMov + expiringCtr + pendingLv;

  return (
    <div className="space-y-5">
      <RoleNoticeBanner role={role} />

      {/* Vibrant Executive Summary Banner */}
      <section className="hr-hero">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-0.5 text-[11px] font-bold text-white shadow-sm">
                <TrendingUp className="h-3 w-3" aria-hidden="true" />
                <span>Tỷ lệ nhân sự chính thức {activeRate}%</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-0.5 text-[11px] font-bold text-orange-800">
                {totalPendingActions} đầu việc cần xử lý
              </span>
            </div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
              Tổng quan vận hành Nhân sự hôm nay
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button type="button" onClick={() => onNavigate('uc01')} className="hr-btn-accent text-xs">
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>Tiếp nhận nhân sự</span>
            </button>
            <button type="button" onClick={() => onNavigate('uc02')} className="hr-btn-secondary text-xs">
              <ArrowLeftRight className="h-4 w-4 text-teal-600" aria-hidden="true" />
              <span>Xem điều chuyển</span>
            </button>
          </div>
        </div>
      </section>

      {/* Multi-Accent Bento KPIs with Sparklines */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <button type="button" onClick={() => onNavigate('uc01')} className="hr-card-interactive hr-kpi-indigo group cursor-pointer p-4 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-900/70">Nhân sự</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm">
              <Users className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <p className="hr-mono text-3xl font-extrabold text-slate-900">{scopedEmployees.length}</p>
            <MiniSparkline points="2,20 20,17 38,18 56,11 72,8 86,4" stroke="#4f46e5" />
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Chính thức: <strong className="text-emerald-700">{activeCount}</strong> · Tiếp nhận: <strong className="text-indigo-700">{pendingOnb}</strong>
          </p>
        </button>

        <button type="button" onClick={() => onNavigate('uc02')} className="hr-card-interactive hr-kpi-teal group cursor-pointer p-4 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-900/70">Biến động</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-sm">
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <p className="hr-mono text-3xl font-extrabold text-slate-900">{pendingMov}</p>
            <MiniSparkline points="2,18 22,12 42,16 62,9 86,7" stroke="#0d9488" />
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Tra cứu cơ cấu theo mốc <span className="hr-mono font-semibold text-teal-800">30/09 → 01/10</span>
          </p>
        </button>

        <button type="button" onClick={() => onNavigate('uc03')} className="hr-card-interactive hr-kpi-amber group cursor-pointer p-4 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900/70">Hợp đồng</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm">
              <FileSignature className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <p className="hr-mono text-3xl font-extrabold text-slate-900">{expiringCtr}</p>
            <MiniSparkline points="2,14 24,16 44,10 66,13 86,6" stroke="#d97706" />
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Sắp hết hạn · Tổng <strong className="hr-mono text-slate-900">{contracts.length}</strong> bản hợp đồng
          </p>
        </button>

        <button type="button" onClick={() => onNavigate('uc04')} className="hr-card-interactive hr-kpi-emerald group cursor-pointer p-4 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-900/70">Nghỉ phép</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <p className="hr-mono text-3xl font-extrabold text-slate-900">{pendingLv}</p>
            <MiniSparkline points="2,20 22,14 44,15 64,8 86,10" stroke="#059669" />
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Đơn chờ duyệt · Đồng bộ lịch khả dụng
          </p>
        </button>
      </div>

      {/* Bento Row 2: Conic-Gradient Donut Chart + Cross-Module Integration */}
      <div className="grid gap-5 lg:grid-cols-12">
        <section className="hr-card p-5 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900">Phân bổ nhân sự theo phòng ban</h3>
            <button type="button" onClick={() => onNavigate('uc01')} className="cursor-pointer text-xs font-bold text-indigo-600 hover:text-indigo-800">
              Mở danh bạ →
            </button>
          </div>

          <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row">
            <div
              className="hr-donut"
              style={{ background: donutGradient }}
              role="img"
              aria-label={`Biểu đồ tỷ trọng nhân sự gồm ${deptStats.map((d) => `${d.name} ${d.pct}%`).join(', ')}`}
            >
              <div className="hr-donut-hole">
                <span className="hr-mono text-2xl font-extrabold text-slate-900">{scopedEmployees.length}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Nhân sự</span>
              </div>
            </div>

            <ul className="w-full flex-1 space-y-3">
              {deptStats.map((d) => (
                <li key={d.code}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-semibold text-slate-800">
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: d.color }} aria-hidden="true" />
                      <span>{d.name}</span>
                    </span>
                    <span className="hr-mono font-bold text-slate-700">{d.count} NV ({d.pct}%)</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full" style={{ width: `${Math.max(8, d.pct)}%`, backgroundColor: d.color }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="hr-card p-5 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900">Kết nối liên phân hệ ERP.Core</h3>
            <button type="button" onClick={() => onNavigate('ui10')} className="cursor-pointer text-xs font-bold text-orange-600 hover:text-orange-800">
              Xem tác vụ ({failedJobs} lỗi) →
            </button>
          </div>
          <ul className="mt-4 space-y-2.5 text-xs">
            {[
              { name: 'Planning (Lịch khả dụng nguồn lực)', payload: 'Đồng bộ ngày hiệu lực và trạng thái khả dụng sau khi duyệt', tone: 'emerald', border: 'border-l-emerald-500', status: 'Đang kết nối' },
              { name: 'Documents & Sign (Ký số & Lưu trữ)', payload: 'Chỉ gửi mã tham chiếu tài liệu và mã xác thực toàn vẹn PDF', tone: 'indigo', border: 'border-l-indigo-500', status: 'Chờ xác nhận' },
              { name: 'Quản lý truy cập (Identity & Access)', payload: 'Thu hồi phiên đăng nhập đúng mốc, hỗ trợ thử lại an toàn', tone: failedJobs > 0 ? 'rose' : 'emerald', border: failedJobs > 0 ? 'border-l-rose-500' : 'border-l-emerald-500', status: failedJobs > 0 ? '1 tác vụ cần thử lại' : 'Ổn định' },
              { name: 'Phân tích năng lực & Đào tạo nội bộ', payload: 'Xử lý nội bộ có kiểm duyệt từ nhân sự và quản lý', tone: 'amber', border: 'border-l-amber-500', status: 'Chế độ xem trước' },
            ].map((ext) => (
              <li key={ext.name} className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 border-l-4 ${ext.border} bg-slate-50/60 px-3 py-2.5`}>
                <div>
                  <p className="font-bold text-slate-900">{ext.name}</p>
                  <p className="text-[11px] text-slate-500">{ext.payload}</p>
                </div>
                <StatusPill tone={ext.tone}>{ext.status}</StatusPill>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Vibrant Color-Coded Quick Launch Grid */}
      <section className="space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500">Truy cập nhanh các nghiệp vụ</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { id: 'uc01', tag: 'Tiếp nhận', name: 'Hồ sơ & Tiếp nhận', sub: 'Danh mục thủ tục · Bảo mật', icon: UserPlus, cardCls: 'hr-kpi-indigo', iconCls: 'bg-indigo-600 text-white', tagCls: 'text-indigo-700' },
            { id: 'uc02', tag: 'Điều chuyển', name: 'Điều chuyển & Cơ cấu', sub: 'Tra cứu theo ngày · Hồi tố', icon: ArrowLeftRight, cardCls: 'hr-kpi-teal', iconCls: 'bg-teal-600 text-white', tagCls: 'text-teal-700' },
            { id: 'uc03', tag: 'Hợp đồng', name: 'Hợp đồng & Gia hạn', sub: 'Bản ký bất biến · Nhắc hạn', icon: FileSignature, cardCls: 'hr-kpi-amber', iconCls: 'bg-amber-600 text-white', tagCls: 'text-amber-800' },
            { id: 'uc04', tag: 'Nghỉ phép', name: 'Nghỉ phép & Khả dụng', sub: 'Quỹ phép năm · Cảnh báo ca', icon: CalendarCheck, cardCls: 'hr-kpi-emerald', iconCls: 'bg-emerald-600 text-white', tagCls: 'text-emerald-700' },
            { id: 'uc05', tag: 'Nghỉ việc', name: 'Nghỉ việc & Bàn giao', sub: 'Tài sản · Thu hồi quyền', icon: UserMinus, cardCls: 'hr-kpi-rose', iconCls: 'bg-rose-600 text-white', tagCls: 'text-rose-700' },
            { id: 'uc06', tag: 'Kỹ năng', name: 'Phân tích kỹ năng', sub: 'Đối chiếu CV · Phê duyệt', icon: Sparkles, cardCls: 'hr-kpi-violet', iconCls: 'bg-violet-600 text-white', tagCls: 'text-violet-700' },
            { id: 'uc07', tag: 'Đào tạo', name: 'Lộ trình đào tạo', sub: 'Khóa học gợi ý · Tự nguyện', icon: GraduationCap, cardCls: 'hr-kpi-amber', iconCls: 'bg-orange-600 text-white', tagCls: 'text-orange-700' },
            { id: 'ui11', tag: 'Kiểm toán', name: 'Nhật ký hoạt động', sub: 'Truy vết thay đổi · Bảo mật', icon: ShieldCheck, cardCls: 'hr-kpi-teal', iconCls: 'bg-slate-800 text-white', tagCls: 'text-slate-700' },
          ].map((tile) => {
            const Icon = tile.icon;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => onNavigate(tile.id)}
                className={`hr-card-interactive ${tile.cardCls} group flex cursor-pointer items-center justify-between gap-2 p-4 text-left`}
              >
                <div className="flex items-start gap-3">
                  <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-sm ${tile.iconCls}`}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className={`text-[10px] font-extrabold uppercase tracking-wider ${tile.tagCls}`}>{tile.tag}</span>
                    <p className="text-sm font-extrabold text-slate-900 group-hover:text-indigo-700">{tile.name}</p>
                    <p className="text-[11px] text-slate-500">{tile.sub}</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-slate-900" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function JobsOutboxView({ jobs, setJobs, onLogAudit, onNotify }) {
  const [statusFilter, setStatusFilter] = useState('');

  const filtered = statusFilter ? jobs.filter((j) => j.status === statusFilter) : jobs;

  const retryJob = (job) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === job.id
          ? { ...j, status: 'completed', attempts: j.attempts + 1, note: 'Thử lại thành công cùng mã yêu cầu (không lặp hiệu ứng)', updated: '29/12/2026 19:25' }
          : j
      )
    );
    onLogAudit('job.retried_idempotent', job.id, `Lỗi → Hoàn tất · key=${job.key}`);
    onNotify(`Đã thử lại an toàn tác vụ ${job.id} (không phát sinh bản ghi trùng).`);
  };

  return (
    <div className="space-y-4">
      <header className="hr-hero flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="rounded-md bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-900">Vận hành &amp; Đồng bộ</span>
          <h2 className="mt-1.5 text-xl font-extrabold text-slate-900">Theo dõi tác vụ nền &amp; Đồng bộ liên phân hệ</h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: '', label: 'Tất cả' },
            { id: 'pending', label: 'Đang chờ' },
            { id: 'failed', label: 'Cần thử lại' },
            { id: 'completed', label: 'Hoàn tất' },
            { id: 'expired', label: 'Hết hiệu lực' },
          ].map((st) => (
            <button
              key={st.id || 'all'}
              type="button"
              onClick={() => setStatusFilter(st.id)}
              className={`min-h-[34px] cursor-pointer rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                statusFilter === st.id ? 'border-slate-900 bg-slate-900 text-white shadow-sm' : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </header>

      <div className="hr-table-region" tabIndex={0} role="region" aria-label="Bảng theo dõi tác vụ nền">
        <table className="min-w-full border-separate border-spacing-0 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
            <tr>
              <th scope="col" className="border-b border-slate-200 px-4 py-3">Mã tác vụ &amp; Loại</th>
              <th scope="col" className="border-b border-slate-200 px-4 py-3">Đối tượng / Sự kiện</th>
              <th scope="col" className="border-b border-slate-200 px-4 py-3">Mã chống trùng</th>
              <th scope="col" className="border-b border-slate-200 px-4 py-3">Trạng thái</th>
              <th scope="col" className="border-b border-slate-200 px-4 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {filtered.map((j) => (
              <tr key={j.id} className="hover:bg-slate-50">
                <th scope="row" className="px-4 py-3.5 text-left">
                  <span className="hr-mono font-bold text-indigo-700">{j.id}</span>
                  <div className="font-semibold text-slate-900">{j.type}</div>
                </th>
                <td className="px-4 py-3.5 text-slate-700">
                  <div className="font-medium">{j.target}</div>
                  {j.note && <div className="mt-0.5 text-[11px] text-slate-500">{j.note}</div>}
                </td>
                <td className="hr-mono px-4 py-3.5 text-slate-600">{j.key}</td>
                <td className="px-4 py-3.5">
                  <StatusPill tone={j.status === 'completed' ? 'emerald' : j.status === 'failed' ? 'rose' : j.status === 'expired' ? 'slate' : 'amber'}>
                    {j.status === 'completed' ? 'Hoàn tất' : j.status === 'failed' ? 'Lỗi kết nối' : j.status === 'expired' ? 'Hết hiệu lực' : 'Đang chờ'} (#{j.attempts})
                  </StatusPill>
                </td>
                <td className="px-4 py-3.5 text-right">
                  {j.status === 'failed' ? (
                    <button type="button" onClick={() => retryJob(j)} className="hr-btn-accent min-h-[34px] px-3 py-1 text-xs">
                      <RefreshCw className="h-3 w-3" aria-hidden="true" />
                      <span>Thử lại</span>
                    </button>
                  ) : (
                    <span className="hr-mono text-[11px] text-slate-400">{j.updated}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AuditLogView({ audits }) {
  const [search, setSearch] = useState('');
  const filtered = audits.filter((a) =>
    !search.trim() ||
    a.action.toLowerCase().includes(search.toLowerCase()) ||
    a.target.toLowerCase().includes(search.toLowerCase()) ||
    a.actor.toLowerCase().includes(search.toLowerCase()) ||
    a.diff.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <header className="hr-hero flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900">Kiểm toán hệ thống</span>
          <h2 className="mt-1.5 text-xl font-extrabold text-slate-900">Nhật ký hoạt động bất biến</h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          Không ghi CCCD / CV thô / Token
        </span>
      </header>

      <div className="hr-card p-3.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Lọc theo mã hành động, đối tượng, người thao tác..."
            className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900"
          />
        </div>
      </div>

      <div className="hr-card p-5">
        <ol className="space-y-4 text-xs">
          {filtered.map((a, idx) => (
            <li
              key={a.id}
              className={`flex flex-wrap items-start justify-between gap-2 border-l-4 pl-4 ${
                idx % 3 === 0 ? 'border-indigo-500' : idx % 3 === 1 ? 'border-teal-500' : 'border-amber-500'
              }`}
            >
              <div>
                <p className="font-bold text-slate-900">
                  <span className="hr-mono text-indigo-700">{a.action}</span> · {a.target}
                </p>
                <p className="mt-0.5 text-slate-700">{a.diff}</p>
                <p className="mt-0.5 text-[11px] text-slate-500">Chủ thể: {a.actor}</p>
              </div>
              <span className="hr-mono rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">{a.time}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
