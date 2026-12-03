// Builds the full question bank: hand-written questions + questions generated from the vocabulary.
import { HAND_QUESTIONS, type Question } from '../data/questions';
import { VOCAB, type Vocab } from '../data/vocab';
import { sample } from './text';

export interface BankQuestion extends Question {
  vocabId?: string;
}

const script = (v: Vocab) => v.jp || v.kanji || '';
const jpDisplay = (v: Vocab) => (v.jp ? v.jp : v.kanji ? `${v.kanji}` : v.romaji);

// Topics whose items are full sentences/phrases rather than single words (no reverse e2j MC)
const PHRASEY = new Set(['l9-intro', 'l8-ampm', 'l8-year', 'l11-o']);

function distractors(v: Vocab, field: 'en' | 'romaji', n: number): string[] {
  const same = VOCAB.filter((x) => x.topic === v.topic && x.id !== v.id && x.en !== v.en && x.romaji !== v.romaji);
  const lesson = VOCAB.filter((x) => x.lesson === v.lesson && x.topic !== v.topic && x.en !== v.en && x.romaji !== v.romaji);
  const pool = Array.from(new Set((same.length >= n ? same : [...same, ...lesson]).map((x) => x[field]))).filter((s) => s !== v[field]);
  return sample(pool, n);
}

function gen(): BankQuestion[] {
  const out: BankQuestion[] = [];
  for (const v of VOCAB) {
    // Japanese → English (recognition)
    out.push({
      id: `g-je-${v.id}`,
      vocabId: v.id,
      lesson: v.lesson,
      topic: v.topic,
      type: 'j2e',
      prompt: 'What does this mean?',
      jp: v.jp && v.kanji ? `${v.kanji}` : jpDisplay(v),
      choices: [v.en, ...distractors(v, 'en', 3)],
      answer: v.en,
      explanation: `${v.jp ? v.jp + ' · ' : ''}${v.kanji ? v.kanji + ' · ' : ''}${v.romaji} = ${v.en}${v.note ? ` (${v.note})` : ''}.`,
      level: 1,
    });
    // English → Japanese (recall, multiple choice)
    if (!PHRASEY.has(v.topic)) {
      out.push({
        id: `g-ej-${v.id}`,
        vocabId: v.id,
        lesson: v.lesson,
        topic: v.topic,
        type: 'mc',
        prompt: `Which is "${v.en}" in Japanese?`,
        choices: [v.romaji, ...distractors(v, 'romaji', 3)],
        answer: v.romaji,
        explanation: `"${v.en}" = ${v.romaji}${script(v) ? ` (${script(v)})` : ''}${v.note ? ` — ${v.note}` : ''}.`,
        level: v.note ? 2 : 1,
      });
    }
    // Romaji recognition from script
    if (script(v)) {
      out.push({
        id: `g-ro-${v.id}`,
        vocabId: v.id,
        lesson: v.lesson,
        topic: v.topic,
        type: 'romaji',
        prompt: 'How is this read? Choose the romaji.',
        jp: script(v),
        choices: [v.romaji, ...distractors(v, 'romaji', 3)],
        answer: v.romaji,
        explanation: `${script(v)} is read "${v.romaji}" — ${v.en}.`,
        level: 1,
      });
    }
    // Verbs: ~masu form (typed recall) and group identification
    if (v.topic === 'l10-verbs' && v.masu && v.group) {
      out.push({
        id: `g-ms-${v.id}`,
        vocabId: v.id,
        lesson: 10,
        topic: 'l10-masu',
        type: 'e2j',
        prompt: `Type the ~masu form of "${v.romaji}" (${v.en}).`,
        jp: v.jp,
        answer: v.masu,
        explanation: `${v.romaji} is a Group ${v.group} verb → ${v.masu}.${v.note ? ' ' + v.note + '.' : ''}`,
        level: v.note ? 3 : 2,
      });
      out.push({
        id: `g-gr-${v.id}`,
        vocabId: v.id,
        lesson: 10,
        topic: 'l10-groups',
        type: 'grammar',
        prompt: `Which verb group does "${v.romaji}" (${v.jp}) belong to?`,
        choices: ['Group 1 (-u verb)', 'Group 2 (-ru verb)', 'Group 3 (irregular)'],
        answer: ['Group 1 (-u verb)', 'Group 2 (-ru verb)', 'Group 3 (irregular)'][v.group - 1],
        explanation:
          v.group === 1
            ? `${v.romaji} is an -u verb${v.note ? ': ' + v.note : ''} → ${v.masu}.`
            : v.group === 2
              ? `${v.romaji} ends in -ru with e/i before it → -ru verb → ${v.masu}.`
              : `${v.romaji} ends in suru/kuru → irregular → ${v.masu}.`,
        level: v.note ? 3 : 2,
      });
      if (v.group !== 3 || v.romaji === 'suru' || v.romaji === 'kuru') {
        const stem = v.masu.replace(/masu$/, '');
        out.push({
          id: `g-neg-${v.id}`,
          vocabId: v.id,
          lesson: 10,
          topic: 'l10-masu',
          type: 'fill',
          prompt: `"${v.romaji}" — choose the PAST NEGATIVE form.`,
          choices: [`${stem}masen deshita`, `${stem}mashita`, `${stem}masen`, `${stem}masu`],
          answer: `${stem}masen deshita`,
          explanation: `Past negative = stem + masen deshita → ${stem}masen deshita.`,
          level: 2,
        });
      }
    }
  }
  return out;
}

export const BANK: BankQuestion[] = [...HAND_QUESTIONS, ...gen()];
export const BANK_BY_ID: Record<string, BankQuestion> = Object.fromEntries(BANK.map((q) => [q.id, q]));
