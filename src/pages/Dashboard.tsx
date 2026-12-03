import { useState } from 'react';
import { ArrowRight, Zap, Layers, RotateCcw, FileCheck2, CalendarPlus, Target, BookCheck, Flame, TriangleAlert, History, Sprout } from 'lucide-react';
import { Header } from '../components/Header';
import { Enso, Hourglass } from '../components/art';
import { Bar, Empty, Ring, Tabs } from '../components/ui';
import { streak, useAppState, weakTopics, type State } from '../lib/store';
import { examDaysLeft, heatLevel, lessonMastery, lessonQuizStats, monthGrid, readiness, recommendation, totals, vocabStats, weekSeries } from '../lib/metrics';
import { LESSON_META, TOPIC_BY_ID } from '../data/topics';
import { hasLiveExam } from './Exam';
import { pct, timeAgo, todayKey } from '../lib/text';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

export default function Dashboard() {
  const s = useAppState();
  const days = examDaysLeft(s);
  const rec = recommendation(s, hasLiveExam());
  const v = vocabStats(s);
  const mistakes = Object.keys(s.mistakes).length;
  const name = s.profile.name.trim();

  return (
    <>
      <Header title={`${greeting()}${name ? `, ${name}` : ''}!`} sub="Here's where you stand and what to focus on in your Japanese studies today." />

      <div className="grid dash-top">
        <Countdown s={s} days={days} />
        <div className="card feature">
          <div>
            <span className="kicker"><Sprout size={15} /> {rec.kicker}</span>
            <h2>{rec.title}</h2>
            <p className="muted">{rec.body}</p>
            <a className="btn primary lg mt" href={rec.href}>
              {rec.cta} <ArrowRight size={18} />
            </a>
          </div>
          <Enso kanji={rec.kanji} />
        </div>
      </div>

      <div className="quick mt">
        <a className="qa" href="#practice-quick">
          <span className="ic"><Zap size={20} /></span>
          <div><b>Quick Review</b><span>10 mixed questions</span></div>
        </a>
        <a className="qa blue" href="#flashcards">
          <span className="ic"><Layers size={20} /></span>
          <div><b>Flashcards</b><span>{v.due ? `${v.due} due now` : `${v.mastered}/${v.total} mastered`}</span></div>
        </a>
        <a className="qa red" href="#mistakes">
          <span className="ic"><RotateCcw size={20} /></span>
          <div><b>Mistake Review</b><span>{mistakes ? `${mistakes} to fix` : 'Nothing to fix'}</span></div>
        </a>
        <a className="qa amber" href="#exam">
          <span className="ic"><FileCheck2 size={20} /></span>
          <div><b>Mock Exam</b><span>{s.exams.length ? `Last: ${pct(s.exams[0].correct, s.exams[0].total)}%` : 'Not taken yet'}</span></div>
        </a>
      </div>

      <div className="grid dash-main mt">
        <FocusAreas s={s} />
        <Activity s={s} />
      </div>
    </>
  );
}

function Countdown({ s, days }: { s: State; days: number | null }) {
  const [date, setDate] = useState('');
  if (days === null) {
    return (
      <div className="card countdown">
        <div>
          <span className="kicker" style={{ color: 'var(--red)' }}>Final examination</span>
          <h2 style={{ margin: '8px 0' }}>When is your exam?</h2>
          <p className="muted small">Set the date to get a countdown and a day-by-day plan.</p>
          <div className="row mt">
            <input type="date" className="input" style={{ maxWidth: 190 }} value={date} min={todayKey()} onChange={(e) => setDate(e.target.value)} aria-label="Exam date" />
            <button
              className="btn primary"
              disabled={!date}
              onClick={async () => {
                const { update } = await import('../lib/store');
                update((d) => { d.profile.examDate = date; });
              }}
            >
              <CalendarPlus size={17} /> Set
            </button>
          </div>
        </div>
        <Hourglass used={0.1} />
      </div>
    );
  }
  const created = s.sessions.length ? s.sessions[s.sessions.length - 1].ts : Date.now();
  const span = Math.max(1, days + Math.round((Date.now() - created) / 86400000));
  const used = 1 - days / span;
  const [y, m, d] = s.profile.examDate.split('-').map(Number);
  return (
    <div className="card countdown">
      <div>
        <span className="kicker" style={{ color: 'var(--red)' }}>Final examination</span>
        <div className="mt">
          {days > 0 ? (
            <><span className="big">{days}</span><span className="unit">{days === 1 ? 'day left' : 'days left'}</span></>
          ) : days === 0 ? (
            <span className="big" style={{ fontSize: 48 }}>Today!</span>
          ) : (
            <span className="big" style={{ fontSize: 40 }}>Exam passed</span>
          )}
        </div>
        <p className="muted small mt-s">
          {new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
        </p>
        <a href="#plan" className="small" style={{ display: 'inline-block', marginTop: 10 }}>See your study plan →</a>
      </div>
      <Hourglass used={days <= 0 ? 0.95 : used} />
    </div>
  );
}

function FocusAreas({ s }: { s: State }) {
  const [tab, setTab] = useState<'radar' | 'modules' | 'weak'>('radar');
  const r = readiness(s);
  const t = totals(s);
  const weak = weakTopics(s, 6);
  return (
    <div className="card">
      <div className="card-h">
        <h2>Focus areas</h2>
        <Tabs value={tab} onChange={setTab} items={[['radar', 'Study radar'], ['modules', 'Modules'], ['weak', 'Needs attention']]} />
      </div>

      {tab === 'radar' && (
        <div className="radar-wrap">
          <Radar values={LESSON_META.map((l) => lessonMastery(s, l.num))} labels={LESSON_META.map((l) => `L${l.num}`)} />
          <div className="stack" style={{ gap: 14 }}>
            <div className="stat">
              <b>{Math.round(r.value * 100)}%</b>
              <span>Overall readiness</span>
            </div>
            <Bar value={r.value * 100} thick label="Overall readiness" />
            <div className="small stack" style={{ gap: 6 }}>
              <div className="row between"><span className="muted">Lessons completed</span><span className="num">{Object.keys(s.completed).length}/6</span></div>
              <div className="row between"><span className="muted">Vocabulary mastered</span><span className="num">{vocabStats(s).mastered}/{vocabStats(s).total}</span></div>
              <div className="row between"><span className="muted">Topics at ≥75%</span><span className="num">{r.solid}/32</span></div>
              <div className="row between"><span className="muted">Quiz accuracy</span><span className="num">{t.acc === null ? '—' : `${Math.round(t.acc * 100)}%`}</span></div>
            </div>
            <p className="tiny faint">Radar = per-lesson mastery (half flashcards mastered, half quiz accuracy).</p>
          </div>
        </div>
      )}

      {tab === 'modules' && (
        <div className="list">
          {LESSON_META.map((l) => {
            const vs = vocabStats(s, l.num);
            const qs = lessonQuizStats(s, l.num);
            const done = !!s.completed[l.num];
            return (
              <a key={l.num} className="li" href={`#lesson-${l.num}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <span className={`lnum ${done ? 'done' : ''}`}>{l.num}</span>
                <div className="grow">
                  <div className="row between"><b style={{ fontSize: 15 }}>{l.title}</b>{done ? <span className="badge green">Completed</span> : <span className="badge">Open</span>}</div>
                  <div className="row small muted mt-s" style={{ gap: 14 }}>
                    <span>Vocab {vs.mastered}/{vs.total}</span>
                    <span>Quiz {qs.acc === null ? '—' : `${Math.round(qs.acc * 100)}%`}</span>
                  </div>
                  <div className="mt-s"><Bar value={lessonMastery(s, l.num) * 100} /></div>
                </div>
              </a>
            );
          })}
        </div>
      )}

      {tab === 'weak' && (
        weak.length === 0 ? (
          <Empty icon={<Target size={24} />} title={t.a < 10 ? 'Not enough data yet' : 'No weak topics right now'}>
            {t.a < 10 ? 'Answer a few practice questions and topics below 75% will show up here.' : 'Every topic you have practised is at 75% or better. Keep it up.'}
          </Empty>
        ) : (
          <div className="list">
            {weak.map((w) => (
              <div key={w.id} className="li">
                <TriangleAlert size={18} color="var(--red)" />
                <div className="grow">
                  <div className="row between"><b style={{ fontSize: 15 }}>{TOPIC_BY_ID[w.id].label}</b><span className="num small">{Math.round(w.acc * 100)}%</span></div>
                  <div className="tiny faint">Lesson {TOPIC_BY_ID[w.id].lesson} · {w.c}/{w.a} correct</div>
                  <div className="mt-s"><Bar value={w.acc * 100} tone="red" /></div>
                </div>
                <a className="btn sm soft" href={`#practice-${w.id}`}>Practise</a>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}

function Radar({ values, labels }: { values: number[]; labels: string[] }) {
  const N = values.length, cx = 150, cy = 150, R = 105;
  const pt = (i: number, r: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / N;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };
  const poly = (r: (i: number) => number) => values.map((_, i) => pt(i, r(i)).join(',')).join(' ');
  return (
    <svg className="radar" viewBox="0 0 300 300" role="img" aria-label={`Mastery by lesson: ${labels.map((l, i) => `${l} ${Math.round(values[i] * 100)}%`).join(', ')}`}>
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <polygon key={f} points={poly(() => R * f)} fill={f === 1 ? 'var(--card2)' : 'none'} stroke="var(--line)" strokeWidth="1" />
      ))}
      {values.map((_, i) => {
        const [x, y] = pt(i, R);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="var(--line)" />;
      })}
      <polygon points={poly((i) => Math.max(0.04, values[i]) * R)} fill="color-mix(in srgb, var(--sage) 28%, transparent)" stroke="var(--sage-strong)" strokeWidth="2" strokeLinejoin="round" />
      {values.map((v, i) => {
        const [x, y] = pt(i, Math.max(0.04, v) * R);
        return <circle key={i} cx={x} cy={y} r="3.5" fill="var(--sage-strong)" />;
      })}
      {labels.map((l, i) => {
        const [x, y] = pt(i, R + 24);
        return (
          <g key={l}>
            <text x={x} y={y - 2} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">{l}</text>
            <text x={x} y={y + 13} textAnchor="middle" fontSize="11" fill="var(--ink3)">{Math.round(values[i] * 100)}%</text>
          </g>
        );
      })}
    </svg>
  );
}

function Activity({ s }: { s: State }) {
  const [tab, setTab] = useState<'week' | 'month'>('week');
  const wk = weekSeries(s);
  const max = Math.max(10, ...wk.map((w) => w.value));
  const today = s.days[todayKey()];
  const todayCount = today ? today.q + today.cards : 0;
  const goal = s.profile.dailyGoal;
  const st = streak(s);
  const monthCells = monthGrid(s);
  const studiedDays = monthCells.filter((c) => c.v > 0).length;
  const sessionsThisWeek = s.sessions.filter((x) => Date.now() - x.ts < 7 * 86400000).length;
  return (
    <div className="stack">
      <div className="card">
        <div className="card-h">
          <h2>Study activity</h2>
          <Tabs value={tab} onChange={setTab} items={[['week', 'This week'], ['month', 'This month']]} />
        </div>
        {tab === 'week' ? (
          <>
            <div className="week" aria-label="Questions answered and cards reviewed per day">
              {wk.map((w) => (
                <div key={w.key} className={`col ${w.today ? 'today' : ''}`}>
                  <em>{w.value || ''}</em>
                  <i style={{ height: `${(w.value / max) * 100}%` }} />
                  <span>{w.label}</span>
                </div>
              ))}
            </div>
            <p className="tiny faint mt-s">Questions answered + flashcards reviewed per day · {sessionsThisWeek} session{sessionsThisWeek === 1 ? '' : 's'} this week</p>
          </>
        ) : (
          <>
            <div className="heat-head">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i}>{d}</span>)}</div>
            <div className="heat">
              {monthCells.map((c, i) => (
                <i key={i} className={`${heatLevel(c.v)} ${c.future ? 'future' : ''}`} style={c.key ? undefined : { visibility: 'hidden' }} title={c.key ? `${c.key}: ${c.v} items` : ''} />
              ))}
            </div>
            <p className="tiny faint mt-s">You studied on {studiedDays} day{studiedDays === 1 ? '' : 's'} this month.</p>
          </>
        )}
      </div>

      <div className="grid g2">
        <div className="card row" style={{ gap: 16, flexWrap: 'nowrap' }}>
          <Ring value={todayCount / goal} label={`${Math.min(999, todayCount)}`} />
          <div>
            <div className="kicker"><Target size={14} /> Daily goal</div>
            <div className="small muted mt-s">{todayCount >= goal ? 'Goal reached today!' : `${goal - todayCount} more items to reach ${goal}.`}</div>
          </div>
        </div>
        <div className="card">
          <div className="row" style={{ gap: 18 }}>
            <div className="stat"><b><Flame size={20} color="var(--red)" style={{ verticalAlign: '-2px' }} /> {st}</b><span>day streak</span></div>
            <div className="stat"><b><BookCheck size={20} color="var(--sage-strong)" style={{ verticalAlign: '-2px' }} /> {Object.keys(s.completed).length}/6</b><span>lessons done</span></div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-h"><h3>Recent activity</h3><History size={18} className="faint" /></div>
        {s.events.length === 0 ? (
          <Empty icon={<History size={22} />} title="No activity yet">Your completed lessons, quizzes and exams will appear here.</Empty>
        ) : (
          <div className="list">
            {s.events.slice(0, 6).map((e, i) => (
              <div key={i} className="li small">
                <span className="grow">{e.text}</span>
                <span className="faint nowrap">{timeAgo(e.ts)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
