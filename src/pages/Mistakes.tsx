import { useState } from 'react';
import { CircleCheckBig, Play, RotateCcw } from 'lucide-react';
import { Header } from '../components/Header';
import { QuizRunner } from '../components/QuizRunner';
import { Empty } from '../components/ui';
import { answerText } from '../components/QuestionView';
import { BANK_BY_ID } from '../lib/questionGen';
import { useAppState } from '../lib/store';
import { TOPIC_BY_ID } from '../data/topics';
import { VOCAB } from '../data/vocab';
import { shuffle, timeAgo } from '../lib/text';

export default function Mistakes() {
  const s = useAppState();
  const [run, setRun] = useState<string[] | null>(null);
  const list = Object.entries(s.mistakes)
    .filter(([id]) => BANK_BY_ID[id])
    .sort((a, b) => b[1].n - a[1].n || b[1].ts - a[1].ts);

  if (run) {
    const qs = run.map((id) => BANK_BY_ID[id]).filter(Boolean);
    return <QuizRunner questions={qs} kind="mistakes" label="Mistake Review" mistakeMode onExit={() => setRun(null)} />;
  }

  const byTopic = new Map<string, number>();
  list.forEach(([id]) => { const t = BANK_BY_ID[id].topic; byTopic.set(t, (byTopic.get(t) ?? 0) + 1); });
  const lapsed = VOCAB.filter((v) => (s.cards[v.id]?.lapses ?? 0) > 0).sort((a, b) => s.cards[b.id].lapses - s.cards[a.id].lapses).slice(0, 12);

  return (
    <>
      <Header title="Mistake Review" sub="Every question you get wrong lands here. Answer it correctly once here (or twice in a row elsewhere) and it clears." />
      {list.length === 0 ? (
        <div className="card pad-lg">
          <Empty icon={<CircleCheckBig size={22} />} title="No mistakes waiting" action={<a className="btn primary" href="#practice">Go practise</a>}>
            Questions you miss in Practice, flashcard-linked quizzes and mock exams will collect here.
          </Empty>
        </div>
      ) : (
        <>
          <div className="grid g3">
            <button className="qa red" onClick={() => setRun(shuffle(list.map(([id]) => id)).slice(0, 20))}>
              <span className="ic"><Play size={20} /></span>
              <div><b>Review {Math.min(20, list.length)} mistakes</b><span>{list.length} waiting in total</span></div>
            </button>
            <button className="qa amber" onClick={() => setRun(list.filter(([, m]) => m.n >= 2).map(([id]) => id).slice(0, 20))} disabled={!list.some(([, m]) => m.n >= 2)}>
              <span className="ic"><RotateCcw size={20} /></span>
              <div><b>Repeat offenders</b><span>{list.filter(([, m]) => m.n >= 2).length} missed 2+ times</span></div>
            </button>
          </div>

          <div className="grid g2 mt" style={{ alignItems: 'start' }}>
            <div className="card pad-lg">
              <div className="card-h"><h2>Missed questions</h2><span className="badge red">{list.length}</span></div>
              <div className="list">
                {list.slice(0, 40).map(([id, m]) => {
                  const q = BANK_BY_ID[id];
                  return (
                    <div className="li" key={id} style={{ alignItems: 'flex-start' }}>
                      <span className="badge red" style={{ marginTop: 2 }}>×{m.n}</span>
                      <div className="grow">
                        <div className="small">{q.prompt}{q.jp ? <> <span className="jp">{q.jp}</span></> : null}</div>
                        <div className="tiny muted">Answer: <b>{answerText(q)}</b> · L{q.lesson} · {TOPIC_BY_ID[q.topic]?.label} · {timeAgo(m.ts)}</div>
                      </div>
                      <button className="btn sm" onClick={() => setRun([id])}>Retry</button>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="stack">
              <div className="card pad-lg">
                <div className="card-h"><h2>By topic</h2></div>
                <div className="list">
                  {[...byTopic.entries()].sort((a, b) => b[1] - a[1]).map(([t, n]) => (
                    <div className="li" key={t}>
                      <div className="grow small"><b>{TOPIC_BY_ID[t]?.label}</b><div className="tiny muted">Lesson {TOPIC_BY_ID[t]?.lesson}</div></div>
                      <span className="badge">{n}</span>
                      <button className="btn sm" onClick={() => setRun(list.filter(([id]) => BANK_BY_ID[id].topic === t).map(([id]) => id))}>Review</button>
                      <a className="btn sm ghost" href={`#${TOPIC_BY_ID[t]?.section}`}>Lesson</a>
                    </div>
                  ))}
                </div>
              </div>
              {lapsed.length > 0 && (
                <div className="card pad-lg">
                  <div className="card-h"><h2>Words you keep forgetting</h2></div>
                  <div className="list">
                    {lapsed.map((v) => (
                      <div className="li" key={v.id}>
                        <div className="grow small"><b className="jp">{v.jp || v.kanji || v.romaji}</b> {v.jp || v.kanji ? <span className="muted">{v.romaji}</span> : null}<div className="tiny muted">{v.en}</div></div>
                        <span className="badge amber">forgot ×{s.cards[v.id].lapses}</span>
                      </div>
                    ))}
                  </div>
                  <a className="btn sm mt-s" href="#flashcards">Drill in Flashcards</a>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
