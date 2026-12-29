@include('employees::components.design-system')
<style>
.hr-flow {
  --line: var(--hr-border, #e2e8f0);
  color: var(--hr-ink, #0f172a);
  font-size: 14px;
  margin-top: 4px;
}
.hr-flow h1 {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--hr-ink, #0f172a);
}
.hr-flow h2 {
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: -0.01em;
  color: var(--hr-ink, #0f172a);
  margin-bottom: 12px;
}
.hr-flow .split {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(320px, 1fr);
  align-items: start;
  gap: 22px;
  margin-top: 20px;
}
.hr-flow .panel {
  background: var(--hr-surface, #ffffff);
  border: 1px solid var(--line);
  border-radius: var(--hr-radius-lg, 1.125rem);
  padding: 22px;
  margin-bottom: 18px;
  box-shadow: var(--hr-shadow-card);
  overflow-wrap: anywhere;
}
.hr-flow label {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--hr-ink-secondary, #334155);
  margin: 12px 0;
}
.hr-flow :is(input:not([type=checkbox]), select, textarea) {
  display: block;
  width: 100%;
  min-height: 44px;
  border: 1px solid var(--hr-border-strong, #cbd5e1);
  border-radius: var(--hr-radius-sm, 0.625rem);
  padding: 8px 12px;
  background: var(--hr-surface, #ffffff);
  color: var(--hr-ink, #0f172a);
  font-size: 0.875rem;
  font-weight: 400;
  margin-top: 6px;
  box-shadow: 0 1px 2px rgb(15 23 42 / 0.03);
  transition: border-color 150ms ease, box-shadow 150ms ease;
}
.hr-flow :is(input:not([type=checkbox]), select, textarea):hover {
  border-color: #94a3b8;
}
.hr-flow :user-invalid {
  border-color: var(--hr-danger, #dc2626);
  outline: 2px solid rgb(220 38 38 / 0.25);
}
.hr-flow button,
.hr-flow .cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-height: 44px;
  padding: 10px 18px;
  border-radius: var(--hr-radius-sm, 0.625rem);
  background: linear-gradient(180deg, #5a52f0 0%, var(--hr-primary, #4f46e5) 100%);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: var(--hr-shadow-btn);
  transition: background-color 150ms ease, box-shadow 150ms ease, scale 120ms ease;
}
.hr-flow button:hover,
.hr-flow .cta:hover {
  background: var(--hr-primary-hover, #4338ca);
}
.hr-flow button.danger {
  background: linear-gradient(180deg, #ef4444 0%, var(--hr-danger, #dc2626) 100%);
  box-shadow: 0 1px 2px rgb(15 23 42 / 0.08), 0 3px 10px -2px rgb(220 38 38 / 0.28);
}
.hr-flow button.danger:hover {
  background: var(--hr-danger-hover, #b91c1c);
}
.hr-flow button.secondary {
  background: #ffffff;
  color: var(--hr-ink-secondary, #334155);
  border: 1px solid var(--hr-border-strong, #cbd5e1);
  box-shadow: 0 1px 2px rgb(15 23 42 / 0.04);
}
.hr-flow button.secondary:hover {
  background: var(--hr-bg, #f8fafc);
  color: var(--hr-ink, #0f172a);
}
.hr-flow .workflow-date {
  position: relative;
  margin-top: 12px;
}
.hr-flow .workflow-date label {
  margin: 0;
}
.hr-flow .workflow-date input[type=text] {
  padding-right: 48px;
}
.hr-flow .workflow-date span {
  position: absolute;
  right: 1px;
  bottom: 1px;
}
.hr-flow .workflow-date input[type=date] {
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  margin: 0;
}
.hr-flow .workflow-date button {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  min-height: 42px;
  padding: 0;
  background: var(--hr-surface, #ffffff);
  color: var(--hr-primary, #4f46e5);
  box-shadow: none;
  border-radius: 0 var(--hr-radius-sm, 0.625rem) var(--hr-radius-sm, 0.625rem) 0;
}
.hr-flow .workflow-date button:hover {
  background: var(--hr-primary-soft, #eef2ff);
}
.hr-flow .line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 12px;
  border: 1px solid transparent;
  border-top-color: var(--line);
  border-radius: 10px;
  flex-wrap: wrap;
  transition: background-color 150ms ease, border-color 150ms ease;
}
.hr-flow .line:hover {
  background: #f8fafc;
  border-color: #e2e8f0;
}
.hr-flow small {
  display: block;
  color: var(--hr-ink-muted, #475569);
  font-size: 0.8125rem;
  margin: 3px 0;
}
.hr-flow .badge {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-weight: 600;
  font-size: 0.75rem;
  color: var(--hr-primary-ink, #3730a3);
  background: var(--hr-primary-soft, #eef2ff);
  border: 1px solid #c7d2fe;
  padding: 4px 11px;
  border-radius: 9999px;
}
.hr-flow .badge[data-tone="emerald"] {
  color: #065f46;
  background: #ecfdf5;
  border-color: #a7f3d0;
}
.hr-flow .badge[data-tone="amber"] {
  color: #92400e;
  background: #fffbeb;
  border-color: #fde68a;
}
.hr-flow .badge[data-tone="rose"] {
  color: #9f1239;
  background: #fff1f2;
  border-color: #fecdd3;
}
.hr-flow .badge[data-tone="slate"] {
  color: #334155;
  background: #f1f5f9;
  border-color: #cbd5e1;
}
.hr-flow .note {
  padding: 13px 16px;
  background: var(--hr-warning-bg, #fffbeb);
  border: 1px solid var(--hr-warning-border, #fde68a);
  color: #92400e;
  border-radius: var(--hr-radius-md, 0.875rem);
  margin: 12px 0;
}
.hr-flow a:not(.cta) {
  color: var(--hr-primary, #4f46e5);
  font-weight: 600;
}
@media (max-width: 860px) {
  .hr-flow .split {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
