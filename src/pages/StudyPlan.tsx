import { BookOpen, Check, FileCheck2, Layers, PencilLine, RotateCcw, Zap } from 'lucide-react';
import { Header } from '../components/Header';
import { Bar, Note } from '../components/ui';
import { update, useAppState } from '../lib/store';
import { LESSON_META } from '../data/topics';
import { examDaysLeft, vocabStats } from '../lib/metrics';
import { addDays, todayKey } from '../lib/text';

const MODES = [
  { icon: Zap, t: 'Quick Review', d: '10 mixed questions, ~5 minutes', href: '#practice-quick', c: '' },
  { icon: BookOpen, t: 'Focused Study', d: 'One lesson: read it, then its quiz', href: '#modules', c: 'blue' },
  { icon: Layers, t: 'Vocabulary Drill', d: 'Spaced-repetition flashcards', href: '#flashcards', c: '' },
  { icon: PencilLine, t: 'Practice Mode', d: 'Unlimited questions, explanations', href: '#practice', c: 'blue' },
  { icon: FileCheck2, t: 'Exam Mode', d: 'Timed mock final examination', href: '#exam', c: 'amber' },
  { icon: RotateCcw, t: 'Mistake Review', d: 'Re-answer what you got wrong', href: '#mistakes', c: 'red' },
];

export default function StudyPlan() {
  const s = useAppState();
  const left = examDaysLeft(s);
  const today = s.days[todayKey()] ?? { q: 0, c: 0, cards: 0, lessons: 0, sec: 0 };
  const goal = s.profile.dailyGoal;
  const remaining = LESSON_META.filter((l) => !s.completed[l.num]);
  const v = vocabStats(s);

  // Plan: spread unfinished lessons across the days before the last two; last two days are exam + mistakes.
  const days: { key: string; items: string[] }[] = [];
  if (left !== null && left >= 0) {
    const span = Math.max(1, Math.min(left + 1, 21));
    const studyDays = Math.max(1, span - 2);
    for (let i = 0; i < span; i++) days.push({ key: addDays(todayKey(), i), items: [] });
    remaining.forEach((l, i) => {
      const d = Math.min(studyDays - 1, Math.floor((i * studyDays) / Math.max(1, remaining.length)));
      days[d].items.push(`Study Lesson ${l.num}: ${l.title}, then its lesson quiz`);
    });
    days.forEach((d, i) => {
      if (i >= span - 2 && span > 2) d.items.push(i === span - 1 ? 'Light review: flashcards + Mistake Review only' : 'Full mock examination, then review every wrong answer');
      else d.items.push(`Flashcards: ${goal} cards`, i % 2 ? 'Quick Review (10 questions)' : 'Mistake Review');
      if (i > 0 && i % 4 === 0 && i < span - 2) d.items.push('Mock examination (interleaved check-in)');
    });
  }

  return (
    <>
      <Header title="Study Plan" sub="A day-by-day plan to your exam date, and the study modes to use when you have 5 minutes or an hour." />
      <div className="card pad-lg">
        <div className="card-h"><h2>Today</h2><span className="badge green">goal: {goal} cards</span></div>
        <div className="grid g3">
          <div className="stat-tile"><div className="stat"><b>{today.cards}/{goal}</b><span>flashcards reviewed</span></div><Bar value={(today.cards / goal) * 100} /></div>
          <div className="stat-tile"><div className="stat"><b>{today.q}</b><span>questions answered ({today.c} correct)</span></div></div>
          <div className="stat-tile"><div className="stat"><b>{v.due}</b><span>flashcards due now</span></div></div>
        </div>
      </div>

      <div className="sec-title"><h2>Study modes</h2></div>
      <div className="grid g3">
        {MODES.map((m) => (
          <a key={m.t} className={`qa ${m.c}`} href={m.href}><span className="ic"><m.icon size={20} /></span><div><b>{m.t}</b><span>{m.d}</span></div></a>
        ))}
      </div>

      <div className="sec-title"><h2>Day-by-day plan</h2></div>
      {left === null ? (
        <div className="card pad-lg">
          <div className="field" style={{ maxWidth: 320 }}>
            <label htmlFor="ed">When is your final exam?</label>
            <input id="ed" type="date" className="input" min={todayKey()} onChange={(e) => e.target.value && update((d) => { d.profile.examDate = e.target.value; })} />
            <span className="help">The plan and the dashboard countdown use this date.</span>
          </div>
        </div>
      ) : left < 0 ? (
        <Note tone="tip">Your saved exam date has passed. Set a new one in <a href="#preferences">Settings</a>.</Note>
      ) : (
        <div className="grid g3">
          {days.map((d, i) => {
            const [y, m, dd] = d.key.split('-').map(Number);
            const done = s.days[d.key];
            return (
              <div key={d.key} className="card pad" style={i === 0 ? { borderColor: 'var(--sage)' } : undefined}>
                <div className="row between"><b>{i === 0 ? 'Today' : new Date(y, m - 1, dd).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</b>{i === days.length - 1 && left <= 20 ? <span className="badge red">exam eve</span> : done && done.q + done.cards > 0 ? <span className="badge green"><Check size={12} /> active</span> : null}</div>
                <ul className="small" style={{ margin: '8px 0 0', paddingLeft: 18 }}>{d.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            );
          })}
        </div>
      )}
      {left !== null && left > 20 && <p className="tiny faint mt-s">Showing the next 21 days of the plan.</p>}
    </>
  );
}
