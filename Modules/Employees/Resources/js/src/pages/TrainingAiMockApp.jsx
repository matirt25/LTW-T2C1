import React, { useMemo, useState } from 'react';
import { RotateCcw, BookOpen, CheckCircle2, Plus, X } from 'lucide-react';
import { DisclosureBanner } from '../components/SharedUI';

const CATALOG = [
  {
    code: 'CRS-ARCH-201',
    goal: 'arch',
    title: 'Thiết kế Modular Monolith & Hàng đợi giao dịch (Transactional Outbox)',
    targetSkill: 'Kiến trúc phân tán',
    prereq: 'PHP 8.3 (Đạt) · Laravel Core (Đạt)',
    match: 96,
    duration: '12 giờ · Đang mở đăng ký',
    reason: 'Bù trực tiếp khoảng trống kỹ năng đồng bộ sự kiện liên phân hệ theo mục tiêu Kiến trúc phân tán.',
  },
  {
    code: 'CRS-SEC-105',
    goal: 'sec',
    title: 'Kiểm soát truy cập RBAC/Policy & Bảo vệ dữ liệu nhạy cảm (PII)',
    targetSkill: 'Bảo mật & PII',
    prereq: 'PHP 8.3 (Đạt)',
    match: 92,
    duration: '8 giờ · Đang mở đăng ký',
    reason: 'Củng cố trực tiếp kỹ thuật tách quyền PII, chống IDOR và kiểm toán truy cập tài liệu riêng tư.',
  },
  {
    code: 'CRS-DB-210',
    goal: 'db',
    title: 'Tối ưu truy vấn & Khóa đồng thời trên MySQL, PostgreSQL, SQL Server',
    targetSkill: 'Tối ưu đa CSDL',
    prereq: 'SQL & DB Design (Đạt)',
    match: 89,
    duration: '10 giờ · Đang mở đăng ký',
    reason: 'Đáp ứng mục tiêu vận hành đa hệ quản trị CSDL, xử lý khóa bi quan/lạc quan và hiệu lực thời gian.',
  },
  {
    code: 'CRS-ARCH-240',
    goal: 'arch',
    title: 'Thiết kế API Idempotency & Đối soát trạng thái bất đồng bộ',
    targetSkill: 'Kiến trúc phân tán',
    prereq: 'PHP 8.3 (Đạt) · SQL & DB Design (Đạt)',
    match: 85,
    duration: '6 giờ · Đang mở đăng ký',
    reason: 'Nâng cao năng lực chống ghi trùng khi client/worker retry trên môi trường phân tán.',
  },
];

const GOALS = [
  { id: 'arch', label: 'Kiến trúc phân tán' },
  { id: 'sec', label: 'Bảo mật & PII' },
  { id: 'db', label: 'Tối ưu đa CSDL' },
];

export default function TrainingAiMockApp({ initialContext = {} }) {
  const [scenario, setScenario] = useState('ready');
  const [selectedGoals, setSelectedGoals] = useState(() => new Set(['arch', 'sec', 'db']));
  const [plan, setPlan] = useState([]);
  const [dismissed, setDismissed] = useState(() => new Set());
  const [toast, setToast] = useState('');

  const filtered = useMemo(
    () => CATALOG.filter((c) => selectedGoals.has(c.goal) && !dismissed.has(c.code)).slice(0, 5),
    [selectedGoals, dismissed]
  );

  const toggleGoal = (goalId) => {
    setSelectedGoals((prev) => {
      const next = new Set(prev);
      if (next.has(goalId)) next.delete(goalId);
      else next.add(goalId);
      return next;
    });
  };

  const addToPlan = (course) => {
    if (plan.some((p) => p.code === course.code) || plan.length >= 5) return;
    setPlan((prev) => [...prev, course]);
    setToast(`Đã thêm "${course.code}" vào kế hoạch học tập tự nguyện (không tự động ghi danh).`);
  };

  const removeFromPlan = (code) => {
    setPlan((prev) => prev.filter((p) => p.code !== code));
  };

  const dismissCourse = (code) => {
    setDismissed((prev) => new Set(prev).add(code));
    removeFromPlan(code);
    setToast(`Đã ẩn khóa học ${code} khỏi danh sách gợi ý.`);
  };

  const resetAll = () => {
    setScenario('ready');
    setSelectedGoals(new Set(['arch', 'sec', 'db']));
    setPlan([]);
    setDismissed(new Set());
    setToast('Đã khôi phục danh sách gợi ý khóa học về trạng thái ban đầu.');
  };

  return (
    <div className="space-y-5">
      <header className="hr-hero !border-t-orange-500">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-900">Đào tạo &amp; Phát triển</span>
              <span className="rounded-full border border-indigo-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-indigo-700">Tối đa 5 gợi ý · Tự nguyện</span>
              {initialContext.actorName && (
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                  Nhân sự: {initialContext.actorName}
                </span>
              )}
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Gợi ý lộ trình đào tạo nội bộ</h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="mock-training-state" className="sr-only">Chế độ xem điều kiện hồ sơ</label>
            <select
              id="mock-training-state"
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm"
            >
              <option value="ready">Đủ điều kiện (Xếp hạng theo mục tiêu chọn)</option>
              <option value="no_skills">Chưa có kỹ năng xác nhận</option>
              <option value="no_match">Không có khóa khớp tiên quyết</option>
              <option value="opt_out">Ẩn lịch sử tương tác (Opt-out)</option>
            </select>
            <button type="button" onClick={resetAll} className="hr-btn-secondary text-xs">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Đặt lại</span>
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div role="status" aria-live="polite" aria-atomic="true" className="flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-xs font-semibold text-indigo-950">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        <aside className="space-y-4 lg:col-span-4">
          <section aria-labelledby="goal-context-heading" className="hr-card space-y-4 p-5">
            <h2 id="goal-context-heading" className="text-sm font-extrabold text-slate-900">1. Hồ sơ đầu vào &amp; Mục tiêu tự chọn</h2>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Kỹ năng chính thức đã xác minh</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900">✓ PHP 8.3</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900">✓ SQL &amp; DB Design</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900">✓ Laravel Core</span>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Chọn mục tiêu phát triển (nhấn để lọc)</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {GOALS.map((g) => {
                  const active = selectedGoals.has(g.id);
                  return (
                    <button
                      key={g.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleGoal(g.id)}
                      className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {g.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <details className="hr-disclosure bg-slate-50/70">
              <summary>Đã lọc bỏ 3 khóa không đủ điều kiện</summary>
              <ul className="space-y-1.5 border-t border-slate-200 px-3.5 py-2.5 text-xs text-slate-600">
                <li><span className="font-semibold text-rose-700">[Ngừng mở]</span> CRS-LEG-090 — Quản trị Monolith cũ</li>
                <li><span className="font-semibold text-rose-700">[Đã đóng kỳ]</span> CRS-OPS-101 — Vận hành On-Prem đợt 2025</li>
                <li><span className="font-semibold text-amber-800">[Thiếu tiên quyết]</span> CRS-K8S-302 — Yêu cầu chứng chỉ Docker cơ bản</li>
              </ul>
            </details>
          </section>

          <section aria-labelledby="voluntary-plan-heading" className="hr-card border-indigo-200 p-5">
            <div className="flex items-center justify-between">
              <h2 id="voluntary-plan-heading" className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
                <BookOpen className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                <span>2. Kế hoạch tự nguyện</span>
              </h2>
              <span className="hr-mono rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-800">{plan.length}/5</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">Danh sách lưu nháp cá nhân — không tự động đăng ký lớp hay sửa lịch công tác.</p>
            <ul className="mt-3 divide-y divide-slate-100 text-xs">
              {plan.length === 0 ? (
                <li className="py-4 text-center text-slate-400">Chưa chọn khóa học nào. Nhấn “Thêm vào kế hoạch” ở danh sách bên phải.</li>
              ) : (
                plan.map((c) => (
                  <li key={c.code} className="flex items-center justify-between gap-2 py-2.5">
                    <div>
                      <p className="hr-mono text-[11px] font-bold text-indigo-700">{c.code}</p>
                      <p className="font-semibold text-slate-900">{c.title}</p>
                    </div>
                    <button type="button" onClick={() => removeFromPlan(c.code)} className="cursor-pointer rounded-md p-1 text-rose-700 hover:bg-rose-50" aria-label={`Gỡ ${c.code}`}>
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))
              )}
            </ul>
          </section>
        </aside>

        <section aria-labelledby="rec-list-heading" className="space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <h2 id="rec-list-heading" className="text-base font-extrabold text-slate-900">
              Khóa học đề xuất phù hợp nhất ({scenario === 'no_skills' || scenario === 'no_match' ? 0 : filtered.length} / tối đa 5)
            </h2>
            <span className="text-xs text-slate-500">Tối đa 5 khóa phù hợp nhất</span>
          </div>

          {scenario === 'no_skills' && (
            <div role="status" className="hr-card border-amber-200 bg-amber-50 p-6 text-sm text-amber-950">
              <p className="font-extrabold">Chưa có dữ liệu kỹ năng chính thức</p>
              <p className="mt-1 text-xs">Hồ sơ hiện chưa có kỹ năng nào được xác nhận. Hãy xác nhận kỹ năng tại mục Phân tích kỹ năng trước khi xem gợi ý khóa học.</p>
            </div>
          )}

          {scenario !== 'no_skills' && (scenario === 'no_match' || filtered.length === 0) && (
            <div role="status" className="hr-card border-amber-200 bg-amber-50 p-6 text-sm text-amber-950">
              <p className="font-extrabold">Chưa tìm thấy khóa học phù hợp</p>
              <p className="mt-1 text-xs">Sau khi lọc các khóa đã ngừng mở và điều kiện tiên quyết theo mục tiêu đã chọn, hiện chưa có khóa học nào phù hợp để đề xuất.</p>
            </div>
          )}

          {scenario === 'opt_out' && filtered.length > 0 && (
            <div role="status" className="hr-card border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
              <p className="font-bold">Chế độ Opt-out hành vi đang bật</p>
              <p className="mt-0.5">Xếp hạng bên dưới chỉ dựa thuần túy trên kỹ năng đã xác nhận + mục tiêu tự chọn, hoàn toàn không đọc lịch sử lượt xem đào tạo trước đó.</p>
            </div>
          )}

          {scenario !== 'no_skills' && scenario !== 'no_match' && filtered.length > 0 && (
            <div className="space-y-3.5">
              {filtered.map((course, idx) => {
                const inPlan = plan.some((p) => p.code === course.code);
                return (
                  <article key={course.code} className="hr-card p-5 transition-shadow hover:shadow-md">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-extrabold text-white">#{idx + 1}</span>
                          <span className="hr-mono rounded bg-indigo-50 px-2 py-0.5 text-xs font-bold text-indigo-800">{course.code}</span>
                          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">{course.duration}</span>
                        </div>
                        <h3 className="text-base font-extrabold text-slate-900">{course.title}</h3>
                      </div>

                      <div className="w-24 text-right">
                        <span className="block text-[10px] font-bold uppercase text-slate-400">Độ khớp</span>
                        <span className="hr-mono text-sm font-extrabold text-indigo-700">{course.match}%</span>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                          <div className="h-full rounded-full bg-indigo-600" style={{ width: `${course.match}%` }} />
                        </div>
                      </div>
                    </div>

                    <dl className="mt-3.5 grid gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 text-xs sm:grid-cols-2">
                      <div>
                        <dt className="font-semibold text-slate-500">Mục tiêu bù đắp</dt>
                        <dd className="mt-0.5 font-bold text-slate-900">{course.targetSkill}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-500">Điều kiện tiên quyết</dt>
                        <dd className="mt-0.5 font-semibold text-emerald-800">✓ {course.prereq}</dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="font-semibold text-slate-500">Giải thích lý do đề xuất</dt>
                        <dd className="mt-0.5 text-slate-700">{course.reason}</dd>
                      </div>
                    </dl>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <span className="text-xs text-slate-500">Tự nguyện · Không tự động ghi danh vào lớp học</span>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => dismissCourse(course.code)} className="hr-btn-secondary min-h-[36px] px-3 py-1 text-xs">
                          Ẩn gợi ý
                        </button>
                        {inPlan ? (
                          <span className="inline-flex min-h-[36px] items-center rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                            ✓ Đã trong kế hoạch
                          </span>
                        ) : (
                          <button type="button" onClick={() => addToPlan(course)} className="hr-btn-primary min-h-[36px] px-3.5 py-1 text-xs">
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Thêm vào kế hoạch</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
