// App state: one JSON object, saved to localStorage on every change and (when available)
// synced to the viewer's private per-account document so progress follows them across devices.
import { useSyncExternalStore } from 'react';
import { todayKey } from './text';
import { TOPIC_BY_ID } from '../data/topics';

export interface Card { box: number; due: number; seen: number; lapses: number; last: number }
export interface QStat { a: number; c: number; last: number; ok: boolean; streak: number }
export interface Day { q: number; c: number; cards: number; lessons: number; sec: number }
export interface Session {
  id: string;
  kind: 'practice' | 'quick' | 'mistakes' | 'exam' | 'focused' | 'drill';
  ts: number;
  total: number;
  correct: number;
  sec: number;
  byTopic: Record<string, [number, number]>;
  label: string;
}
export interface ExamRecord {
  id: string;
  ts: number;
  total: number;
  correct: number;
  sec: number;
  limitSec: number;
  auto: boolean;
  items: { qid: string; given: string; ok: boolean; order?: string[] }[];
}
export interface Event { ts: number; kind: 'lesson' | 'quiz' | 'exam' | 'cards' | 'mistakes'; text: string }

export interface State {
  v: 1;
  updatedAt: number;
  profile: { name: string; examDate: string; examMinutes: number; examCount: number; dailyGoal: number; dir: 'je' | 'ej' };
  completed: Record<string, number>; // lesson num → ts
  read: Record<string, number>; // section id → ts
  cards: Record<string, Card>;
  q: Record<string, QStat>;
  topics: Record<string, [number, number]>; // topic → [correct, attempts]
  mistakes: Record<string, { ts: number; n: number; fix: number }>;
  days: Record<string, Day>;
  sessions: Session[];
  exams: ExamRecord[];
  events: Event[];
  lastLesson?: { num: number; section: string; ts: number };
}

const KEY = 'nihongo-final-exam-v1';

export function fresh(): State {
  return {
    v: 1,
    updatedAt: 0,
    profile: { name: '', examDate: '', examMinutes: 45, examCount: 40, dailyGoal: 30, dir: 'je' },
    completed: {},
    read: {},
    cards: {},
    q: {},
    topics: {},
    mistakes: {},
    days: {},
    sessions: [],
    exams: [],
    events: [],
  };
}

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && s.v === 1) return { ...fresh(), ...s, profile: { ...fresh().profile, ...s.profile } };
    }
  } catch {
    /* storage unavailable */
  }
  return fresh();
}

let state: State = load();
let storageOk = true;
const subs = new Set<() => void>();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    storageOk = true;
  } catch {
    storageOk = false;
  }
  scheduleSync();
}

export function getState() {
  return state;
}
export function storageWorks() {
  return storageOk;
}

export function update(fn: (draft: State) => void) {
  const next: State = structuredClone(state);
  fn(next);
  next.updatedAt = Date.now();
  state = next;
  persist();
  subs.forEach((f) => f());
}

export function replaceState(s: State, save = true) {
  state = { ...fresh(), ...s, profile: { ...fresh().profile, ...s.profile } };
  if (save) persist();
  else {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }
  subs.forEach((f) => f());
}

export function subscribe(f: () => void) {
  subs.add(f);
  return () => subs.delete(f);
}

export function useAppState(): State {
  return useSyncExternalStore(subscribe, getState, getState);
}

/* ---------- helpers that mutate ---------- */

function day(d: State): Day {
  const k = todayKey();
  return (d.days[k] ??= { q: 0, c: 0, cards: 0, lessons: 0, sec: 0 });
}

export function logEvent(d: State, kind: Event['kind'], text: string) {
  d.events.unshift({ ts: Date.now(), kind, text });
  d.events = d.events.slice(0, 40);
}

export function recordAnswer(qid: string, topic: string, ok: boolean, vocabId?: string, opts: { mistakeMode?: boolean } = {}) {
  update((d) => {
    const s = (d.q[qid] ??= { a: 0, c: 0, last: 0, ok: false, streak: 0 });
    s.a++;
    if (ok) s.c++;
    s.last = Date.now();
    s.ok = ok;
    s.streak = ok ? s.streak + 1 : 0;
    const t = (d.topics[topic] ??= [0, 0]);
    t[1]++;
    if (ok) t[0]++;
    const dd = day(d);
    dd.q++;
    if (ok) dd.c++;
    if (!ok) {
      const m = (d.mistakes[qid] ??= { ts: Date.now(), n: 0, fix: 0 });
      m.n++;
      m.fix = 0;
      m.ts = Date.now();
      if (vocabId && d.cards[vocabId]) {
        // a wrong answer sends the word back to the start of the spaced-repetition ladder
        d.cards[vocabId].box = 0;
        d.cards[vocabId].due = Date.now();
      }
    } else if (d.mistakes[qid]) {
      d.mistakes[qid].fix++;
      // cleared after two correct answers in a row (or one in Mistake Review)
      if (d.mistakes[qid].fix >= (opts.mistakeMode ? 1 : 2)) delete d.mistakes[qid];
    }
  });
}

/** Learner says a typed answer was actually right (e.g. an acceptable alternative wording). */
export function overrideToCorrect(qid: string, topic: string) {
  update((d) => {
    const s = d.q[qid];
    if (!s || s.ok) return;
    s.c++;
    s.ok = true;
    s.streak = 1;
    const t = d.topics[topic];
    if (t) t[0]++;
    const dd = day(d);
    dd.c++;
    const m = d.mistakes[qid];
    if (m) {
      if (m.n <= 1) delete d.mistakes[qid];
      else m.n--;
    }
  });
}

// Leitner-style spaced repetition: box 0..5, intervals grow with the box.
const INTERVALS_MIN = [0, 10, 60 * 24, 60 * 24 * 3, 60 * 24 * 7, 60 * 24 * 14];
export const MASTERED_BOX = 3;

export function rateCard(id: string, known: boolean) {
  update((d) => {
    const c = (d.cards[id] ??= { box: 0, due: 0, seen: 0, lapses: 0, last: 0 });
    c.seen++;
    c.last = Date.now();
    if (known) c.box = Math.min(5, c.box + 1);
    else {
      if (c.box > 0) c.lapses++;
      c.box = 0;
    }
    c.due = Date.now() + INTERVALS_MIN[c.box] * 60000;
    day(d).cards++;
  });
}

export function addSession(s: Omit<Session, 'id' | 'ts'>) {
  update((d) => {
    d.sessions.unshift({ ...s, id: Math.random().toString(36).slice(2), ts: Date.now() });
    d.sessions = d.sessions.slice(0, 120);
    day(d).sec += s.sec;
    logEvent(d, s.kind === 'mistakes' ? 'mistakes' : 'quiz', `${s.label}: ${s.correct}/${s.total} correct`);
  });
}

export function topicAcc(s: State, topic: string): number | null {
  const t = s.topics[topic];
  if (!t || t[1] < 3) return null;
  return t[0] / t[1];
}

export function weakTopics(s: State, limit = 5) {
  return Object.entries(s.topics)
    .filter(([id, [, a]]) => a >= 3 && TOPIC_BY_ID[id])
    .map(([id, [c, a]]) => ({ id, acc: c / a, a, c }))
    .filter((x) => x.acc < 0.75)
    .sort((x, y) => x.acc - y.acc || y.a - x.a)
    .slice(0, limit);
}

export function streak(s: State): number {
  let n = 0;
  const d = new Date();
  const active = (k: string) => {
    const x = s.days[k];
    return !!x && x.q + x.cards + x.lessons > 0;
  };
  if (!active(todayKey(d))) d.setDate(d.getDate() - 1); // today not started yet doesn't break the streak
  while (active(todayKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function markSectionRead(id: string, lesson: number) {
  if (state.read[id] && state.lastLesson?.section === id) return;
  update((d) => {
    d.read[id] ??= Date.now();
    d.lastLesson = { num: lesson, section: id, ts: Date.now() };
  });
}

export function toggleComplete(num: number, title: string) {
  update((d) => {
    if (d.completed[num]) delete d.completed[num];
    else {
      d.completed[num] = Date.now();
      day(d).lessons++;
      logEvent(d, 'lesson', `Completed Lesson ${num}: ${title}`);
    }
  });
}

export function resetAll() {
  replaceState({ ...fresh(), updatedAt: Date.now() });
}

/* ---------- cross-device sync through the artifact's private per-user store ---------- */

type SyncStatus = 'local' | 'connecting' | 'synced' | 'saving' | 'error';
let syncStatus: SyncStatus = 'local';
const syncSubs = new Set<() => void>();
const setSync = (s: SyncStatus) => {
  syncStatus = s;
  syncSubs.forEach((f) => f());
};
export function useSyncStatus() {
  return useSyncExternalStore(
    (f) => (syncSubs.add(f), () => syncSubs.delete(f)),
    () => syncStatus,
    () => syncStatus,
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let docRef: any = null;
let timer: number | undefined;
let writing = false;
let dirty = false;

function scheduleSync() {
  if (!docRef) return;
  dirty = true;
  window.clearTimeout(timer);
  timer = window.setTimeout(flush, 2500);
}

async function flush() {
  if (!docRef || writing || !dirty) return;
  writing = true;
  dirty = false;
  setSync('saving');
  try {
    await docRef.set({ json: JSON.stringify(state), updatedAt: state.updatedAt });
    setSync('synced');
  } catch {
    setSync('error');
  } finally {
    writing = false;
    if (dirty) scheduleSync();
  }
}

export async function initSync() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const c = (window as any).claude;
  if (!c || typeof c.use !== 'function') return;
  setSync('connecting');
  try {
    const [db, user] = await Promise.all([c.use('db'), c.use('user')]);
    if (!db || !user) return setSync('local');
    const id = await user.id();
    if (!id) return setSync('local');
    const ref = db.doc(`data/users/${id}/progress`);
    const snap = await Promise.race([ref.get(), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 10000))]);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const s = snap as any;
    docRef = ref;
    if (s.exists) {
      const body = s.data();
      const remote = JSON.parse(String(body.json)) as State;
      if (remote && remote.v === 1 && (remote.updatedAt || 0) > (state.updatedAt || 0)) {
        replaceState(remote, false);
        setSync('synced');
        return;
      }
    }
    if (state.updatedAt > 0) {
      dirty = true;
      await flush();
    } else setSync('synced');
  } catch {
    setSync('local');
    docRef = null;
  }
}
