import { useEffect, useState, type ReactNode } from 'react';
import { AlertTriangle, BookmarkCheck, Lightbulb, Landmark, X } from 'lucide-react';

export function Bar({ value, tone, thick, label }: { value: number; tone?: 'red' | 'amber'; thick?: boolean; label?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={`bar ${tone ?? ''} ${thick ? 'thick' : ''}`} role="progressbar" aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <i style={{ width: `${v}%` }} />
    </div>
  );
}

export function Tabs<T extends string>({ value, onChange, items }: { value: T; onChange: (v: T) => void; items: [T, string][] }) {
  return (
    <div className="tabs" role="tablist">
      {items.map(([k, l]) => (
        <button key={k} role="tab" aria-selected={value === k} className={value === k ? 'on' : ''} onClick={() => onChange(k)}>
          {l}
        </button>
      ))}
    </div>
  );
}

export function Seg<T extends string | number>({ value, onChange, items }: { value: T; onChange: (v: T) => void; items: [T, string][] }) {
  return (
    <div className="seg">
      {items.map(([k, l]) => (
        <button key={String(k)} className={value === k ? 'on' : ''} aria-pressed={value === k} onClick={() => onChange(k)}>
          {l}
        </button>
      ))}
    </div>
  );
}

const NOTE_ICON = { tip: Lightbulb, mistake: AlertTriangle, flag: BookmarkCheck, culture: Landmark };
const NOTE_LABEL = { tip: 'Study tip', mistake: 'Common mistake', flag: 'Source note', culture: 'Culture note' };
export function Note({ tone, children }: { tone: keyof typeof NOTE_ICON; children: ReactNode }) {
  const I = NOTE_ICON[tone];
  return (
    <div className={`note ${tone}`}>
      <I size={18} />
      <div>
        <b>{NOTE_LABEL[tone]}</b>
        {children}
      </div>
    </div>
  );
}

export function Empty({ icon, title, children, action }: { icon: ReactNode; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="empty">
      <div className="ic">{icon}</div>
      <b>{title}</b>
      {children && <div className="small" style={{ maxWidth: 380 }}>{children}</div>}
      {action}
    </div>
  );
}

export function Modal({ open, onClose, title, children, actions }: { open: boolean; onClose: () => void; title: string; children: ReactNode; actions?: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <div className="row between" style={{ alignItems: 'flex-start' }}>
          <h2>{title}</h2>
          <button className="icon-btn" style={{ width: 36, height: 36 }} onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="mt-s">{children}</div>
        {actions && <div className="actions">{actions}</div>}
      </div>
    </div>
  );
}

let toastFn: ((s: string) => void) | null = null;
export function toast(s: string) {
  toastFn?.(s);
}
export function ToastHost() {
  const [msg, setMsg] = useState('');
  useEffect(() => {
    let t: number | undefined;
    toastFn = (s) => {
      setMsg(s);
      window.clearTimeout(t);
      t = window.setTimeout(() => setMsg(''), 2600);
    };
    return () => {
      toastFn = null;
    };
  }, []);
  return msg ? <div className="toast" role="status">{msg}</div> : null;
}

export function Ring({ value, size = 92, label }: { value: number; size?: number; label?: ReactNode }) {
  const r = 38;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <svg className="ring" viewBox="0 0 92 92" width={size} height={size} aria-hidden="true">
      <circle cx="46" cy="46" r={r} fill="none" stroke="var(--card2)" strokeWidth="9" />
      <circle cx="46" cy="46" r={r} fill="none" stroke="var(--sage)" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${c * v} ${c}`} transform="rotate(-90 46 46)" style={{ transition: 'stroke-dasharray .5s' }} />
      <text x="46" y="51" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--ink)" fontFamily="var(--font)">
        {label}
      </text>
    </svg>
  );
}

export function JP({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`jp ${className}`} lang="ja">{children}</span>;
}
