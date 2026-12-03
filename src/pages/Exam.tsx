import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock, Flag, FileCheck2, Send, RotateCcw, BookOpen, History, TriangleAlert, Play } from 'lucide-react';
import { Header } from '../components/Header';
import { QuestionView, TYPE_LABEL, answerText, givenText, grade, isAnswered, makeOrder } from '../components/QuestionView';
import { Bar, Empty, Modal, Seg } from '../components/ui';
import { BANK_BY_ID } from '../lib/questionGen';
import { buildExam } from '../lib/select';
import { getState, logEvent, recordAnswer, update, useAppState, type ExamRecord } from '../lib/store';
import { LESSON_META, TOPIC_BY_ID } from '../data/topics';
import { LESSONS } from '../data/lessons';
import { fmtClock, pct, timeAgo } from '../lib/text';

const LIVE = 'nihongo-exam-live-v1';
interface Live { id: string; qids: string[]; orders: string[][]; answers: string[]; flags: boolean[]; startedAt: number; limitSec: number; idx: number }

let memLive: Live | null = null; // fallback when browser storage is unavailable
function loadLive(): Live | null {
  try {
    const r = localStorage.getItem(LIVE);
    return r ? (JSON.parse(r) as Live) : memLive;
  } catch {
    return memLive;
  }
}
function saveLive(l: Live | null) {
  memLive = l;
  try {
    if (l) localStorage.setItem(LIVE, JSON.stringify(l));
    else localStorage.removeItem(LIVE);
  } catch {
    /* ignore */
  }
}
export function hasLiveExam() {
  return !!loadLive();
}

export default function Exam() {
  const s = useAppState();
  const [live, setLive] = useState<Live | null>(loadLive);
  const [viewing, setViewing] = useState<string | null>(null);
  const [minutes, setMinutes] = useState(s.profile.examMinutes);
  const [count, setCount] = useState(s.profile.examCount);

  const start = () => {
    const qs = buildExam(getState(), count);
    const l: Live = { id: Math.random().toString(36).slice(2), qids: qs.map((q) => q.id), orders: qs.map(makeOrder), answers: qs.map(() => ''), flags: qs.map(() => false), startedAt: Date.now(), limitSec: minutes * 60, idx: 0 };
    saveLive(l);
    update((d) => { d.profile.examMinutes = minutes; d.profile.examCount = count; });
    setLive(l);
    setViewing(null);
  };

  const submit = useCallback((l: Live, auto: boolean) => {
    if (loadLive()?.id !== l.id) return; // already submitted
    saveLive(null);
    const items = l.qids.map((qid, i) => {
      const q = BANK_BY_ID[qid];
      const ok = q ? grade(q, l.answers[i], l.orders[i]) : false;
      return { qid, given: l.answers[i], ok, order: l.orders[i] };
    });
    items.forEach((it) => {
      const q = BANK_BY_ID[it.qid];
      if (q) recordAnswer(q.id, q.topic, it.ok, q.vocabId);
    });
    const rec: ExamRecord = { id: l.id, ts: Date.now(), total: items.length, correct: items.filter((x) => x.ok).length, sec: Math.min(l.limitSec, Math.round((Date.now() - l.startedAt) / 1000)), limitSec: l.limitSec, auto, items };
    update((d) => {
      d.exams.unshift(rec);
      d.exams = d.exams.slice(0, 12);
      logEvent(d, 'exam', `Mock exam${auto ? ' (time up)' : ''}: ${rec.correct}/${rec.total} (${pct(rec.correct, rec.total)}%)`);
    });
    saveLive(null);
    setLive(null);
    setViewing(rec.id);
    window.scrollTo({ top: 0 });
  }, []);

  if (live) return <ExamRunner live={live} setLive={(l) => { saveLive(l); setLive(l); }} onSubmit={submit} />;

  const rec = viewing ? s.exams.find((e) => e.id === viewing) : null;
  if (rec) return <ExamResult rec={rec} onBack={() => setViewing(null)} onRetake={start} />;

  return (
    <>
      <Header title="Mock Final Examination" sub="A realistic, timed exam covering every lesson, with mixed question types. Each attempt is newly arranged." />
      <div className="grid g2" style={{ alignItems: 'start' }}>
        <div className="card pad-lg">
          <span className="kicker"><FileCheck2 size={15} /> Exam settings</span>
          <h2 className="mt-s">Set up your exam</h2>
          <div className="stack mt" style={{ gap: 18 }}>
            <div className="field">
              <label>Duration</label>
              <Seg value={minutes} onChange={setMinutes} items={[[20, '20 min'], [30, '30 min'], [45, '45 min'], [60, '60 min'], [90, '90 min']]} />
            </div>
            <div className="field">
              <label>Number of questions</label>
              <Seg value={count} onChange={setCount} items={[[25, '25'], [40, '40'], [60, '60'], [80, '80']]} />
              <span className="help">Balanced across lessons: L7 22% · L8 22% · L9 10% · L10 16% · L11 15% · L12 15%.</span>
            </div>
            <ul className="keypoints small">
              <li><Clock size={16} /><span>The timer keeps running if you leave the page, and the exam submits automatically when time is up.</span></li>
              <li><Flag size={16} /><span>Move freely between questions and flag any you want to come back to.</span></li>
              <li><TriangleAlert size={16} /><span>No feedback until you submit. Results show your answers, explanations and a breakdown by topic.</span></li>
            </ul>
            <button className="btn primary lg" onClick={start}><Play size={18} /> Begin exam</button>
          </div>
        </div>

        <div className="card">
          <div className="card-h"><h2>Past attempts</h2><History size={18} className="faint" /></div>
          {s.exams.length === 0 ? (
            <Empty icon={<FileCheck2 size={22} />} title="No attempts yet">Your scores and full reviews will be saved here.</Empty>
          ) : (
            <div className="list">
              {s.exams.map((e) => {
                const p = pct(e.correct, e.total);
                return (
                  <button key={e.id} className="li" style={{ border: 0, borderTop: '1px solid var(--line)', background: 'none', textAlign: 'left', width: '100%' }} onClick={() => setViewing(e.id)}>
                    <span className={`lnum ${p >= 75 ? 'done' : ''}`} style={{ width: 52 }}>{p}%</span>
                    <div className="grow">
                      <b style={{ fontSize: 15 }}>{e.correct}/{e.total} correct</b>
                      <div className="tiny faint">{timeAgo(e.ts)} · {fmtClock(e.sec)} used of {Math.round(e.limitSec / 60)} min{e.auto ? ' · auto-submitted' : ''}</div>
                    </div>
                    <ArrowRight size={16} className="faint" />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function ExamRunner({ live, setLive, onSubmit }: { live: Live; setLive: (l: Live) => void; onSubmit: (l: Live, auto: boolean) => void }) {
  const [now, setNow] = useState(Date.now());
  const [confirm, setConfirm] = useState(false);
  const remaining = live.limitSec - (now - live.startedAt) / 1000;

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(t);
  }, []);
  useEffect(() => {
    if (remaining <= 0) onSubmit(live, true);
  }, [remaining, live, onSubmit]);

  const i = live.idx;
  const q = BANK_BY_ID[live.qids[i]];
  const answered = live.answers.filter((a, k) => BANK_BY_ID[live.qids[k]] && isAnswered(BANK_BY_ID[live.qids[k]], a)).length;
  const go = (k: number) => setLive({ ...live, idx: Math.max(0, Math.min(live.qids.length - 1, k)) });
  const setAnswer = useCallback((v: string) => {
    const answers = live.answers.slice();
    answers[live.idx] = v;
    setLive({ ...live, answers });
  }, [live, setLive]);
  const unanswered = live.qids.length - answered;
  const flagged = live.flags.filter(Boolean).length;

  if (!q) return null;
  return (
    <>
      <div className="row between" style={{ marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 26 }}>Mock Final Examination</h1>
          <p className="small muted">Question {i + 1} of {live.qids.length}</p>
        </div>
      </div>
      <div className="exam-layout">
        <div className="card pad-lg">
          <div className="q-meta">
            <span className="badge">Q{i + 1}</span>
            <span className="badge blue">{TYPE_LABEL[q.type]}</span>
            <span className="badge">Lesson {q.lesson}</span>
            <span className="spacer" />
            <button className={`btn sm ${live.flags[i] ? 'soft' : 'ghost'}`} onClick={() => { const flags = live.flags.slice(); flags[i] = !flags[i]; setLive({ ...live, flags }); }}>
              <Flag size={15} /> {live.flags[i] ? 'Flagged' : 'Flag for review'}
            </button>
          </div>
          <QuestionView key={q.id} q={q} value={live.answers[i]} onChange={setAnswer} order={live.orders[i]} onEnter={() => go(i + 1)} />
          <div className="row mt-l">
            <button className="btn" onClick={() => go(i - 1)} disabled={i === 0}><ArrowLeft size={17} /> Previous</button>
            <span className="spacer" />
            {i < live.qids.length - 1 ? (
              <button className="btn primary" onClick={() => go(i + 1)}>Next <ArrowRight size={17} /></button>
            ) : (
              <button className="btn primary" onClick={() => setConfirm(true)}><Send size={17} /> Review & submit</button>
            )}
          </div>
        </div>

        <aside className="exam-side card">
          <div className="small muted"><Clock size={14} style={{ verticalAlign: '-2px' }} /> Time remaining</div>
          <div className={`timer ${remaining < 300 ? 'low' : ''}`} aria-live="off">{fmtClock(remaining)}</div>
          <div className="mt-s"><Bar value={(remaining / live.limitSec) * 100} tone={remaining < 300 ? 'red' : undefined} /></div>
          <div className="row small mt" style={{ gap: 14 }}>
            <span><b>{answered}</b> answered</span>
            <span className="muted"><b>{unanswered}</b> left</span>
            {flagged > 0 && <span style={{ color: 'var(--amber)' }}><b>{flagged}</b> flagged</span>}
          </div>
          <div className="qnav mt">
            {live.qids.map((qid, k) => {
              const qq = BANK_BY_ID[qid];
              const a = qq && isAnswered(qq, live.answers[k]);
              return (
                <button key={k} className={`${a ? 'ans' : ''} ${k === i ? 'cur' : ''} ${live.flags[k] ? 'flag' : ''}`} onClick={() => go(k)} aria-label={`Question ${k + 1}${a ? ', answered' : ''}${live.flags[k] ? ', flagged' : ''}`}>
                  {k + 1}
                </button>
              );
            })}
          </div>
          <button className="btn primary block mt" onClick={() => setConfirm(true)}><Send size={17} /> Submit exam</button>
        </aside>
      </div>

      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="Submit your exam?"
        actions={<>
          <button className="btn" onClick={() => setConfirm(false)}>Keep working</button>
          <button className="btn primary" onClick={() => { setConfirm(false); onSubmit(live, false); }}><Send size={16} /> Submit now</button>
        </>}
      >
        <p>You answered <b>{answered}</b> of {live.qids.length} questions{flagged ? <> and flagged <b>{flagged}</b></> : null}.</p>
        {unanswered > 0 && <p className="mt-s" style={{ color: 'var(--red)' }}>{unanswered} unanswered question{unanswered > 1 ? 's' : ''} will be marked incorrect.</p>}
        <p className="small muted mt-s">Time remaining: {fmtClock(remaining)}</p>
      </Modal>
    </>
  );
}

function ExamResult({ rec, onBack, onRetake }: { rec: ExamRecord; onBack: () => void; onRetake: () => void }) {
  const [filter, setFilter] = useState<'wrong' | 'all'>('wrong');
  const p = pct(rec.correct, rec.total);
  const byLesson = useMemo(() => {
    const m: Record<number, [number, number]> = {};
    const t: Record<string, [number, number]> = {};
    rec.items.forEach((it) => {
      const q = BANK_BY_ID[it.qid];
      if (!q) return;
      (m[q.lesson] ??= [0, 0])[1]++;
      if (it.ok) m[q.lesson][0]++;
      (t[q.topic] ??= [0, 0])[1]++;
      if (it.ok) t[q.topic][0]++;
    });
    return { m, t };
  }, [rec]);
  const weakTopics = Object.entries(byLesson.t).filter(([, [c, a]]) => c / a < 0.7).sort((x, y) => x[1][0] / x[1][1] - y[1][0] / y[1][1]);
  const sections = Array.from(new Set(weakTopics.map(([t]) => TOPIC_BY_ID[t]?.section).filter(Boolean)));
  const list = rec.items.filter((it) => filter === 'all' || !it.ok);

  return (
    <>
      <button className="btn ghost sm" onClick={onBack} style={{ marginBottom: 10 }}><ArrowLeft size={16} /> Exam home</button>
      <Header title="Exam results" sub={`${new Date(rec.ts).toLocaleString()} · ${fmtClock(rec.sec)} used of ${Math.round(rec.limitSec / 60)} minutes${rec.auto ? ' · submitted automatically when time ran out' : ''}`} />
      <div className="grid g2" style={{ alignItems: 'start' }}>
        <div className="card pad-lg">
          <div className="row" style={{ gap: 24, alignItems: 'flex-end' }}>
            <div>
              <div className="small muted">Score</div>
              <div className="score-big" style={{ color: p >= 75 ? 'var(--sage-strong)' : p >= 60 ? 'var(--amber)' : 'var(--red)' }}>{p}%</div>
            </div>
            <div className="stat"><b>{rec.correct}</b><span>correct</span></div>
            <div className="stat"><b>{rec.total - rec.correct}</b><span>incorrect</span></div>
            <div className="stat"><b>{rec.total}</b><span>total</span></div>
          </div>
          <p className="muted mt">{p >= 85 ? 'Exam-ready. Keep your edge with short reviews.' : p >= 70 ? 'Good foundation. Close the gaps below and you\'ll be solid.' : 'Focus on the recommended lessons below, then retake the exam.'}</p>
          <div className="row mt">
            <button className="btn primary" onClick={onRetake}><RotateCcw size={17} /> Retake (new arrangement)</button>
            <a className="btn" href="#mistakes"><RotateCcw size={17} /> Mistake Review</a>
          </div>
        </div>
        <div className="card">
          <h3>Performance by lesson</h3>
          <div className="stack mt" style={{ gap: 12 }}>
            {LESSON_META.map((l) => {
              const x = byLesson.m[l.num];
              if (!x) return null;
              const a = x[0] / x[1];
              return (
                <div key={l.num}>
                  <div className="row between small"><span>L{l.num} · {l.title}</span><span className="num muted">{x[0]}/{x[1]}</span></div>
                  <Bar value={a * 100} tone={a < 0.6 ? 'red' : a < 0.8 ? 'amber' : undefined} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid g2 mt" style={{ alignItems: 'start' }}>
        <div className="card">
          <h3>Performance by topic</h3>
          <div className="stack mt" style={{ gap: 10 }}>
            {Object.entries(byLesson.t).sort((x, y) => x[1][0] / x[1][1] - y[1][0] / y[1][1]).map(([t, [c, a]]) => (
              <div key={t}>
                <div className="row between small"><span>{TOPIC_BY_ID[t]?.label ?? t} <span className="faint">· L{TOPIC_BY_ID[t]?.lesson}</span></span><span className="num muted">{c}/{a}</span></div>
                <Bar value={(c / a) * 100} tone={c / a < 0.6 ? 'red' : c / a < 0.8 ? 'amber' : undefined} />
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3>Recommended lessons to review</h3>
          {sections.length === 0 ? (
            <Empty icon={<BookOpen size={22} />} title="Nothing urgent">Every topic was at 70% or better on this attempt.</Empty>
          ) : (
            <div className="list mt-s">
              {sections.map((sec) => {
                const L = LESSONS.find((l) => l.sections.some((x) => x.id === sec))!;
                const S = L.sections.find((x) => x.id === sec)!;
                return (
                  <a key={sec} href={`#${sec}`} className="li" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <span className="lnum">{L.num}</span>
                    <span className="grow small"><b>{S.title}</b></span>
                    <ArrowRight size={16} className="faint" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="card mt">
        <div className="card-h">
          <h3>Answer review</h3>
          <Seg value={filter} onChange={setFilter} items={[['wrong', `Incorrect (${rec.total - rec.correct})`], ['all', `All (${rec.total})`]]} />
        </div>
        {list.length === 0 ? (
          <Empty icon={<FileCheck2 size={22} />} title="Perfect score">Nothing to review.</Empty>
        ) : (
          list.map((it) => {
            const q = BANK_BY_ID[it.qid];
            if (!q) return null;
            const n = rec.items.indexOf(it) + 1;
            return (
              <div key={it.qid} className="review-item">
                <div className="row small">
                  <span className={`badge ${it.ok ? 'green' : 'red'}`}>Q{n} · {it.ok ? 'Correct' : 'Incorrect'}</span>
                  <span className="faint">{TYPE_LABEL[q.type]} · Lesson {q.lesson}</span>
                </div>
                <div style={{ fontWeight: 600 }} className="mt-s">{q.prompt} {q.jp && <span className="jp">{q.jp}</span>}</div>
                {!it.ok && <div className="small mt-s"><span className="badge red">Your answer</span> <span className="jp">{givenText(q, it.given, it.order ?? [])}</span></div>}
                <div className="small mt-s"><span className="badge green">Correct</span> <span className="jp">{answerText(q)}</span></div>
                <p className="small muted mt-s">{q.explanation}</p>
              </div>
            );
          })
        )}
      </div>
    </>
  );
}
