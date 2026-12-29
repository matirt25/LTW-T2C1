import React, { useEffect, useRef } from 'react';
import { Info, ShieldAlert, X } from 'lucide-react';

export function DisclosureBanner({ badge, summary, codeTag, children }) {
  return (
    <details className="hr-disclosure border-amber-200 bg-amber-50/70">
      <summary className="justify-between">
        <span className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-white px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
            {badge}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-950">
            <Info className="h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
            <span>{summary}</span>
          </span>
        </span>
        {codeTag && <span className="hr-mono text-[11px] text-amber-800">{codeTag}</span>}
      </summary>
      <div className="border-t border-amber-200/80 bg-white px-4 py-3 text-xs text-slate-700">
        {children}
      </div>
    </details>
  );
}

export function ConfirmDialog({ open, onClose, titleId, title, maxWidth = 'max-w-md', children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      if (typeof dlg.showModal === 'function') dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose?.();
      }}
      onClose={() => onClose?.()}
      aria-labelledby={titleId}
      className={`m-auto w-full ${maxWidth} rounded-2xl border border-slate-200 bg-white p-6`}
    >
      <div className="flex items-start justify-between gap-3">
        <h1 id={titleId} className="text-lg font-extrabold text-slate-900">
          {title}
        </h1>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hộp thoại"
          className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {children}
    </dialog>
  );
}

export function StatusPill({ tone = 'indigo', children }) {
  const styles = {
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    amber: 'border-amber-200 bg-amber-50 text-amber-900',
    indigo: 'border-indigo-200 bg-indigo-50 text-indigo-800',
    rose: 'border-rose-200 bg-rose-50 text-rose-800',
    slate: 'border-slate-200 bg-slate-100 text-slate-700',
  };
  const dot = {
    emerald: 'bg-emerald-600',
    amber: 'bg-amber-500',
    indigo: 'bg-indigo-600',
    rose: 'bg-rose-600',
    slate: 'bg-slate-500',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${styles[tone] || styles.indigo}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot[tone] || dot.indigo}`} aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}

export function RoleNoticeBanner({ role }) {
  if (!role) return null;
  const palette = {
    hr: {
      wrap: 'border-indigo-200 bg-gradient-to-r from-indigo-50 via-violet-50/70 to-white text-indigo-950',
      icon: 'text-indigo-600',
      pill: 'bg-indigo-600 text-white',
    },
    manager: {
      wrap: 'border-teal-200 bg-gradient-to-r from-teal-50 via-cyan-50/70 to-white text-teal-950',
      icon: 'text-teal-600',
      pill: 'bg-teal-600 text-white',
    },
    employee: {
      wrap: 'border-emerald-200 bg-gradient-to-r from-emerald-50 via-teal-50/60 to-white text-emerald-950',
      icon: 'text-emerald-600',
      pill: 'bg-emerald-600 text-white',
    },
    ai_delegate: {
      wrap: 'border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50/70 to-white text-amber-950',
      icon: 'text-orange-600',
      pill: 'bg-orange-600 text-white',
    },
  };
  const style = palette[role.id] || palette.hr;
  return (
    <div className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2 text-xs shadow-sm ${style.wrap}`}>
      <div className="flex items-center gap-2">
        <ShieldAlert className={`h-4 w-4 shrink-0 ${style.icon}`} aria-hidden="true" />
        <span className="font-bold">{role.label}</span>
      </div>
      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-sm ${style.pill}`}>
        {role.badge}
      </span>
    </div>
  );
}
