import React, { useState } from 'react';
import { RotateCcw, RefreshCw, FileText, CheckCircle2, ShieldAlert } from 'lucide-react';
import { ConfirmDialog, DisclosureBanner } from '../components/SharedUI';

const CV_PRESETS = {
  khoi: {
    file: 'cv_le_minh_khoi_v4.pdf',
    version: 4,
    consent: 'granted',
    label: 'Lê Minh Khôi · CV Tiếng Việt',
    blocks: [
      { id: 's1', meta: 'Trang 1 · Dòng 12–16 · Kinh nghiệm cốt lõi', before: 'Hơn 3 năm phát triển hệ thống ERP trên ', mark: 'PHP 8.3 và Laravel modular monolith', after: ', thiết kế kiểm soát truy cập RBAC theo phòng ban.', tone: 'indigo' },
      { id: 's2', meta: 'Trang 1 · Dòng 20–23 · Kiến trúc dữ liệu', before: 'Triển khai đồng bộ sự kiện liên phân hệ qua mẫu ', mark: 'Transactional Outbox & Idempotency Key', after: ' trên MySQL và PostgreSQL.', tone: 'indigo' },
      { id: 's4', meta: 'Trang 1 · Dòng 29 · Công cụ nội bộ', before: 'Vận hành script đóng gói bằng công cụ riêng ', mark: 'NovaFlow Internal CLI', after: ' của nhóm dự án cũ.', tone: 'slate' },
      { id: 's3', meta: 'Trang 2 · Dòng 08 · Mục tiêu học tập', before: 'Định hướng quý tới đăng ký khóa container vì hiện tại ', mark: 'chưa học Docker và Kubernetes', after: '.', tone: 'amber' },
    ],
    suggestions: [
      { id: 's1', name: 'Laravel Framework', code: 'SKL-PHP-LARAVEL', confidence: 0.94, kind: 'proposed', evidence: 'Trang 1, dòng 13: “...PHP 8.3 và Laravel modular monolith...”', reason: '' },
      { id: 's2', name: 'Transactional Outbox & Idempotency', code: 'SKL-ARCH-OUTBOX', confidence: 0.89, kind: 'proposed', evidence: 'Trang 1, dòng 21: “...Transactional Outbox & Idempotency Key...”', reason: '' },
      { id: 's3', name: 'Docker & Kubernetes (Phủ định)', code: 'CHUA-DU-CAN-CU', confidence: 0.18, kind: 'abstained', evidence: 'Trang 2, dòng 08: “...hiện tại chưa học Docker và Kubernetes.”', note: 'Phát hiện ngữ cảnh phủ định “chưa học” — hệ thống tự giữ lại và khóa xác nhận tự động.' },
      { id: 's4', name: '“NovaFlow Internal CLI”', code: 'NGOAI-DANH-MUC', confidence: 0.41, kind: 'unknown', evidence: 'Trang 1, dòng 29: “...NovaFlow Internal CLI...”', note: 'Không khớp mã trong từ điển kỹ năng chuẩn v2026.1 — cần ánh xạ thủ công nếu phù hợp.' },
    ],
  },
  vy: {
    file: 'cv_bilingual_nguyen_thao_vy_v3.pdf',
    version: 3,
    consent: 'granted',
    label: 'Nguyễn Thảo Vy · CV Song ngữ Anh – Việt',
    blocks: [
      { id: 's1', meta: 'Trang 1 · Kinh nghiệm chính', before: 'Led backend team building ', mark: 'RESTful API & RBAC Security Policies', after: ' cho hệ thống ERP đa CSDL.', tone: 'indigo' },
      { id: 's2', meta: 'Trang 1 · Cơ sở dữ liệu', before: 'Optimized multi-DBMS migrations across ', mark: 'MySQL 8, PostgreSQL 15 & SQL Server', after: ' with zero downtime.', tone: 'indigo' },
      { id: 's3', meta: 'Trang 2 · Thực thể trùng tên viết tắt', before: 'Previously interned at ', mark: 'GO Logistics Corp (Công ty vận tải GO)', after: ' as business analyst.', tone: 'amber' },
    ],
    suggestions: [
      { id: 's1', name: 'Kiểm soát truy cập RBAC & API Security', code: 'SKL-SEC-RBAC', confidence: 0.93, kind: 'proposed', evidence: 'Trang 1: “...RESTful API & RBAC Security Policies...”', reason: '' },
      { id: 's2', name: 'Quản trị & Tối ưu Đa CSDL (Multi-DBMS)', code: 'SKL-DATA-MULTIDB', confidence: 0.91, kind: 'proposed', evidence: 'Trang 1: “...MySQL 8, PostgreSQL 15 & SQL Server...”', reason: '' },
      { id: 's3', name: 'Ngôn ngữ Go (Trùng tên doanh nghiệp)', code: 'CHUA-DU-CAN-CU', confidence: 0.22, kind: 'abstained', evidence: 'Trang 2: “...interned at GO Logistics Corp...”', note: 'Phân biệt tên doanh nghiệp “GO Logistics” với ngôn ngữ lập trình Go — hệ thống chủ động không đề xuất.' },
    ],
  },
  huy: {
    file: 'cv_do_gia_huy_v1.pdf',
    version: 1,
    consent: 'missing',
    label: 'Đỗ Gia Huy · Chưa đồng ý xử lý CV',
    blocks: [],
    suggestions: [],
  },
};

const INITIAL_OFFICIAL = [
  { name: 'PHP 8.3', code: 'SKL-PHP-CORE', by: 'Chủ hồ sơ · Khai báo thủ công' },
  { name: 'SQL & Thiết kế CSDL quan hệ', code: 'SKL-DATA-SQL', by: 'HR Specialist · Chứng chỉ xác minh' },
];

const TAXONOMY_OPTIONS = [
  ['SKL-PHP-LARAVEL', 'Laravel Framework'],
  ['SKL-ARCH-MODULAR', 'Kiến trúc Modular Monolith'],
  ['SKL-ARCH-OUTBOX', 'Transactional Outbox & Idempotency'],
  ['SKL-SEC-RBAC', 'Kiểm soát truy cập RBAC/Policy'],
  ['SKL-DATA-MULTIDB', 'Quản trị & Tối ưu Đa CSDL'],
];

export default function SkillsAiMockApp({ initialContext = {}, onLogAudit, onNotify }) {
  const [cvKey, setCvKey] = useState('khoi');
  const [consentMode, setConsentMode] = useState('granted');
  const [statusMsg, setStatusMsg] = useState(
    'Đã xác nhận đồng ý xử lý CV · Sẵn sàng đối chiếu (Phiên bản nguồn v4 · Hoàn tất phân tích)'
  );
  const [isRunning, setIsRunning] = useState(false);
  const [activeSpan, setActiveSpan] = useState(null);
  const [suggestions, setSuggestions] = useState(() => structuredClone(CV_PRESETS.khoi.suggestions));
  const [official, setOfficial] = useState(() => structuredClone(INITIAL_OFFICIAL));

  const [editTargetId, setEditTargetId] = useState(null);
  const [selectedTax, setSelectedTax] = useState(`${TAXONOMY_OPTIONS[0][0]}|${TAXONOMY_OPTIONS[0][1]}`);
  const [rejectTargetId, setRejectTargetId] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  const activeCv = CV_PRESETS[cvKey];

  const switchCv = (key) => {
    const preset = CV_PRESETS[key];
    setCvKey(key);
    setSuggestions(structuredClone(preset.suggestions));
    setActiveSpan(null);
    handleConsentChange(preset.consent, preset.file, preset.version);
  };

  const handleConsentChange = (mode, fileName = activeCv.file, ver = activeCv.version) => {
    setConsentMode(mode);
    setIsRunning(false);
    const msgs = {
      granted: `Đã xác nhận đồng ý xử lý · Tệp ${fileName} (Phiên bản v${ver}) đã sẵn sàng đối chiếu.`,
      missing: `Không thể phân tích: Tệp ${fileName} chưa được nhân viên xác nhận đồng ý xử lý tự động.`,
      revoked: `Quyền xử lý đối với ${fileName} đã bị thu hồi: toàn bộ đề xuất cũ đã hết hiệu lực, hồ sơ kỹ năng chính thức giữ nguyên.`,
      model_down: 'Dịch vụ phân tích nội bộ tạm thời không phản hồi (503). Hồ sơ nhân sự gốc vẫn hoạt động bình thường.',
    };
    setStatusMsg(msgs[mode] || msgs.granted);
  };

  const rerunJob = () => {
    if (consentMode !== 'granted') return;
    setIsRunning(true);
    setStatusMsg(`Đang phân tích ${activeCv.file}: kiểm tra quyền đồng ý → trích đoạn kỹ năng → đối chiếu từ điển v2026.1...`);
    setTimeout(() => {
      setIsRunning(false);
      setActiveSpan('s1');
      setStatusMsg(`Đã hoàn tất phân tích ${activeCv.file} (Phiên bản nguồn v${activeCv.version}).`);
      onLogAudit?.('skill.analysis.completed', activeCv.file, `Phiên bản nguồn v${activeCv.version} · Chờ nhân sự kiểm duyệt`);
    }, 400);
  };

  const acceptSkill = (id, overrideCode, overrideName) => {
    const found = suggestions.find((s) => s.id === id);
    if (!found) return;
    const finalCode = overrideCode || found.code;
    const finalName = overrideName || found.name;

    setSuggestions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, code: finalCode, name: finalName, kind: 'accepted' } : s))
    );
    setOfficial((prev) => {
      if (prev.some((o) => o.code === finalCode)) return prev;
      return [{ name: finalName, code: finalCode, by: `Bạn xác nhận (${activeCv.file} · v${activeCv.version})` }, ...prev];
    });
    setStatusMsg(`Đã xác nhận "${finalName}" (${finalCode}) vào Hồ sơ kỹ năng chính thức.`);
    onLogAudit?.('skill.suggestion.accepted', finalCode, `Đưa "${finalName}" vào emp_employee_skills`);
    onNotify?.(`Đã xác nhận kỹ năng ${finalName} (${finalCode}) vào hồ sơ chính thức.`);
  };

  const confirmReject = () => {
    const reason = rejectReason.trim() || 'Không phản ánh đúng năng lực thực tế';
    const found = suggestions.find((s) => s.id === rejectTargetId);
    setSuggestions((prev) =>
      prev.map((s) => (s.id === rejectTargetId ? { ...s, kind: 'rejected', reason } : s))
    );
    setRejectTargetId(null);
    setRejectReason('');
    setStatusMsg(`Đã từ chối đề xuất "${found?.name ?? ''}" kèm lý do kiểm toán (không ghi vào hồ sơ chính thức).`);
    onLogAudit?.('skill.suggestion.rejected', found?.code || 'skill', `Lý do: ${reason}`);
  };

  const resetAll = () => {
    setCvKey('khoi');
    setSuggestions(structuredClone(CV_PRESETS.khoi.suggestions));
    setOfficial(structuredClone(INITIAL_OFFICIAL));
    setConsentMode('granted');
    setActiveSpan(null);
    setIsRunning(false);
    setStatusMsg('Đã khôi phục dữ liệu đối chiếu kỹ năng về trạng thái ban đầu.');
  };

  const pendingCount = suggestions.filter((s) => s.kind === 'proposed').length;
  const bannerCls = isRunning
    ? 'border-indigo-200 bg-indigo-50 text-indigo-950'
    : consentMode === 'granted'
    ? 'border-emerald-200 bg-emerald-50/90 text-emerald-950'
    : consentMode === 'missing'
    ? 'border-rose-300 bg-rose-50 text-rose-950'
    : consentMode === 'revoked'
    ? 'border-amber-300 bg-amber-50 text-amber-950'
    : 'border-slate-300 bg-slate-100 text-slate-900';

  return (
    <div className="space-y-5">
      <header className="hr-hero !border-t-violet-600">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-violet-100 px-2.5 py-0.5 text-xs font-bold text-violet-900">Phân tích kỹ năng</span>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">Cần nhân sự xác nhận</span>
              {initialContext.actorName && (
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                  Người duyệt: {initialContext.actorName}
                </span>
              )}
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Phân tích &amp; chuẩn hóa kỹ năng từ hồ sơ CV</h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Chọn hồ sơ CV"
              value={cvKey}
              onChange={(e) => switchCv(e.target.value)}
              className="min-h-[42px] rounded-lg border border-indigo-300 bg-white px-3 py-2 text-xs font-bold text-indigo-950 shadow-sm"
            >
              {Object.entries(CV_PRESETS).map(([k, p]) => (
                <option key={k} value={k}>{p.label}</option>
              ))}
            </select>
            <select
              id="mock-consent-state"
              aria-label="Trạng thái quyền xử lý CV"
              value={consentMode}
              onChange={(e) => handleConsentChange(e.target.value)}
              className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm"
            >
              <option value="granted">Đã đồng ý xử lý</option>
              <option value="missing">Chưa đồng ý xử lý</option>
              <option value="revoked">Đã thu hồi đồng ý</option>
              <option value="model_down">Dịch vụ phân tích gián đoạn</option>
            </select>
            <button type="button" onClick={rerunJob} className="hr-btn-primary text-xs">
              <RefreshCw className={`h-3.5 w-3.5 ${isRunning ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Phân tích lại</span>
            </button>
            <button type="button" onClick={resetAll} className="hr-btn-secondary text-xs">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Đặt lại</span>
            </button>
          </div>
        </div>

        <div role="status" aria-live="polite" aria-atomic="true" className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs ${bannerCls}`}>
          <span className="font-semibold">{statusMsg}</span>
          <span className="text-[11px] opacity-80">Từ điển v2026.1</span>
        </div>
      </header>

      {consentMode !== 'granted' ? (
        <div className="hr-card flex flex-col items-center justify-center border-rose-200 bg-rose-50/40 p-10 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-3 text-base font-extrabold text-slate-900">Đã chặn hiển thị &amp; công bố kết quả AI theo quy tắc bảo mật</h2>
          <p className="mt-1 max-w-lg text-xs text-slate-600">{statusMsg}</p>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-12">
          <section aria-labelledby="cv-preview-heading" className="hr-card flex flex-col overflow-hidden lg:col-span-4">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 id="cv-preview-heading" className="text-xs font-bold text-slate-900">{activeCv.file}</h2>
                  <p className="hr-mono text-[11px] text-slate-500">source_version={activeCv.version} · consent=granted</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">Private Disk</span>
            </div>

            <div className="space-y-3.5 p-4 text-xs leading-relaxed text-slate-700">
              {activeCv.blocks.map((b) => (
                <div key={b.id} className={`rounded-lg border p-3 ${b.tone === 'amber' ? 'border-amber-200/80 bg-amber-50/40' : 'border-slate-100 bg-slate-50/70'}`}>
                  <p className={`hr-mono text-[10px] font-bold uppercase ${b.tone === 'amber' ? 'text-amber-700' : 'text-slate-400'}`}>{b.meta}</p>
                  <p className="mt-1">
                    {b.before}
                    <mark className={`rounded px-1 py-0.5 font-semibold transition-all ${
                      b.tone === 'amber' ? 'bg-amber-200/80 text-amber-950' : b.tone === 'slate' ? 'bg-slate-200 text-slate-900' : 'bg-indigo-100 text-indigo-950'
                    } ${activeSpan === b.id ? 'ring-2 ring-indigo-600' : ''}`}>
                      {b.mark}
                    </mark>
                    {b.after}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="ai-suggestions-heading" className="space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between px-1">
              <h2 id="ai-suggestions-heading" className="text-sm font-extrabold text-slate-900">Đề xuất chờ duyệt ({pendingCount})</h2>
              <span className="hr-mono text-[11px] text-slate-500">taxonomy=v2026.1</span>
            </div>

            <div className="space-y-3">
              {suggestions.map((s) => {
                const pct = Math.round(s.confidence * 100);
                const borderCls = s.kind === 'accepted'
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : s.kind === 'rejected'
                  ? 'border-rose-200 bg-rose-50/30 opacity-80'
                  : s.kind === 'abstained'
                  ? 'border-amber-200 bg-amber-50/40'
                  : 'border-slate-200 bg-white';

                return (
                  <article key={s.id} className={`hr-card ${borderCls} p-4 transition-colors`}>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h3 className="text-sm font-extrabold text-slate-900">{s.name}</h3>
                          <span className="hr-mono rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-indigo-800">{s.code}</span>
                        </div>
                        {s.kind === 'proposed' && <span className="inline-block rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-900">Đề xuất · Chờ xác nhận</span>}
                        {s.kind === 'accepted' && <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900">Đã xác nhận vào hồ sơ</span>}
                        {s.kind === 'rejected' && <span className="inline-block rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-900">Đã từ chối</span>}
                        {s.kind === 'abstained' && <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">Giữ lại · Không tự đề xuất</span>}
                        {s.kind === 'unknown' && <span className="inline-block rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-800">Ngoài danh mục chuẩn</span>}
                      </div>

                      <div className="w-20 text-right">
                        <span className={`hr-mono text-xs font-extrabold ${pct >= 80 ? 'text-emerald-700' : 'text-amber-700'}`}>{pct}%</span>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                          <div className={`h-full rounded-full ${pct >= 80 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveSpan(s.id)}
                      className="mt-2.5 w-full cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/40"
                    >
                      <strong className="text-slate-900">Soi bằng chứng CV:</strong> {s.evidence}
                    </button>

                    {s.note && <p className="mt-2 text-xs text-slate-600">{s.note}</p>}
                    {s.kind === 'rejected' && s.reason && <p className="mt-2 text-xs font-medium text-rose-800">Lý do từ chối: {s.reason}</p>}

                    {s.kind === 'proposed' && (
                      <div className="mt-3 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-3">
                        <button type="button" onClick={() => { setRejectTargetId(s.id); setRejectReason(''); }} className="min-h-[36px] cursor-pointer rounded-lg border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800 hover:bg-rose-100">
                          Từ chối
                        </button>
                        <button type="button" onClick={() => setEditTargetId(s.id)} className="hr-btn-secondary min-h-[36px] px-3 py-1 text-xs">
                          Chỉnh mã chuẩn
                        </button>
                        <button type="button" onClick={() => acceptSkill(s.id)} className="min-h-[36px] cursor-pointer rounded-lg bg-emerald-600 px-3 py-1 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700">
                          Chấp nhận
                        </button>
                      </div>
                    )}

                    {s.kind === 'unknown' && (
                      <div className="mt-3 flex justify-end border-t border-slate-100 pt-3">
                        <button type="button" onClick={() => setEditTargetId(s.id)} className="hr-btn-secondary min-h-[36px] px-3 py-1 text-xs">
                          Ánh xạ thủ công sang mã chuẩn
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          <aside className="space-y-4 lg:col-span-3">
            <section aria-labelledby="official-skills-heading" className="hr-card p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 id="official-skills-heading" className="text-sm font-extrabold text-slate-900">Hồ sơ chính thức</h2>
                <span className="hr-mono rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">{official.length}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">Chỉ ghi nhận kỹ năng đã có người xác nhận (tách bạch khỏi gợi ý AI).</p>
              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                {official.map((item) => (
                  <li key={item.code} className="py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-bold text-slate-900">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                        <span>{item.name}</span>
                      </span>
                      <span className="hr-mono rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-bold text-emerald-800">{item.code}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500">{item.by}</p>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      )}

      <ConfirmDialog open={Boolean(editTargetId)} onClose={() => setEditTargetId(null)} titleId="edit-skill-title" title="Chỉnh mã kỹ năng chuẩn trước khi xác nhận">
        <p className="mt-1 text-xs text-slate-600">Ánh xạ lại gợi ý sang đúng mã trong từ điển <span className="hr-mono">taxonomy v2026.1</span>.</p>
        <div className="mt-4 space-y-3">
          <div>
            <label htmlFor="mock-taxonomy-select" className="mb-1 block text-xs font-semibold text-slate-700">Chọn mã kỹ năng chuẩn</label>
            <select id="mock-taxonomy-select" value={selectedTax} onChange={(e) => setSelectedTax(e.target.value)} className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
              {TAXONOMY_OPTIONS.map(([code, name]) => (
                <option key={code} value={`${code}|${name}`}>{code} — {name}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setEditTargetId(null)} className="hr-btn-secondary">Hủy</button>
            <button
              type="button"
              onClick={() => {
                const [code, name] = selectedTax.split('|');
                const target = editTargetId;
                setEditTargetId(null);
                if (target) acceptSkill(target, code, name);
              }}
              className="hr-btn-primary"
            >
              Cập nhật &amp; Xác nhận
            </button>
          </div>
        </div>
      </ConfirmDialog>

      <ConfirmDialog open={Boolean(rejectTargetId)} onClose={() => setRejectTargetId(null)} titleId="reject-skill-title" title="Từ chối đề xuất kỹ năng">
        <p className="mt-1 text-xs text-slate-600">Lưu lý do từ chối để đối soát; kỹ năng bị từ chối tuyệt đối không ghi vào hồ sơ chính thức.</p>
        <div className="mt-4 space-y-3">
          <div>
            <label htmlFor="mock-reject-skill-reason" className="mb-1 block text-xs font-semibold text-slate-700">Lý do từ chối <span className="text-rose-600">*</span></label>
            <textarea id="mock-reject-skill-reason" rows={3} value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} placeholder="VD: Chỉ tham gia review tài liệu, chưa trực tiếp triển khai..." className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setRejectTargetId(null)} className="hr-btn-secondary">Đóng</button>
            <button type="button" onClick={confirmReject} className="inline-flex min-h-[42px] cursor-pointer items-center rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700">
              Xác nhận từ chối
            </button>
          </div>
        </div>
      </ConfirmDialog>
    </div>
  );
}
