// Derived numbers. Everything here is computed from the learner's own recorded activity — no placeholders.
import { VOCAB } from '../data/vocab';
import { TOPICS, LESSON_META, TOPIC_BY_ID } from '../data/topics';
import { LESSONS } from '../data/lessons';
import { BANK } from './questionGen';
import { MASTERED_BOX, weakTopics, type State } from './store';
import { addDays, dayDiff, todayKey } from './text';

export const FLASH_VOCAB = VOCAB; // every vocabulary entry is a flashcard

export function vocabStats(s: State, lesson?: number) {
  const list = lesson ? FLASH_VOCAB.filter((v) => v.lesson === lesson) : FLASH_VOCAB;
  let mastered = 0, learning = 0, due = 0;
  const now = Date.now();
  for (const v of list) {
    const c = s.cards[v.id];
    if (!c) continue;
    if (c.box >= MASTERED_BOX) mastered++;
    else learning++;
    if (c.due <= now) due++;
  }
  return { total: list.length, mastered, learning, seen: mastered + learning, due, unseen: list.length - mastered - learning };
}

export function lessonQuizStats(s: State, lesson: number) {
  let c = 0, a = 0;
  for (const t of TOPICS) if (t.lesson === lesson && s.topics[t.id]) { c += s.topics[t.id][0]; a += s.topics[t.id][1]; }
  return { c, a, acc: a ? c / a : null };
}

export function sectionsRead(s: State, lesson: number) {
  const L = LESSONS.find((l) => l.num === lesson)!;
  const n = L.sections.filter((x) => s.read[x.id]).length;
  return { n, total: L.sections.length };
}

/** Per-lesson mastery 0..1 combining vocab mastery and quiz accuracy (used by the radar). */
export function lessonMastery(s: State, lesson: number): number {
  const v = vocabStats(s, lesson);
  const qz = lessonQuizStats(s, lesson);
  const vocabPart = v.total ? v.mastered / v.total : 0;
  const quizPart = qz.acc === null ? 0 : qz.acc * Math.min(1, qz.a / 20); // needs ~20 answers for full weight
  return 0.5 * vocabPart + 0.5 * quizPart;
}

/** Overall readiness: lessons studied, vocabulary mastered, topics practised to ≥75%. */
export function readiness(s: State) {
  const lessonsDone = Object.keys(s.completed).length / LESSON_META.length;
  const v = vocabStats(s);
  const vocab = v.total ? v.mastered / v.total : 0;
  const solid = TOPICS.filter((t) => {
    const x = s.topics[t.id];
    return x && x[1] >= 3 && x[0] / x[1] >= 0.75;
  }).length;
  const topics = solid / TOPICS.length;
  return { value: (lessonsDone + vocab + topics) / 3, lessonsDone, vocab, topics, solid };
}

export function totals(s: State) {
  let a = 0, c = 0;
  for (const k in s.topics) { c += s.topics[k][0]; a += s.topics[k][1]; }
  return { a, c, acc: a ? c / a : null };
}

export function weekSeries(s: State) {
  const t = todayKey();
  return Array.from({ length: 7 }, (_, i) => {
    const k = addDays(t, i - 6);
    const d = s.days[k];
    const [y, m, dd] = k.split('-').map(Number);
    return { key: k, label: new Date(y, m - 1, dd).toLocaleDateString(undefined, { weekday: 'short' }), value: d ? d.q + d.cards : 0, today: i === 6 };
  });
}

/** Calendar-month grid (Sunday-first) for the current month. */
export function monthGrid(s: State) {
  const now = new Date();
  const first = new Date(now.getFullYear(), now.getMonth(), 1);
  const days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const cells: { key: string | null; v: number; future: boolean; day?: number }[] = [];
  for (let i = 0; i < first.getDay(); i++) cells.push({ key: null, v: 0, future: false });
  const t = todayKey();
  for (let d = 1; d <= days; d++) {
    const k = todayKey(new Date(now.getFullYear(), now.getMonth(), d));
    const x = s.days[k];
    cells.push({ key: k, v: x ? x.q + x.cards : 0, future: dayDiff(t, k) > 0, day: d });
  }
  return cells;
}

export const heatLevel = (v: number) => (v === 0 ? '' : v < 10 ? 'l1' : v < 30 ? 'l2' : v < 60 ? 'l3' : 'l4');

export function examDaysLeft(s: State): number | null {
  if (!s.profile.examDate) return null;
  return dayDiff(todayKey(), s.profile.examDate);
}

export interface Rec {
  kicker: string;
  title: string;
  body: string;
  href: string;
  cta: string;
  kanji: string;
}

export function recommendation(s: State, liveExam: boolean): Rec {
  if (liveExam) return { kicker: 'In progress', title: 'Finish your mock exam', body: 'You have a mock examination in progress. Your answers and remaining time were saved.', href: '#exam', cta: 'Resume exam', kanji: '試' };
  const mistakes = Object.keys(s.mistakes).length;
  const v = vocabStats(s);
  const nextLesson = LESSON_META.find((l) => !s.completed[l.num]);
  const weak = weakTopics(s, 1)[0];
  if (mistakes >= 8) return { kicker: 'Fix mistakes first', title: `Review ${mistakes} missed questions`, body: 'Clearing recent mistakes while they are fresh is the fastest way to raise your score.', href: '#mistakes', cta: 'Start Mistake Review', kanji: '直' };
  if (v.due >= 20) return { kicker: 'Spaced repetition', title: `${v.due} flashcards are due`, body: 'These words are about to slip. A short review now locks them into long-term memory.', href: '#flashcards', cta: 'Review flashcards', kanji: '覚' };
  if (nextLesson) {
    const L = LESSONS.find((l) => l.num === nextLesson.num)!;
    const unread = L.sections.find((x) => !s.read[x.id]) ?? L.sections[0];
    const started = L.sections.some((x) => s.read[x.id]);
    return {
      kicker: started ? 'Continue learning' : 'Next lesson',
      title: `Lesson ${nextLesson.num}: ${nextLesson.title}`,
      body: `${nextLesson.short}. ${started ? `Pick up at “${unread.title}”.` : 'Read it through, then practise with the lesson quiz.'}`,
      href: `#${started ? unread.id : 'lesson-' + nextLesson.num}`,
      cta: started ? 'Continue lesson' : 'Start lesson',
      kanji: '学',
    };
  }
  if (weak) {
    const t = TOPIC_BY_ID[weak.id];
    return { kicker: 'Targeted practice', title: `Strengthen: ${t.label}`, body: `You're at ${Math.round(weak.acc * 100)}% on this topic (Lesson ${t.lesson}). A focused set will bring it up.`, href: `#practice-${weak.id}`, cta: 'Practise this topic', kanji: '練' };
  }
  return { kicker: 'Exam readiness', title: 'Take a full mock examination', body: 'All lessons are complete. Test yourself under exam conditions across every topic.', href: '#exam', cta: 'Start mock exam', kanji: '試' };
}

export const bankSize = BANK.length;
