import { useMemo, useState } from 'react';
import { Play, Shuffle, Zap, Target, ListChecks } from 'lucide-react';
import { Header } from '../components/Header';
import { QuizRunner } from '../components/QuizRunner';
import { TYPE_LABEL } from '../components/QuestionView';
import { Empty, Seg } from '../components/ui';
import { LESSON_META, TOPICS, TOPIC_BY_ID } from '../data/topics';
import { getState, useAppState, weakTopics, type Session } from '../lib/store';
import { pick, poolFor } from '../lib/select';
import type { BankQuestion } from '../lib/questionGen';
import { pct } from '../lib/text';

const TYPES = Object.keys(TYPE_LABEL);

interface Run { qs: BankQuestion[]; label: string; kind: Session['kind']; again: () => void }

export default function Practice({ initialTopic }: { initialTopic?: string }) {
  const s = useAppState();
  const [lessons, setLessons] = useState<number[]>([]);
  const [topic, setTopic] = useState<string>('');
  const [types, setTypes] = useState<string[]>([]);
  const [count, setCount] = useState(15);
  const [progressive, setProgressive] = useState(true);
  const [run, setRun] = useState<Run | null>(() => {
    if (!initialTopic) return null;
    return startFor(initialTopic);
  });

  function startFor(key: string): Run | null {
    const st = getState();
    if (key === 'quick') {
      const go = (): Run => ({ qs: pick(getState(), 10, { adaptive: true, progressive: true }), label: 'Quick Review', kind: 'quick', again: () => setRun(go()) });
      return go();
    }
    const lm = /^lesson(\d+)$/.exec(key);
    if (lm) {
      const n = Number(lm[1]);
      const go = (): Run => ({ qs: pick(getState(), 15, { lessons: [n], progressive: true }), label: `Lesson ${n} practice`, kind: 'focused', again: () => setRun(go()) });
      return go();
    }
    if (TOPIC_BY_ID[key]) {
      const go = (): Run => ({ qs: pick(getState(), 10, { topics: [key], progressive: true }), label: `Focus: ${TOPIC_BY_ID[key].label}`, kind: 'focused', again: () => setRun(go()) });
      void st;
      return go();
    }
    return null;
  }

  const pool = useMemo(() => poolFor({ lessons, topics: topic ? [topic] : [], types }), [lessons, topic, types]);

  const start = () => {
    const label = topic ? `Focus: ${TOPIC_BY_ID[topic].label}` : lessons.length ? `Practice · Lesson ${lessons.join(', ')}` : 'Mixed practice';
    const go = (): Run => ({ qs: pick(getState(), count, { lessons, topics: topic ? [topic] : [], types, progressive }), label, kind: 'practice', again: () => setRun(go()) });
    setRun(go());
  };

  if (run && run.qs.length) {
    return <QuizRunner key={run.qs.map((q) => q.id).join()} questions={run.qs} kind={run.kind} label={run.label} onExit={() => { setRun(null); if (location.hash !== '#practice') location.hash = 'practice'; }} onNewSet={run.again} />;
  }

  const weak = weakTopics(s, 4);
  const topicsForLessons = TOPICS.filter((t) => !lessons.length || lessons.includes(t.lesson));

  return (
    <>
      <Header title="Practice" sub="Unlimited exercises with instant feedback and explanations. Questions you miss, and your weak topics, come back more often." />

      <div className="grid g3">
        <button className="qa" onClick={() => setRun(startFor('quick'))}>
          <span className="ic"><Zap size={20} /></span>
          <div><b>Quick Review</b><span>10 mixed questions, all lessons</span></div>
        </button>
        <button className="qa red" disabled={!weak.length} onClick={() => weak[0] && setRun(startFor(weak[0].id))} style={!weak.length ? { opacity: 0.6, cursor: 'default' } : undefined}>
          <span className="ic"><Target size={20} /></span>
          <div><b>Weakest topic</b><span>{weak[0] ? `${TOPIC_BY_ID[weak[0].id].label} · ${Math.round(weak[0].acc * 100)}%` : 'Unlocks after some practice'}</span></div>
        </button>
        <button className="qa blue" onClick={() => { const go = (): Run => ({ qs: pick(getState(), 20, { adaptive: true }), label: 'Interleaved mix', kind: 'practice', again: () => setRun(go()) }); setRun(go()); }}>
          <span className="ic"><Shuffle size={20} /></span>
          <div><b>Interleaved mix</b><span>20 questions across every lesson</span></div>
        </button>
      </div>

      <div className="card pad-lg mt">
        <div className="card-h"><h2>Build a custom set</h2><span className="badge">{pool.length} questions available</span></div>

        <div className="stack" style={{ gap: 20 }}>
          <div className="field">
            <label>Lessons</label>
            <div className="chips">
              <button className={`chip ${lessons.length === 0 ? 'on' : ''}`} onClick={() => { setLessons([]); setTopic(''); }}>All lessons</button>
              {LESSON_META.map((l) => (
                <button key={l.num} className={`chip ${lessons.includes(l.num) ? 'on' : ''}`} onClick={() => { setTopic(''); setLessons(lessons.includes(l.num) ? lessons.filter((x) => x !== l.num) : [...lessons, l.num]); }}>
                  L{l.num} · {l.title}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="topic">Topic (optional)</label>
            <select id="topic" className="input" value={topic} onChange={(e) => setTopic(e.target.value)} style={{ maxWidth: 480 }}>
              <option value="">Any topic in the selected lessons</option>
              {topicsForLessons.map((t) => {
                const x = s.topics[t.id];
                return <option key={t.id} value={t.id}>L{t.lesson} · {t.label}{x ? ` — ${pct(x[0], x[1])}%` : ''}</option>;
              })}
            </select>
          </div>

          <div className="field">
            <label>Question types</label>
            <div className="chips">
              <button className={`chip ${types.length === 0 ? 'on' : ''}`} onClick={() => setTypes([])}>All 9 types</button>
              {TYPES.map((t) => (
                <button key={t} className={`chip ${types.includes(t) ? 'on' : ''}`} onClick={() => setTypes(types.includes(t) ? types.filter((x) => x !== t) : [...types, t])}>
                  {TYPE_LABEL[t]}
                </button>
              ))}
            </div>
          </div>

          <div className="row" style={{ gap: 24 }}>
            <div className="field">
              <label>Number of questions</label>
              <Seg value={count} onChange={setCount} items={[[10, '10'], [15, '15'], [25, '25'], [40, '40']]} />
            </div>
            <div className="field">
              <label>Order</label>
              <Seg value={progressive ? 'p' : 'r'} onChange={(v) => setProgressive(v === 'p')} items={[['p', 'Easy → hard'], ['r', 'Random']]} />
            </div>
          </div>

          {pool.length === 0 ? (
            <Empty icon={<ListChecks size={22} />} title="No questions match">Try another combination of lesson, topic and type.</Empty>
          ) : (
            <div className="row">
              <button className="btn primary lg" onClick={start}>
                <Play size={18} /> Start {Math.min(count, pool.length)} questions
              </button>
              <span className="small muted">Adaptive: weak topics and past mistakes are weighted higher.</span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
