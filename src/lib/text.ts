// Romaji answer normalization: case, spacing, punctuation, macrons and long-vowel spelling are ignored,
// so "jūsu", "juusu" and "Jusu" all match, and "kuji han" matches "kujihan".
// Consonants are kept exact, so ippun ≠ ipun and yokka ≠ youka.
export function normRomaji(s: string): string {
  let t = s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  t = t.replace(/\[|\]|\(|\)/g, '');
  t = t.replace(/\bwo\b/g, 'o');
  t = t.replace(/[^a-z0-9]/g, '');
  t = t.replace(/ou/g, 'o').replace(/([aeiou])\1+/g, '$1');
  return t;
}

export function checkTyped(input: string, answer: string, accept: string[] = []): boolean {
  const n = normRomaji(input);
  if (!n) return false;
  return [answer, ...accept].some((a) => normRomaji(a) === n || normRomaji(a.replace(/\([^)]*\)/g, '')) === n);
}

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function sample<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, n);
}

export function todayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function dayDiff(a: string, b: string): number {
  const [y1, m1, d1] = a.split('-').map(Number);
  const [y2, m2, d2] = b.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

export function addDays(key: string, n: number): string {
  const [y, m, d] = key.split('-').map(Number);
  return todayKey(new Date(y, m - 1, d + n));
}

export function pct(c: number, a: number): number {
  return a ? Math.round((c / a) * 100) : 0;
}

export function timeAgo(ts: number): string {
  const s = Math.round((Date.now() - ts) / 1000);
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? 'yesterday' : `${d} days ago`;
}

export function fmtClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
