import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, X, RotateCcw } from 'lucide-react';
import type { BankQuestion } from '../lib/questionGen';
import { checkTyped, normRomaji, shuffle } from '../lib/text';

export const TYPE_LABEL: Record<string, string> = {
  mc: 'Multiple choice',
  fill: 'Fill in the blank',
  j2e: 'Japanese → English',
  e2j: 'English → Japanese',
  romaji: 'Romaji recognition',
  match: 'Word matching',
  build: 'Sentence construction',
  grammar: 'Grammar identification',
  tf: 'True or false',
};

const hasJpScript = (s: string) => /[぀-ヿ一-龯]/.test(s);

/** Default display order of options for a question (shuffled; true/false stays fixed). */
export function makeOrder(q: BankQuestion): string[] {
  if (q.type === 'tf') return q.choices ?? ['True', 'False'];
  if (q.type === 'build') return shuffle([...(q.tokens ?? []), ...(q.extra ?? [])]);
  if (q.type === 'match') return shuffle((q.pairs ?? []).map((p) => p[1]));
  if (q.type === 'e2j') return [];
  return shuffle(q.choices ?? []);
}

export function isAnswered(q: BankQuestion, v: string): boolean {
  if (!v) return false;
  if (q.type === 'build') return (JSON.parse(v) as number[]).length > 0;
  if (q.type === 'match') return Object.keys(JSON.parse(v)).length === (q.pairs?.length ?? 0);
  return v.trim().length > 0;
}

export function grade(q: BankQuestion, v: string, order: string[]): boolean {
  if (!isAnswered(q, v)) return false;
  if (q.type === 'e2j') return checkTyped(v, q.answer, q.accept);
  if (q.type === 'build') {
    const picked = (JSON.parse(v) as number[]).map((i) => order[i]);
    return normRomaji(picked.join(' ')) === normRomaji((q.tokens ?? []).join(' ')) && picked.length >= (q.tokens?.length ?? 0) && picked.length === (q.tokens?.length ?? 0);
  }
  if (q.type === 'match') {
    const m = JSON.parse(v) as Record<string, string>;
    return (q.pairs ?? []).every(([l, r]) => m[l] === r);
  }
  return v === q.answer;
}

export function answerText(q: BankQuestion): string {
  if (q.type === 'build') return (q.tokens ?? []).join(' ') + '.';
  if (q.type === 'match') return (q.pairs ?? []).map(([l, r]) => `${l} → ${r}`).join(' · ');
  return q.answer;
}

export function givenText(q: BankQuestion, v: string, order: string[]): string {
  if (!isAnswered(q, v)) return '(no answer)';
  if (q.type === 'build') return (JSON.parse(v) as number[]).map((i) => order[i]).join(' ');
  if (q.type === 'match') {
    const m = JSON.parse(v) as Record<string, string>;
    return Object.entries(m).map(([l, r]) => `${l} → ${r}`).join(' · ');
  }
  return v;
}

interface Props {
  q: BankQuestion;
  value: string;
  onChange: (v: string) => void;
  order: string[];
  reveal?: boolean; // show right/wrong styling
  onEnter?: () => void;
}

export function QuestionView({ q, value, onChange, order, reveal, onEnter }: Props) {
  const typedRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (q.type === 'e2j' && !reveal) typedRef.current?.focus();
  }, [q.id, q.type, reveal]);

  // keyboard shortcuts 1-4 for choices
  useEffect(() => {
    if (reveal || !['mc', 'fill', 'j2e', 'romaji', 'grammar', 'tf'].includes(q.type)) return;
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') return;
      const n = Number(e.key);
      if (n >= 1 && n <= order.length) onChange(order[n - 1]);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [q.type, reveal, order, onChange]);

  const jpIsScript = q.jp ? hasJpScript(q.jp) : false;

  return (
    <div>
      <div className="q-prompt">{q.prompt}</div>
      {q.jp && (
        <div className={`q-jp ${jpIsScript ? '' : 'romaji'}`} lang={jpIsScript ? 'ja' : undefined}>
          {q.jp}
        </div>
      )}

      {['mc', 'fill', 'j2e', 'romaji', 'grammar', 'tf'].includes(q.type) && (
        <div className="choices" role="radiogroup">
          {order.map((c, i) => {
            const sel = value === c;
            const cls = reveal ? (c === q.answer ? 'right' : sel ? 'wrong' : '') : sel ? 'sel' : '';
            return (
              <button key={c} className={`choice ${cls}`} role="radio" aria-checked={sel} disabled={reveal} onClick={() => onChange(c)}>
                <span className="k">{i + 1}</span>
                <span className={hasJpScript(c) ? 'jp' : ''}>{c}</span>
                {reveal && c === q.answer && <Check className="mark" size={20} color="var(--sage-strong)" />}
                {reveal && sel && c !== q.answer && <X className="mark" size={20} color="var(--red)" />}
              </button>
            );
          })}
        </div>
      )}

      {q.type === 'e2j' && (
        <>
          <input
            ref={typedRef}
            className={`typed ${reveal ? (grade(q, value, order) ? 'right' : 'wrong') : ''}`}
            value={value}
            disabled={reveal}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onEnter?.()}
            placeholder="Type in romaji…"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Your answer in romaji"
          />
          {!reveal && <p className="tiny faint mt-s">Spaces, capitals, punctuation and long-vowel spelling (ū / uu) don't matter. Press Enter to check.</p>}
        </>
      )}

      {q.type === 'build' && <BuildView q={q} value={value} onChange={onChange} bank={order} reveal={reveal} />}
      {q.type === 'match' && <MatchView q={q} value={value} onChange={onChange} right={order} reveal={reveal} />}
    </div>
  );
}

function BuildView({ q, value, onChange, bank, reveal }: { q: BankQuestion; value: string; onChange: (v: string) => void; bank: string[]; reveal?: boolean }) {
  const picked: number[] = value ? JSON.parse(value) : [];
  const ok = reveal ? grade(q, value, bank) : null;
  const set = (p: number[]) => onChange(p.length ? JSON.stringify(p) : '');
  return (
    <div>
      <div className={`build-line ${ok === null ? '' : ok ? 'right' : 'wrong'}`} aria-label="Your sentence">
        {picked.length === 0 && <span className="faint small" style={{ padding: '0 6px' }}>Tap the words below in order…</span>}
        {picked.map((i, k) => (
          <button key={k} className="tok" disabled={reveal} onClick={() => set(picked.filter((_, j) => j !== k))} title="Remove">
            {bank[i]}
          </button>
        ))}
      </div>
      {!reveal && (
        <>
          <div className="build-bank">
            {bank.map((t, i) => (
              <button key={i} className={`tok ${picked.includes(i) ? 'used' : ''}`} disabled={picked.includes(i)} onClick={() => set([...picked, i])}>
                {t}
              </button>
            ))}
          </div>
          {picked.length > 0 && (
            <button className="btn ghost sm mt-s" onClick={() => set([])}>
              <RotateCcw size={15} /> Clear
            </button>
          )}
          {(q.extra?.length ?? 0) > 0 && <p className="tiny faint mt-s">Careful — some words don't belong in the sentence.</p>}
        </>
      )}
    </div>
  );
}

function MatchView({ q, value, onChange, right, reveal }: { q: BankQuestion; value: string; onChange: (v: string) => void; right: string[]; reveal?: boolean }) {
  const m: Record<string, string> = value ? JSON.parse(value) : {};
  const [active, setActive] = useState<string | null>(null);
  const lefts = (q.pairs ?? []).map((p) => p[0]);
  const pairIdx = (l: string) => lefts.indexOf(l);
  const rightOwner = (r: string) => Object.keys(m).find((l) => m[l] === r);
  const correctOf = (l: string) => q.pairs?.find((p) => p[0] === l)?.[1];

  const clickLeft = (l: string) => {
    if (reveal) return;
    if (m[l]) {
      const n = { ...m };
      delete n[l];
      onChange(Object.keys(n).length ? JSON.stringify(n) : '');
      setActive(l);
      return;
    }
    setActive(active === l ? null : l);
  };
  const clickRight = (r: string) => {
    if (reveal) return;
    const l = active ?? lefts.find((x) => !m[x]);
    if (!l) return;
    const n = { ...m };
    const prev = rightOwner(r);
    if (prev) delete n[prev];
    n[l] = r;
    onChange(JSON.stringify(n));
    setActive(lefts.find((x) => !n[x] && x !== l) ?? null);
  };

  return (
    <div>
      <p className="tiny faint mt-s">Pick an item on the left, then its partner on the right. Tap a paired item to undo.</p>
      <div className="match">
        <div className="colm">
          {lefts.map((l) => {
            const p = m[l];
            const st = reveal ? (p === correctOf(l) ? 'right' : 'wrong') : '';
            return (
              <button key={l} className={`mitem ${active === l ? 'active' : ''} ${p ? `pair-${pairIdx(l)}` : ''} ${st}`} onClick={() => clickLeft(l)} disabled={reveal}>
                <span className={hasJpScript(l) ? 'jp' : ''}>{l}</span>
                {p && <span className="tag">{String.fromCharCode(65 + pairIdx(l))}</span>}
              </button>
            );
          })}
        </div>
        <div className="colm">
          {right.map((r) => {
            const owner = rightOwner(r);
            return (
              <button key={r} className={`mitem ${owner ? `pair-${pairIdx(owner)}` : ''}`} onClick={() => clickRight(r)} disabled={reveal}>
                <span className={hasJpScript(r) ? 'jp' : ''}>{r}</span>
                {owner && <span className="tag">{String.fromCharCode(65 + pairIdx(owner))}</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function useOrder(q: BankQuestion | undefined) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => (q ? makeOrder(q) : []), [q?.id]);
}
