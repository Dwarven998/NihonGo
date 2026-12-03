// Topic registry: every vocabulary item and question belongs to exactly one topic.
// Topics drive filters, weakness tracking and per-topic exam results.

export interface Topic {
  id: string;
  lesson: number;
  label: string;
  section: string; // anchor id of the lesson section that teaches it
}

export const TOPICS: Topic[] = [
  { id: 'l7-concept', lesson: 7, label: 'Ko-So-A-Do distance rules', section: 'l7-intro' },
  { id: 'l7-kore', lesson: 7, label: 'kore / sore / are / dore', section: 'l7-1' },
  { id: 'l7-things', lesson: 7, label: 'Vocabulary: things', section: 'l7-1' },
  { id: 'l7-kono', lesson: 7, label: 'kono / sono / ano / dono', section: 'l7-2' },
  { id: 'l7-items', lesson: 7, label: 'Vocabulary: electronics & vehicles', section: 'l7-2' },
  { id: 'l7-adj', lesson: 7, label: 'Vocabulary: adjectives & colors', section: 'l7-2' },
  { id: 'l7-koko', lesson: 7, label: 'koko / soko / asoko / doko', section: 'l7-3' },
  { id: 'l7-places', lesson: 7, label: 'Vocabulary: places', section: 'l7-3' },
  { id: 'l7-kochira', lesson: 7, label: 'kochira / sochira / achira / dochira', section: 'l7-4' },

  { id: 'l8-age', lesson: 8, label: 'Age (~sai)', section: 'l8-1' },
  { id: 'l8-hours', lesson: 8, label: 'Hours (~ji / ~jikan)', section: 'l8-2' },
  { id: 'l8-minutes', lesson: 8, label: 'Minutes (~fun / ~pun) & han', section: 'l8-2' },
  { id: 'l8-ampm', lesson: 8, label: 'Gozen / gogo & time phrases', section: 'l8-2' },
  { id: 'l8-months', lesson: 8, label: 'Months (~gatsu)', section: 'l8-3' },
  { id: 'l8-days', lesson: 8, label: 'Days of the week', section: 'l8-3' },
  { id: 'l8-dates', lesson: 8, label: 'Dates (~nichi)', section: 'l8-3' },
  { id: 'l8-kagetsu', lesson: 8, label: 'Counting months (~kagetsu)', section: 'l8-3' },
  { id: 'l8-year', lesson: 8, label: 'Years & complete dates', section: 'l8-3' },

  { id: 'l9-intro', lesson: 9, label: 'Self-introduction', section: 'l9-1' },

  { id: 'l10-groups', lesson: 10, label: 'Verb groups', section: 'l10-1' },
  { id: 'l10-verbs', lesson: 10, label: 'Vocabulary: verbs', section: 'l10-1' },
  { id: 'l10-masu', lesson: 10, label: '~masu / ~masen conjugation', section: 'l10-2' },
  { id: 'l10-tense', lesson: 10, label: 'Tense & polarity', section: 'l10-2' },

  { id: 'l11-o', lesson: 11, label: 'Particle o & transitive verbs', section: 'l11-1' },
  { id: 'l11-food', lesson: 11, label: 'Vocabulary: food', section: 'l11-vocab' },
  { id: 'l11-drinks', lesson: 11, label: 'Vocabulary: drinks', section: 'l11-vocab' },
  { id: 'l11-nouns', lesson: 11, label: 'Vocabulary: other nouns & verbs', section: 'l11-vocab' },
  { id: 'l11-nani', lesson: 11, label: 'nani o … ka', section: 'l11-2' },
  { id: 'l11-shimasu', lesson: 11, label: 'Noun + o shimasu', section: 'l11-3' },

  { id: 'l12-words', lesson: 12, label: 'Vocabulary: time expressions', section: 'l12-vocab' },
  { id: 'l12-tense', lesson: 12, label: 'Time words & tense', section: 'l12-1' },
  { id: 'l12-ni', lesson: 12, label: 'Particle ni with numeric time', section: 'l12-2' },
];

export const TOPIC_BY_ID: Record<string, Topic> = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

export const LESSON_META: { num: number; title: string; jp: string; short: string }[] = [
  { num: 7, title: 'Ko-So-A-Do', jp: 'こそあど', short: 'Demonstratives for things, people, places and directions' },
  { num: 8, title: 'Age, Time, and Calendar', jp: '年・時・暦', short: 'Counting age, telling time, months, days and dates' },
  { num: 9, title: 'Self-Introduction', jp: 'じこしょうかい', short: 'Introducing your name, origin, age, school and major' },
  { num: 10, title: 'Introduction to Verbs', jp: 'どうし', short: 'Three verb groups and the ~masu form' },
  { num: 11, title: 'Transitive Verbs', jp: 'を', short: 'Particle o, direct objects, nani o and o shimasu' },
  { num: 12, title: 'Time Expressions', jp: 'じかん', short: 'Time words, tense, and particle ni' },
];
