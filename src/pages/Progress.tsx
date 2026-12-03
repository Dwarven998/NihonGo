import { FileCheck2 } from 'lucide-react';
import { Header } from '../components/Header';
import { Bar, Empty, Ring } from '../components/ui';
import { useAppState, streak } from '../lib/store';
import { LESSON_META, TOPICS } from '../data/topics';
import { heatLevel, lessonQuizStats, monthGrid, readiness, sectionsRead, totals, vocabStats, weekSeries } from '../lib/metrics';
import { fmtClock, pct } from '../lib/text';

export default function Progress() {
  const s = useAppState();
  const r = readiness(s);
  const t = totals(s);
  const v = vocabStats(s);
  const week = weekSeries(s);
  const max = Math.max(1, ...week.map((w) => w.value));
  const studySec = Object.values(s.days).reduce((a, d) => a + d.sec, 0);

  return (
    <>
      <Header title="Progress" sub="Everything here comes from your own activity in this app." />
      <div className="grid g4">
        <div className="card pad row"><Ring value={r.value} size={74} label={`${Math.round(r.value * 100)}%`} /><div className="stat"><b style={{ fontSize: 18 }}>Readiness</b><span>lessons · vocab · topics</span></div></div>
        <div className="card pad stat"><b>{Object.keys(s.completed).length}/{LESSON_META.length}</b><span>lessons completed</span></div>
        <div className="card pad stat"><b>{v.mastered}/{v.total}</b><span>words mastered</span></div>
        <div className="card pad stat"><b>{t.acc === null ? '—' : `${Math.round(t.acc * 100)}%`}</b><span>{t.a} answers · {streak(s)}-day streak · {Math.round(studySec / 60)} min</span></div>
      </div>

      <div className="card pad-lg mt">
        <div className="card-h"><h2>Lessons</h2></div>
        <div className="scroll">
          <table className="tbl">
            <thead><tr><th>Lesson</th><th>Sections read</th><th>Vocabulary mastered</th><th>Quiz accuracy</th><th>Status</th></tr></thead>
            <tbody>
              {LESSON_META.map((l) => {
                const sr = sectionsRead(s, l.num);
                const vs = vocabStats(s, l.num);
                const qs = lessonQuizStats(s, l.num);
                return (
                  <tr key={l.num}>
                    <td><a href={`#lesson-${l.num}`}><b>L{l.num}</b> {l.title}</a></td>
                    <td className="num">{sr.n}/{sr.total}</td>
                    <td style={{ minWidth: 140 }}><Bar value={pct(vs.mastered, vs.total)} /><span className="tiny muted">{vs.mastered}/{vs.total}</span></td>
                    <td className="num">{qs.acc === null ? '—' : `${Math.round(qs.acc * 100)}% (${qs.a})`}</td>
                    <td>{s.completed[l.num] ? <span className="badge green">Completed</span> : sr.n ? <span className="badge amber">In progress</span> : <span className="badge">Not started</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid g2 mt" style={{ alignItems: 'start' }}>
        <div className="card pad-lg">
          <div className="card-h"><h2>Topic mastery</h2><span className="badge">{r.solid}/{TOPICS.length} at 75%+</span></div>
          <div className="list">
            {TOPICS.map((tp) => {
              const x = s.topics[tp.id];
              const acc = x ? x[0] / x[1] : null;
              return (
                <div className="li" key={tp.id}>
                  <div className="grow small"><b>L{tp.lesson}</b> {tp.label}<Bar value={acc === null ? 0 : acc * 100} tone={acc !== null && acc < 0.6 ? 'red' : acc !== null && acc < 0.75 ? 'amber' : undefined} /></div>
                  <span className="small num" style={{ width: 70, textAlign: 'right' }}>{x ? `${pct(x[0], x[1])}% · ${x[1]}` : '—'}</span>
                  <a className="btn sm ghost" href={`#practice-${tp.id}`}>Practise</a>
                </div>
              );
            })}
          </div>
        </div>
        <div className="stack">
          <div className="card pad-lg">
            <div className="card-h"><h2>Last 7 days</h2><span className="tiny muted">answers + cards</span></div>
            <div className="week">
              {week.map((w) => (
                <div key={w.key} className={`col ${w.today ? 'today' : ''}`}><em>{w.value || ''}</em><i style={{ height: `${(w.value / max) * 100}%` }} /><span>{w.label}</span></div>
              ))}
            </div>
          </div>
          <div className="card pad-lg">
            <div className="card-h"><h2>This month</h2></div>
            <div className="heat">{monthGrid(s).map((c, i) => <i key={i} className={`${heatLevel(c.v)} ${c.future ? 'future' : ''}`} title={c.key ? `${c.key}: ${c.v}` : ''} style={c.key ? undefined : { visibility: 'hidden' }} />)}</div>
          </div>
          <div className="card pad-lg">
            <div className="card-h"><h2>Mock exam history</h2></div>
            {s.exams.length === 0 ? (
              <Empty icon={<FileCheck2 size={22} />} title="No mock exams yet" action={<a className="btn primary sm" href="#exam">Take one</a>} />
            ) : (
              <div className="list">
                {s.exams.slice(0, 10).map((e) => (
                  <div className="li" key={e.id}>
                    <div className="grow small"><b>{pct(e.correct, e.total)}%</b> · {e.correct}/{e.total}<div className="tiny muted">{new Date(e.ts).toLocaleString()} · {fmtClock(e.sec)}{e.auto ? ' · auto-submitted' : ''}</div></div>
                    <span className={`badge ${pct(e.correct, e.total) >= 75 ? 'green' : pct(e.correct, e.total) >= 60 ? 'amber' : 'red'}`}>{pct(e.correct, e.total) >= 75 ? 'Strong' : pct(e.correct, e.total) >= 60 ? 'Passing' : 'Review'}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
