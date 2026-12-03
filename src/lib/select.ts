// Adaptive question selection: weighs weak topics, previous mistakes and unseen questions,
// de-prioritizes questions already answered correctly several times in a row.
import { BANK, type BankQuestion } from './questionGen';
import type { State } from './store';
import { shuffle } from './text';

export interface PickOpts {
  lessons?: number[];
  topics?: string[];
  types?: string[];
  exclude?: Set<string>;
  adaptive?: boolean;
  progressive?: boolean; // order by difficulty (easy → hard)
}

export function poolFor(o: PickOpts): BankQuestion[] {
  return BANK.filter(
    (q) =>
      (!o.lessons?.length || o.lessons.includes(q.lesson)) &&
      (!o.topics?.length || o.topics.includes(q.topic)) &&
      (!o.types?.length || o.types.includes(q.type)),
  );
}

export function weight(q: BankQuestion, s: State): number {
  const st = s.q[q.id];
  const t = s.topics[q.topic];
  const topicAcc = t && t[1] >= 2 ? t[0] / t[1] : 0.6;
  let w = 1 + 2 * (1 - topicAcc); // weak topics come up more often
  if (!st) w += 1.2; // unseen
  else {
    if (!st.ok) w += 3; // last answer was wrong
    if (st.streak >= 2) w *= 0.35;
    if (st.streak >= 4) w *= 0.4;
    const mins = (Date.now() - st.last) / 60000;
    if (mins < 5) w *= 0.15; // avoid repeating within a session
  }
  if (s.mistakes[q.id]) w += 2;
  if (q.id.startsWith('h')) w *= 1.3; // hand-written questions test understanding, favour them a bit
  return w;
}

function weightedSample<T>(items: T[], weights: number[], n: number): T[] {
  const out: T[] = [];
  const it = items.slice();
  const ws = weights.slice();
  while (out.length < n && it.length) {
    const total = ws.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    let i = 0;
    for (; i < ws.length - 1; i++) {
      r -= ws[i];
      if (r <= 0) break;
    }
    out.push(it[i]);
    it.splice(i, 1);
    ws.splice(i, 1);
  }
  return out;
}

// Avoid near-duplicates in one set: the same vocab word asked two ways.
function dedupeVocab(list: BankQuestion[]): BankQuestion[] {
  const seen = new Set<string>();
  return list.filter((q) => {
    if (!q.vocabId) return true;
    if (seen.has(q.vocabId)) return false;
    seen.add(q.vocabId);
    return true;
  });
}

export function pick(s: State, n: number, o: PickOpts): BankQuestion[] {
  let pool = poolFor(o).filter((q) => !o.exclude?.has(q.id));
  if (!pool.length) return [];
  let chosen: BankQuestion[];
  if (o.adaptive === false) chosen = shuffle(pool).slice(0, n * 2);
  else chosen = weightedSample(pool, pool.map((q) => weight(q, s)), Math.min(pool.length, n * 2));
  chosen = dedupeVocab(chosen).slice(0, n);
  if (chosen.length < n) {
    pool = pool.filter((q) => !chosen.includes(q));
    chosen = chosen.concat(shuffle(pool).slice(0, n - chosen.length));
  }
  if (o.progressive) chosen.sort((a, b) => a.level - b.level);
  return chosen;
}

/* ---------- Mock exam builder ---------- */

const EXAM_SHARE: Record<number, number> = { 7: 0.22, 8: 0.22, 9: 0.1, 10: 0.16, 11: 0.15, 12: 0.15 };

export function buildExam(s: State, total: number): BankQuestion[] {
  const out: BankQuestion[] = [];
  const lessons = Object.keys(EXAM_SHARE).map(Number);
  const quotas = lessons.map((l) => Math.max(2, Math.round(total * EXAM_SHARE[l])));
  let diff = quotas.reduce((a, b) => a + b, 0) - total;
  for (let i = 0; diff !== 0; i = (i + 1) % quotas.length) {
    if (diff > 0 && quotas[i] > 2) { quotas[i]--; diff--; }
    else if (diff < 0) { quotas[i]++; diff++; }
  }
  lessons.forEach((l, i) => {
    const pool = BANK.filter((q) => q.lesson === l);
    // exam leans on understanding: favour level 2–3 and hand-written questions, mix types, cover topics
    const byTopic = new Map<string, BankQuestion[]>();
    shuffle(pool).forEach((q) => byTopic.set(q.topic, [...(byTopic.get(q.topic) ?? []), q]));
    const picked: BankQuestion[] = [];
    const typeCount: Record<string, number> = {};
    const topics = shuffle([...byTopic.keys()]);
    let guard = 0;
    while (picked.length < quotas[i] && guard++ < 500) {
      for (const t of topics) {
        if (picked.length >= quotas[i]) break;
        const list = byTopic.get(t)!;
        const idx = list.findIndex(
          (q) => !picked.includes(q) && (typeCount[q.type] ?? 0) < Math.ceil(quotas[i] / 3) && (q.level >= 2 || q.id.startsWith('h') || Math.random() < 0.35) && !picked.some((p) => p.vocabId && p.vocabId === q.vocabId),
        );
        if (idx >= 0) {
          const q = list.splice(idx, 1)[0];
          picked.push(q);
          typeCount[q.type] = (typeCount[q.type] ?? 0) + 1;
        }
      }
    }
    out.push(...picked);
  });
  void s;
  return shuffle(out);
}
