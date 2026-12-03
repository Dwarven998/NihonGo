import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Check, CircleCheck, CircleX, RotateCcw, Trophy, X } from 'lucide-react';
import type { BankQuestion } from '../lib/questionGen';
import { QuestionView, TYPE_LABEL, answerText, grade, isAnswered, makeOrder } from './QuestionView';
import { addSession, overrideToCorrect, recordAnswer, type Session } from '../lib/store';
import { TOPIC_BY_ID } from '../data/topics';
import { Bar } from './ui';
import { pct } from '../lib/text';

interface Props {
  questions: BankQuestion[];
  kind: Session['kind'];
  label: string;
  onExit: () => void;
  onNewSet?: () => void;
  mistakeMode?: boolean;
}

interface Res {
  q: BankQuestion;
  ok: boolean;
  given: string;
  order: string[];
}

export function QuizRunner({ questions: initial, kind, label, onExit, onNewSet, mistakeMode }: Props) {
  const [questions, setQuestions] = useState(initial);
  const [round, setRound] = useState(1);
  const [idx, setIdx] = useState(0);
  const [value, setValue] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState<Res[]>([]);
  const [done, setDone] = useState(false);
  const start = useRef(Date.now());
  const q = questions[idx];
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const order = useMemo(() => (q ? makeOrder(q) : []), [q?.id, round]);
  const last = results[results.length - 1];

  const check = useCallback(() => {
    if (!q || revealed || !isAnswered(q, value)) return;
    const ok = grade(q, value, order);
    recordAnswer(q.id, q.topic, ok, q.vocabId, { mistakeMode });
    setResults((r) => [...r, { q, ok, given: value, order }]);
    setRevealed(true);
  }, [q, revealed, value, order, mistakeMode]);

  const finish = useCallback(
    (res: Res[]) => {
      const byTopic: Record<string, [number, number]> = {};
      res.forEach((r) => {
        const t = (byTopic[r.q.topic] ??= [0, 0]);
        t[1]++;
        if (r.ok) t[0]++;
      });
      addSession({ kind, total: res.length, correct: res.filter((r) => r.ok).length, sec: Math.round((Date.now() - start.current) / 1000), byTopic, label });
      setDone(true);
    },
    [kind, label],
  );

  const next = useCallback(() => {
    if (!revealed) return;
    if (idx + 1 >= questions.length) finish(results);
    else {
      setIdx(idx + 1);
      setValue('');
      setRevealed(false);
    }
  }, [revealed, idx, questions.length, finish, results]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || done) return;
      if ((e.target as HTMLElement)?.tagName === 'INPUT' && !revealed) return; // input handles its own Enter
      if ((e.target as HTMLElement)?.tagName === 'BUTTON') return;
      e.preventDefault();
      if (revealed) next();
      else check();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [revealed, next, check, done]);

  const override = () => {
    if (!last || last.ok) return;
    overrideToCorrect(last.q.id, last.q.topic);
    setResults((r) => r.map((x, i) => (i === r.length - 1 ? { ...x, ok: true } : x)));
  };

  const retryWrong = () => {
    const wrong = results.filter((r) => !r.ok).map((r) => r.q);
    setQuestions(wrong);
    setRound((n) => n + 1);
    setIdx(0);
    setValue('');
    setRevealed(false);
    setResults([]);
    setDone(false);
    start.current = Date.now();
  };

  if (!questions.length) return null;

  if (done) {
    const correct = results.filter((r) => r.ok).length;
    const wrong = results.filter((r) => !r.ok);
    const byTopic: Record<string, [number, number]> = {};
    results.forEach((r) => {
      const t = (byTopic[r.q.topic] ??= [0, 0]);
      t[1]++;
      if (r.ok) t[0]++;
    });
    const p = pct(correct, results.length);
    return (
      <div className="quiz">
        <div className="card pad-lg">
          <div className="row" style={{ alignItems: 'flex-start', gap: 22 }}>
            <div style={{ flex: '1 1 260px' }}>
              <span className="kicker"><Trophy size={15} /> {label}{round > 1 ? ` · retry round ${round}` : ''}</span>
              <div className="score-big mt-s">{p}%</div>
              <p className="muted mt-s">
                {correct} of {results.length} correct. {p >= 85 ? 'Excellent — this material is sticking.' : p >= 65 ? 'Solid. Review the misses below, then retry them.' : 'Keep going — retry the misses while they are fresh.'}
              </p>
            </div>
            <div className="stack" style={{ flex: '1 1 260px', gap: 10 }}>
              {Object.entries(byTopic).map(([t, [c, a]]) => (
                <div key={t}>
                  <div className="row between small"><span>{TOPIC_BY_ID[t]?.label ?? t}</span><span className="num muted">{c}/{a}</span></div>
                  <Bar value={pct(c, a)} tone={c / a < 0.6 ? 'red' : c / a < 0.8 ? 'amber' : undefined} />
                </div>
              ))}
            </div>
          </div>
          <div className="row mt-l">
            {wrong.length > 0 && (
              <button className="btn primary" onClick={retryWrong}>
                <RotateCcw size={17} /> Retry {wrong.length} incorrect
              </button>
            )}
            {onNewSet && (
              <button className={`btn ${wrong.length ? '' : 'primary'}`} onClick={onNewSet}>
                <ArrowRight size={17} /> New set
              </button>
            )}
            <button className="btn ghost" onClick={onExit}>Done</button>
          </div>
        </div>
        {wrong.length > 0 && (
          <div className="card mt">
            <h3>Review your misses</h3>
            <div className="mt-s">
              {wrong.map((r) => (
                <div key={r.q.id} className="review-item">
                  <div className="small faint">{TYPE_LABEL[r.q.type]} · Lesson {r.q.lesson}</div>
                  <div style={{ fontWeight: 600 }} className="mt-s">{r.q.prompt} {r.q.jp && <span className="jp">{r.q.jp}</span>}</div>
                  <div className="small mt-s"><span className="badge green">Answer</span> <span className="jp">{answerText(r.q)}</span></div>
                  <p className="small muted mt-s">{r.q.explanation}</p>
                  <a className="small" href={`#${TOPIC_BY_ID[r.q.topic]?.section ?? `lesson-${r.q.lesson}`}`}>Review in Lesson {r.q.lesson} →</a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const ok = revealed ? last?.ok : null;
  const topic = TOPIC_BY_ID[q.topic];
  return (
    <div className="quiz">
      <div className="row between" style={{ marginBottom: 12 }}>
        <div className="small muted">{label}{round > 1 ? ` · retry round ${round}` : ''}</div>
        <button className="btn ghost sm" onClick={() => (results.length ? finish(results) : onExit())}>
          <X size={16} /> {results.length ? 'End & see results' : 'Exit'}
        </button>
      </div>
      <div className="progress-dots" aria-label={`Question ${idx + 1} of ${questions.length}`}>
        {questions.map((_, i) => (
          <i key={i} className={i < results.length ? (results[i].ok ? 'r' : 'w') : ''} />
        ))}
      </div>
      <div className="card pad-lg mt">
        <div className="q-meta">
          <span className="badge">{idx + 1} / {questions.length}</span>
          <span className="badge blue">{TYPE_LABEL[q.type]}</span>
          <span className="badge">Lesson {q.lesson}{topic ? ` · ${topic.label}` : ''}</span>
          <span className="spacer" />
          <span className="tiny faint">{['', 'Basic', 'Intermediate', 'Challenging'][q.level]}</span>
        </div>
        <QuestionView q={q} value={value} onChange={setValue} order={order} reveal={revealed} onEnter={revealed ? next : check} />

        {revealed && (
          <div className={`feedback ${ok ? 'ok' : 'no'}`} role="status">
            {ok ? <CircleCheck size={22} color="var(--sage-strong)" /> : <CircleX size={22} color="var(--red)" />}
            <div style={{ flex: 1 }}>
              <div className="t">{ok ? 'Correct!' : 'Not quite.'}</div>
              {!ok && (
                <div className="ans">
                  Correct answer: <span className="jp">{answerText(q)}</span>
                </div>
              )}
              <div className="small">{q.explanation}</div>
              <div className="row mt-s">
                {topic && (
                  <a className="small" href={`#${topic.section}`}>
                    <BookOpen size={14} style={{ verticalAlign: '-2px' }} /> Review this in Lesson {q.lesson}
                  </a>
                )}
                {!ok && q.type === 'e2j' && (
                  <button className="btn ghost sm" onClick={override} title="Use if your wording is also correct">
                    <Check size={15} /> I was right — count it
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="row mt-l">
          <span className="tiny faint">Press <span className="kbd">Enter</span> to {revealed ? 'continue' : 'check'}{['mc', 'fill', 'j2e', 'romaji', 'grammar', 'tf'].includes(q.type) && !revealed ? <> · <span className="kbd">1</span>–<span className="kbd">{order.length}</span> to choose</> : null}</span>
          <span className="spacer" />
          {!revealed ? (
            <button className="btn primary" onClick={check} disabled={!isAnswered(q, value)}>
              Check answer
            </button>
          ) : (
            <button className="btn primary" onClick={next} autoFocus>
              {idx + 1 >= questions.length ? 'See results' : 'Next question'} <ArrowRight size={17} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
