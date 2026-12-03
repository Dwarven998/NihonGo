// Structured lesson content. Wording follows the slides; "tip"/"mistake" notes are study aids
// that restate the slides' own rules. "flag" notes mark places where the slides look inconsistent.

export type Block =
  | { k: 'p'; text: string }
  | { k: 'pattern'; title?: string; lines: string[] }
  | { k: 'vocab'; topic: string; title?: string; showGroup?: boolean }
  | { k: 'ex'; title?: string; items: Ex[] }
  | { k: 'table'; title?: string; head: string[]; rows: string[][] }
  | { k: 'note'; tone: 'tip' | 'mistake' | 'flag' | 'culture'; text: string }
  | { k: 'distance' };

export interface Ex {
  jp?: string;
  r: string;
  en: string;
  note?: string;
}

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export interface Lesson {
  num: number;
  sections: Section[];
  keyPoints: string[];
}

export const LESSONS: Lesson[] = [
  /* ================= LESSON 7 ================= */
  {
    num: 7,
    keyPoints: [
      'Ko~ = near the speaker · So~ = near the listener (or a bit distant when both share a place) · A~ = far from both · Do~ = question word.',
      'kore/sore/are stand alone as the topic; kono/sono/ano must be followed by a noun.',
      'Dono N is marked with ga, not wa: Dono sumaho ga atarashii desu ka.',
      'Koko/soko/asoko can be the topic (Koko wa toire desu) or the statement (Toire wa koko desu).',
      'Kochira/sochira/achira are the polite forms of koko/soko/asoko; dochira = which way / which of two.',
      'Dore = which of three or more; dochira = which of two.',
    ],
    sections: [
      {
        id: 'l7-intro',
        title: 'What are Ko-So-A-Do?',
        blocks: [
          { k: 'p', text: 'Ko-So-A-Do are sets of demonstratives. They are used to refer to, illustrate, or point out things, people, and places. They are named this way because ko-, so-, a- and do- are the prefixes of each demonstrative.' },
          { k: 'p', text: 'Which one you use depends on the location or distance of the thing, person, or place.' },
          { k: 'distance' },
          {
            k: 'table',
            head: ['Prefix', 'Meaning', 'Things', 'Specific thing / person', 'Places', 'Directions (polite)'],
            rows: [
              ['Ko~', 'near the speaker', 'kore これ', 'kono この + N', 'koko ここ', 'kochira こちら'],
              ['So~', 'near the listener, or a bit distant from both when they share the same place', 'sore それ', 'sono その + N', 'soko そこ', 'sochira そちら'],
              ['A~', 'far from both the speaker and the listener', 'are あれ', 'ano あの + N', 'asoko あそこ', 'achira あちら'],
              ['Do~', 'used to ask questions', 'dore どれ', 'dono どの + N', 'doko どこ', 'dochira どちら'],
            ],
          },
          { k: 'note', tone: 'mistake', text: 'The "a" form of places is asoko (not "ako"). Every other row follows the plain ko/so/a/do prefix.' },
        ],
      },
      {
        id: 'l7-1',
        title: '7.1 Demonstratives for Things — kore, sore, are',
        blocks: [
          { k: 'p', text: 'Kore, sore, and are are demonstratives for things. They are used as the topic of the sentence and are marked with the particle wa. The statement of the sentence is the noun being referred to.' },
          { k: 'pattern', title: 'Sentence pattern', lines: ['Topic wa statement desu.', 'Kore / Sore / Are  wa  noun  desu.'] },
          {
            k: 'ex',
            title: 'Sample sentences',
            items: [
              { jp: 'これ は えんぴつ です。', r: 'Kore wa enpitsu desu.', en: 'This is a pencil.' },
              { jp: 'これ は ボールペン です。', r: 'Kore wa boorupen desu.', en: 'This is a ballpen.' },
              { jp: 'それ は ほん です。', r: 'Sore wa hon desu.', en: 'That is a book.', note: 'Slide prints これ here; the romaji and English say sore/that.' },
              { jp: 'それ は じしょ です。', r: 'Sore wa jisho desu.', en: 'That is a dictionary.' },
              { jp: 'あれ は しゃしん です。', r: 'Are wa shashin desu.', en: 'That is a picture over there.' },
              { jp: 'あれ は つくえ です。', r: 'Are wa tsukue desu.', en: 'That is a desk over there.' },
            ],
          },
          { k: 'pattern', title: 'Asking "what?" — nan replaces the statement', lines: ['Kore / Sore / Are  wa  nan  desu ka.'] },
          {
            k: 'ex',
            items: [
              { jp: 'これ は なん です か。', r: 'Kore wa nan desu ka.', en: 'What is this? (lit. This is what?)' },
              { jp: 'それ は なん です か。', r: 'Sore wa nan desu ka.', en: 'What is that? (lit. That is what?)' },
              { jp: 'あれ は なん です か。', r: 'Are wa nan desu ka.', en: 'What is that over there?' },
            ],
          },
          { k: 'pattern', title: 'Asking the price — ikura replaces the statement', lines: ['Kore / Sore / Are  wa  ikura  desu ka.'] },
          {
            k: 'ex',
            items: [
              { jp: 'これ は いくら です か。', r: 'Kore wa ikura desu ka.', en: 'How much is this?' },
              { jp: 'それ は いくら です か。', r: 'Sore wa ikura desu ka.', en: 'How much is that?' },
              { jp: 'あれ は いくら です か。', r: 'Are wa ikura desu ka.', en: 'How much is that over there?' },
            ],
          },
          { k: 'p', text: 'Dore (which) is the last word of this set. It is used to ask which one among three or more choices — for example when the listener is trying to clarify the thing pointed out.' },
          { k: 'ex', items: [{ jp: 'どれ です か。', r: 'Dore desu ka.', en: 'Which one? / Which is it?' }] },
          { k: 'note', tone: 'tip', text: 'Questions end with ka: "desu" → "desu ka". Nan, ikura and dore take the place of the answer in the sentence.' },
          { k: 'vocab', topic: 'l7-things', title: 'Vocabulary — things' },
          {
            k: 'ex',
            title: 'Exercise #19 (page 70)',
            items: [
              { jp: 'これ は めいし です。', r: 'Kore wa meishi desu.', en: 'This is a business card.' },
              { jp: 'これ は ざっし です。', r: 'Kore wa zasshi desu.', en: 'This is a magazine.' },
              { jp: 'これ は てちょう です か。', r: 'Kore wa techou desu ka.', en: 'Is this a pocket notebook?' },
              { jp: 'それ は しんぶん です。', r: 'Sore wa shinbun desu.', en: 'That is a newspaper.' },
              { jp: 'それ は いす です か。', r: 'Sore wa isu desu ka.', en: 'Is that a chair?' },
              { jp: 'あれ は とけい です。', r: 'Are wa tokei desu.', en: 'That is a clock over there.' },
              { jp: 'あれ は コンピューター です か。', r: 'Are wa konpyuutaa desu ka.', en: 'Is that a computer over there?' },
              { jp: 'あれ は なん です か。', r: 'Are wa nan desu ka.', en: 'What is that over there?' },
              { jp: 'これ は いくら です か。', r: 'Kore wa ikura desu ka.', en: 'How much is this?' },
              { jp: 'どれ です か。', r: 'Dore desu ka.', en: 'Which one?' },
            ],
          },
        ],
      },
      {
        id: 'l7-2',
        title: '7.2 Specific Things and People — kono, sono, ano',
        blocks: [
          { k: 'p', text: 'Kono, sono, and ano are demonstratives for specific things, as well as for people. They always come before a noun (a thing or a person). Like kore/sore/are, the choice depends on the location of the thing or person.' },
          { k: 'p', text: 'The statement in this pattern may be an adjective that describes the specific thing, or a noun + no to express ownership.' },
          { k: 'pattern', title: 'Sentence pattern', lines: ['Kono / Sono / Ano  +  noun  wa  statement  desu.', 'statement = adjective, or (person) no = ownership'] },
          {
            k: 'ex',
            title: 'Comparing kore and kono',
            items: [
              { jp: 'これ は スマホ です。', r: 'Kore wa sumaho desu.', en: 'This is a smart phone.' },
              { jp: 'この スマホ は あたらしい です。', r: 'Kono sumaho wa atarashii desu.', en: 'This smart phone is new.' },
              { jp: 'これ は カメラ です。', r: 'Kore wa kamera desu.', en: 'This is a camera.' },
              { jp: 'この カメラ は やすい です。', r: 'Kono kamera wa yasui desu.', en: 'This camera is inexpensive.' },
            ],
          },
          {
            k: 'ex',
            title: 'Comparing sore and sono',
            items: [
              { jp: 'それ は ラジオ です。', r: 'Sore wa rajio desu.', en: 'That is a radio.' },
              { jp: 'その ラジオ は ふるい です。', r: 'Sono rajio wa furui desu.', en: 'That radio is old.' },
              { jp: 'それ は パソコン です。', r: 'Sore wa pasokon desu.', en: 'That is a laptop.' },
              { jp: 'その パソコン は ちいさい です。', r: 'Sono pasokon wa chiisai desu.', en: 'That laptop is small.' },
            ],
          },
          {
            k: 'ex',
            title: 'Comparing are and ano',
            items: [
              { jp: 'あれ は くるま です。', r: 'Are wa kuruma desu.', en: 'That is a car over there.' },
              { jp: 'あの くるま は たかい です。', r: 'Ano kuruma wa takai desu.', en: 'That car over there is expensive.' },
              { jp: 'あの くるま は わたし の です。', r: 'Ano kuruma wa watashi no desu.', en: 'That car over there is mine.' },
              { jp: 'あれ は テレビ です。', r: 'Are wa terebi desu.', en: 'That is a television over there.' },
              { jp: 'あの テレビ は おおきい です。', r: 'Ano terebi wa ookii desu.', en: 'That television over there is big.' },
              { jp: 'あの テレビ は なかむら さん の です。', r: 'Ano terebi wa Nakamura san no desu.', en: "That television over there is Mr. Nakamura's." },
            ],
          },
          { k: 'pattern', title: 'Dono N (which N) — marked with ga', lines: ['Dono  +  noun  ga  statement  desu ka.'] },
          {
            k: 'ex',
            items: [
              { jp: 'この スマホ は あたらしい です。', r: 'Kono sumaho wa atarashii desu.', en: 'This smart phone is new.' },
              { jp: 'どの スマホ が あたらしい です か。', r: 'Dono sumaho ga atarashii desu ka.', en: 'Which smart phone is new?', note: 'Slide kana omits か; the romaji includes ka.' },
              { jp: 'あの くるま は たかい です。', r: 'Ano kuruma wa takai desu.', en: 'That car over there is expensive.' },
              { jp: 'どの くるま が たかい です か。', r: 'Dono kuruma ga takai desu ka.', en: 'Which car is expensive?' },
            ],
          },
          { k: 'note', tone: 'mistake', text: 'Do not use kono alone ("Kono wa…") — kono/sono/ano always need a noun after them. Use kore/sore/are when there is no noun.' },
          { k: 'note', tone: 'mistake', text: 'With dono, the particle changes from wa to ga: "Dono kuruma ga takai desu ka", not "Dono kuruma wa…".' },
          { k: 'vocab', topic: 'l7-items', title: 'Vocabulary — electronics & vehicles' },
          { k: 'vocab', topic: 'l7-adj', title: 'Vocabulary — adjectives & colors' },
        ],
      },
      {
        id: 'l7-3',
        title: '7.3 Demonstratives for Places — koko, soko, asoko',
        blocks: [
          { k: 'p', text: 'Koko, soko, and asoko are demonstratives for places. When the speaker and listener are in the same place, soko may refer to a place a little distant from both, while asoko refers to a place that is far or even more distant.' },
          { k: 'pattern', title: 'Naming the place (koko/soko/asoko as the topic)', lines: ['Koko / Soko / Asoko  wa  noun (place)  desu.'] },
          {
            k: 'ex',
            items: [
              { jp: 'ここ は しょくどう です。', r: 'Koko wa shokudou desu.', en: 'This is a dining hall.' },
              { jp: 'ここ は へや です。', r: 'Koko wa heya desu.', en: 'This is a room.' },
              { jp: 'そこ は だいどころ です。', r: 'Soko wa daidokoro desu.', en: 'That is the kitchen.' },
              { jp: 'そこ は げんかん です。', r: 'Soko wa genkan desu.', en: 'That is the entrance.' },
              { jp: 'あそこ は としょかん です。', r: 'Asoko wa toshokan desu.', en: 'That is a library over there.' },
              { jp: 'あそこ は きっさてん です。', r: 'Asoko wa kissaten desu.', en: 'That is the café over there.' },
            ],
          },
          { k: 'pattern', title: 'Asking the name of a place — nan', lines: ['Koko / Soko / Asoko  wa  nan  desu ka.'] },
          {
            k: 'ex',
            items: [
              { jp: 'ここ は なん です か。', r: 'Koko wa nan desu ka.', en: 'What is this place?' },
              { jp: 'そこ は なん です か。', r: 'Soko wa nan desu ka.', en: 'What is that place?' },
              { jp: 'あそこ は なん です か。', r: 'Asoko wa nan desu ka.', en: 'What is that place over there?' },
            ],
          },
          { k: 'pattern', title: 'Pointing out the location (koko/soko/asoko as the statement)', lines: ['Noun (place)  wa  koko / soko / asoko  desu.'] },
          {
            k: 'ex',
            items: [
              { jp: 'ここ は トイレ です。', r: 'Koko wa toire desu.', en: 'This is the toilet.' },
              { jp: 'トイレ は ここ です。', r: 'Toire wa koko desu.', en: 'The toilet is this place (here).' },
              { jp: 'そこ は きょうしつ です。', r: 'Soko wa kyoushitsu desu.', en: 'That is the classroom.', note: 'Slide kana misspells this as きょうしす.' },
              { jp: 'きょうしつ は そこ です。', r: 'Kyoushitsu wa soko desu.', en: 'The classroom is that place (there).' },
            ],
          },
          { k: 'pattern', title: 'Asking where — doko', lines: ['Noun (place / thing / person)  wa  doko  desu ka.'] },
          {
            k: 'ex',
            items: [
              { jp: 'エレベーター は そこ です。', r: 'Erebeetaa wa soko desu.', en: 'The elevator is that place (there).' },
              { jp: 'エレベーター は どこ です か。', r: 'Erebeetaa wa doko desu ka.', en: 'Where is the elevator?' },
              { jp: 'しんぶん は どこ です か。', r: 'Shinbun wa doko desu ka.', en: 'Where is the newspaper?' },
              { jp: 'おとうさん は どこ です か。', r: 'Otousan wa doko desu ka.', en: 'Where is father?' },
            ],
          },
          { k: 'p', text: 'When asking which country, school or company a person is from, it is more common to ask "Where is your school/company?" than "What is the name of your school?"' },
          {
            k: 'ex',
            items: [
              { jp: 'がっこう は どこ です か。', r: 'Gakkou wa doko desu ka.', en: 'Where is your school?' },
              { jp: 'かいしゃ は どこ です か。', r: 'Kaisha wa doko desu ka.', en: 'Where is your company? (= Where do you work?)' },
            ],
          },
          { k: 'note', tone: 'tip', text: 'Swap test: "Koko wa toire desu" (This is the toilet) ↔ "Toire wa koko desu" (The toilet is here). Whichever comes before wa is the topic.' },
          { k: 'vocab', topic: 'l7-places', title: 'Vocabulary — places' },
        ],
      },
      {
        id: 'l7-4',
        title: '7.4 Demonstratives for Directions — kochira, sochira, achira',
        blocks: [
          { k: 'p', text: 'Kochira, sochira, and achira mean "this way", "that way", and "that way over there". They are the polite equivalents of koko, soko, and asoko. Dochira — like doko — asks a question: "which way", and it is also the polite way of asking "where".' },
          { k: 'pattern', title: 'Sentence pattern', lines: ['Noun (place)  wa  kochira / sochira / achira  desu.', 'Noun (place)  wa  dochira  desu ka.'] },
          {
            k: 'ex',
            items: [
              { jp: 'きょうしつ は こちら です。', r: 'Kyoushitsu wa kochira desu.', en: 'The classroom is this way (here).' },
              { jp: 'エレベーター は あちら です。', r: 'Erebeetaa wa achira desu.', en: 'The elevator is that way (over there).' },
              { jp: 'レストラン は どちら です か。', r: 'Resutoran wa dochira desu ka.', en: 'Which way is to the restaurant?' },
            ],
          },
          { k: 'p', text: 'Kochira is also used when introducing a person, since it is the politest of the demonstratives. It is also used in the reply to "Douzo yoroshiku onegaishimasu."' },
          {
            k: 'ex',
            items: [
              { jp: 'こちら は やまだ さん です。', r: 'Kochira wa Yamada san desu.', en: 'This is Mr. Yamada.' },
              { jp: 'こちら こそ どうぞ よろしく。', r: 'Kochira koso douzo yoroshiku.', en: 'I am pleased to meet you too.' },
            ],
          },
          { k: 'p', text: 'Dochira may also be used to ask which of two things or objects shown.' },
          {
            k: 'ex',
            items: [
              { jp: 'どちら です か。', r: 'Dochira desu ka.', en: 'Which one? (of the two things)' },
              { jp: 'どれ です か。', r: 'Dore desu ka.', en: 'Which one? (of three or more things)' },
            ],
          },
          { k: 'note', tone: 'mistake', text: 'Dochira = which of TWO; dore = which of THREE OR MORE. This is a classic exam trap.' },
        ],
      },
    ],
  },

  /* ================= LESSON 8 ================= */
  {
    num: 8,
    keyPoints: [
      'Age = number + ~sai. Exceptions: issai (1), hassai (8), jussai (10 and multiples: nijussai, sanjussai…). Ages ending in 1 and 8 still use issai / hassai.',
      'Hatachi = 20 years old (no ~sai). Seijin no Hi (Coming-of-Age Day) is the second Monday of January.',
      'Time = number + ~ji. Exceptions: yoji (4), shichiji (7), kuji (9). Duration adds ~kan: yojikan.',
      'Minutes: 2, 5, 7, 9 → ~fun; the rest → ~pun. 1, 6, 8, 10 → ippun, roppun, happun, juppun.',
      'Gozen (A.M.) and gogo (P.M.) come BEFORE the time. Han = half past.',
      'Months = number + ~gatsu. Exceptions: shigatsu (April), shichigatsu (July), kugatsu (September).',
      'Dates 1–10, 14, 20, 24 have special names; the rest are number + ~nichi. Tsuitachi is a date only — "one day" is ichinichi.',
      'Counting months uses ~kagetsu: ikkagetsu, rokkagetsu, hakkagetsu, jukkagetsu.',
      'Year = ~nen. Complete dates are written Year (年) Month (月) Date (日).',
    ],
    sections: [
      {
        id: 'l8-1',
        title: '8.1 Age',
        blocks: [
          { k: 'p', text: 'The counter suffix ~sai is used to express age. It means "~ years old". The pattern is the plain counting number + sai, but there are exceptions for numbers 1, 8, and 20.' },
          {
            k: 'table',
            head: ['Age', 'Japanese', 'Age', 'Japanese'],
            rows: [
              ['1 year old', 'issai ★', '6 years old', 'rokusai'],
              ['2 years old', 'nisai', '7 years old', 'nanasai'],
              ['3 years old', 'sansai', '8 years old', 'hassai ★'],
              ['4 years old', 'yonsai', '9 years old', 'kyuusai'],
              ['5 years old', 'gosai', '10 years old', 'jussai ★'],
            ],
          },
          { k: 'p', text: 'Ages that end with 1 and 8 still use issai and hassai:' },
          {
            k: 'table',
            head: ['Age', 'Japanese'],
            rows: [['11 years old', 'juu issai'], ['18 years old', 'juu hassai'], ['21 years old', 'nijuu issai'], ['28 years old', 'nijuu hassai'], ['31 years old', 'sanjuu issai'], ['38 years old', 'sanjuu hassai']],
          },
          { k: 'p', text: 'Ages in multiples of 10 are written differently — instead of "juu", they are written with one u and a double s:' },
          {
            k: 'table',
            head: ['Age', 'Japanese'],
            rows: [['10 years old', 'jussai'], ['20 years old', 'nijussai'], ['30 years old', 'sanjussai'], ['40 years old', 'yonjussai'], ['50 years old', 'gojussai']],
          },
          { k: 'p', text: 'Hatachi means twenty years old. There is no need to add ~sai, because hatachi already means twenty years old. It is a special term and also has a special celebration in Japan.' },
          { k: 'note', tone: 'culture', text: 'Seijin no Hi (Coming-of-Age Day) is a national holiday in Japan celebrating young people officially recognized as adults. It is celebrated every second Monday of January. Those who can join reached 20 from April 2 of the previous year, plus those still 19 during the celebration who will turn 20 by April 1 of the current year.' },
          {
            k: 'ex',
            title: 'Expressions relating to age',
            items: [
              { jp: 'なんさいですか。', r: 'Nansai desu ka.', en: 'How old are you? (casual form)' },
              { jp: 'おいくつですか。', r: 'Oikutsu desu ka.', en: 'How old are you? (polite form)' },
            ],
          },
          { k: 'note', tone: 'mistake', text: 'Common slips: "ichisai" (→ issai), "hachisai" (→ hassai), "juusai" (→ jussai), "nijuusai" (→ nijussai or hatachi).' },
        ],
      },
      {
        id: 'l8-2',
        title: '8.2 Time',
        blocks: [
          { k: 'p', text: 'The counter suffix ~ji is used to express time; it means "~ o\'clock". Time is jikan in Japanese. Like age, some time numbers do not follow plain counting: 4, 7, and 9 o\'clock have different number terms. Adding ~kan gives hours as a duration.' },
          {
            k: 'table',
            head: ['', "time (o'clock)", 'hours (duration)'],
            rows: [
              ["1 o'clock", 'ichiji', 'ichijikan'],
              ["2 o'clock", 'niji', 'nijikan'],
              ["3 o'clock", 'sanji', 'sanjikan'],
              ["4 o'clock", 'yoji ★', 'yojikan ★'],
              ["5 o'clock", 'goji', 'gojikan'],
              ["6 o'clock", 'rokuji', 'rokujikan'],
              ["7 o'clock", 'shichiji ★', 'shichijikan ★'],
              ["8 o'clock", 'hachiji', 'hachijikan'],
              ["9 o'clock", 'kuji ★', 'kujikan ★'],
              ["10 o'clock", 'juuji', 'juujikan'],
              ["11 o'clock", 'juuichiji', 'juuichijikan'],
              ["12 o'clock", 'juuniji', 'juunijikan'],
            ],
          },
          { k: 'p', text: 'Han is added after ~ji to express half past the hour.' },
          { k: 'table', head: ['Time', 'Japanese'], rows: [['1:30', 'ichiji han'], ['2:30', 'niji han'], ['3:30', 'sanji han']] },
          { k: 'p', text: 'The suffix for minutes is ~fun or ~pun depending on the last digit. Minutes whose last digit is 2, 5, 7, or 9 use ~fun; the rest use ~pun. Take note: 1, 6, 8, and 10 minutes are ippun, roppun, happun, and juppun.' },
          {
            k: 'table',
            head: ['~pun', '', '~fun', ''],
            rows: [
              ['1 minute', 'ippun ★', '2 minutes', 'nifun'],
              ['3 minutes', 'sanpun', '5 minutes', 'gofun'],
              ['4 minutes', 'yonpun', '7 minutes', 'nanafun'],
              ['6 minutes', 'roppun ★', '9 minutes', 'kyuufun'],
              ['8 minutes', 'happun ★', '', ''],
              ['10 minutes', 'juppun ★', '', ''],
            ],
          },
          { k: 'p', text: 'From 11 minutes on, the same ippun, roppun, happun, juppun forms continue:' },
          {
            k: 'table',
            head: ['Minutes', 'Japanese', 'Minutes', 'Japanese'],
            rows: [
              ['11', 'juuippun', '10', 'juppun'],
              ['16', 'juuroppun', '20', 'nijuppun'],
              ['18', 'juuhappun', '30', 'sanjuppun'],
              ['21', 'nijuuippun', '40', 'yonjuppun'],
              ['26', 'nijuuroppun', '50', 'gojuppun'],
              ['28', 'nijuuhappun', '60', 'rokujuppun'],
            ],
          },
          { k: 'p', text: 'A.M. is gozen and P.M. is gogo. Gozen and gogo are placed BEFORE the numeral time: 8:00 A.M. is gozen hachiji, and 1:00 P.M. is gogo ichiji.' },
          {
            k: 'ex',
            title: 'Expressions relating to time',
            items: [
              { jp: '(いま)なんじですか。', r: '(Ima) nanji desu ka.', en: 'What time is it (now)?' },
              { jp: '(いまは)ごごさんじはんです。', r: '(Ima wa) gogo sanji han desu.', en: 'It is 3:30 P.M. (now).' },
              { jp: 'じかんがありますか。', r: 'Jikan ga arimasu ka.', en: 'Do you have time?' },
              { jp: 'はい、あります。', r: 'Hai, arimasu.', en: 'Yes, I have.' },
              { jp: 'いいえ、ありません。', r: 'Iie, arimasen.', en: "No, I don't have." },
            ],
          },
          { k: 'note', tone: 'mistake', text: '"yonji", "nanaji", "kyuuji" are wrong — use yoji, shichiji, kuji. And "8:00 A.M." is gozen hachiji, never "hachiji gozen".' },
        ],
      },
      {
        id: 'l8-3',
        title: '8.3 Calendar',
        blocks: [
          { k: 'p', text: 'A calendar is composed of months, days of the week, and dates. This part also covers counters for the number of months and number of days. In English, months have names; in Japanese, months simply use regular counting + the suffix ~gatsu.' },
          { k: 'vocab', topic: 'l8-months', title: 'Months' },
          { k: 'note', tone: 'mistake', text: 'April = shigatsu (not yongatsu), July = shichigatsu (not nanagatsu), September = kugatsu (not kyuugatsu).' },
          { k: 'vocab', topic: 'l8-days', title: 'Days of the Week' },
          { k: 'p', text: 'Dates: regular dates use the suffix ~nichi. However, dates 1–10 have specific terms, as do the dates 14, 20, and 24. Dates can also mean a number of days, except tsuitachi, which is used as a date only — to mean "1 day" as a duration, ichinichi is used instead.' },
          { k: 'vocab', topic: 'l8-dates', title: 'Dates' },
          { k: 'p', text: 'Counter for months: months in the calendar use ~gatsu, while counting the number of months as a duration uses ~kagetsu. Watch the numbers that deviate from "regular counting + ~kagetsu".' },
          { k: 'vocab', topic: 'l8-kagetsu', title: 'Counting months (~kagetsu)' },
          { k: 'p', text: 'Year: the suffix for year when referring to a date is ~nen. Example: 2024 = Nisen nijuu yon nen; 1989 = Sen kyuuhyaku hachijuu kyuu nen.' },
          { k: 'p', text: 'Complete dates in Japanese are arranged in this order: Year (年) Month (月) Date (日). October 12, 2014 → 2014年10月12日.' },
          { k: 'note', tone: 'flag', text: 'The slide reads the example as "Nisen juuyon nen juu gatsu nijuuni nichi", but "nijuuni nichi" is the 22nd. The 12th is "juuni nichi". Also, the birthday sentence and Exercise #22 say the month and date first, then the year — both orders appear in your materials, so this app accepts either.' },
          {
            k: 'ex',
            title: 'Sentences relating to dates',
            items: [
              { jp: 'いつですか。/ いつ？', r: 'Itsu desu ka. / Itsu?', en: 'When is it? / When?' },
              { jp: 'なんがつですか。/ なんがつ？', r: 'Nangatsu desu ka. / Nangatsu?', en: 'What month is it?' },
              { jp: 'なんようびですか。/ なんようび？', r: 'Nanyoubi desu ka. / Nanyoubi?', en: 'What day is it? / What day?' },
              { jp: 'おたんじょうびはいつですか。', r: 'Otanjoubi wa itsu desu ka.', en: 'When is your birthday?' },
              { jp: 'わたしのたんじょうびはごがつにじゅうよっかせんきゅうひゃくはちじゅうきゅうねんです。(私の誕生日は五月二十四日千九百八十九年です。)', r: 'Watashi no tanjoubi wa gogatsu nijuuyokka sen kyuuhyaku hachijuu kyuu nen desu.', en: 'My birthday is on May 24, 1989.' },
            ],
          },
          {
            k: 'table',
            title: 'Exercise #22 — calendar terms in romaji',
            head: ['#', 'English', 'Answer'],
            rows: [
              ['1', 'April', 'Shigatsu'], ['2', 'October', 'Juugatsu'], ['3', 'Tuesday', 'Kayoubi'], ['4', 'Friday', 'Kinyoubi'], ['5', 'Saturday', 'Doyoubi'],
              ['6', '1st day', 'tsuitachi'], ['7', '4th day', 'yokka'], ['8', '8th day', 'youka'], ['9', 'January 5', 'Ichigatsu itsuka'], ['10', 'February 14', 'Nigatsu juuyokka'],
              ['11', 'June 12', 'Rokugatsu juuni nichi'], ['12', 'one day', 'ichi nichi'], ['13', 'seven days', 'nanoka / nanoka kan'], ['14', 'thirty days', 'sanjuunichi / sanjuunichi kan'], ['15', 'year 1995', 'sen kyuuhyaku kyuujuu go nen'],
              ['16', 'year 2010', 'nisen juu nen'], ['17', '8 months', 'hakkagetsu'], ['18', '16 months', 'juurokkagetsu'], ['19', 'September 20, 1996', 'Kugatsu hatsuka, sen kyuuhyaku kyuujuu roku nen'], ['20', 'November 24, 2018', 'Juuichigatsu nijuuyokka, nisen juuhachi nen'],
            ],
          },
          { k: 'note', tone: 'mistake', text: 'yokka (4th) vs youka (8th) are easy to mix up. Also: the 14th and 24th use yokka (juuyokka, nijuuyokka), and the 20th is hatsuka.' },
        ],
      },
    ],
  },

  /* ================= LESSON 9 ================= */
  {
    num: 9,
    keyPoints: [
      'Open with Hajimemashite.',
      'Name: ___ to moushimasu / Watashi wa ___ desu / Watashi no namae wa ___ desu.',
      'Nickname: ___ to yonde kudasai.',
      'Origin: ___ kara kimashita. Residence: ___ ni sunde imasu.',
      'Age uses Lesson 8: Hatachi desu / Nijuuissai desu.',
      'Occupation: (school/company) no shain / kyoushi / gakusei desu.',
      'Year & major: ichi nensei desu / Senmon wa ___ desu.',
      'Close with (Douzo) yoroshiku onegaishimasu.',
    ],
    sections: [
      {
        id: 'l9-1',
        title: 'Lesson 9: Self-Introduction',
        blocks: [
          { k: 'p', text: 'A self-introduction follows a fixed order. Replace the underlined parts in the slides (name, place, age, school, year, major) with your own details.' },
          {
            k: 'ex',
            title: 'Opening greeting',
            items: [{ r: 'Hajimemashite.', en: 'How do you do? / Hello.' }],
          },
          {
            k: 'ex',
            title: 'Name',
            items: [
              { r: 'Erika to moushimasu.', en: 'I am Erika.' },
              { r: 'Watashi wa Erika desu.', en: 'I am Erika.' },
              { r: 'Watashi no namae wa Erika desu.', en: 'My name is Erika.' },
            ],
          },
          { k: 'ex', title: 'Nickname', items: [{ r: 'Eri to yonde kudasai.', en: 'Please call me Eri.' }] },
          {
            k: 'ex',
            title: 'Place',
            items: [
              { r: 'Firipin kara kimashita.', en: 'I came from the Philippines.' },
              { r: 'Cebu ni sunde imasu.', en: 'I live in Cebu.' },
            ],
          },
          {
            k: 'ex',
            title: 'Age',
            items: [
              { r: 'Hatachi desu.', en: 'I am twenty years old.' },
              { r: 'Nijuuissai desu.', en: 'I am twenty-one years old.' },
            ],
          },
          {
            k: 'ex',
            title: 'Occupation',
            items: [
              { r: 'CIT daigaku no shain desu.', en: 'I am an employee of CIT University.' },
              { r: 'CIT daigaku no kyoushi desu.', en: 'I am a teacher of CIT University.' },
              { r: 'CIT daigaku no gakusei desu.', en: 'I am a student of CIT University.' },
            ],
          },
          {
            k: 'ex',
            title: 'Year and major',
            items: [
              { r: 'Watashi wa ichi nensei desu.', en: 'I am a first-year student.' },
              { r: 'Senmon wa banking desu.', en: 'My major is banking.' },
            ],
          },
          {
            k: 'ex',
            title: 'Closing statement',
            items: [{ r: '(Douzo) yoroshiku onegaishimasu.', en: 'Nice to meet you. / Please take care of me. / Please be good to me.' }],
          },
          { k: 'note', tone: 'tip', text: 'Reply you may hear (Lesson 7.4): "Kochira koso douzo yoroshiku." — I am pleased to meet you too.' },
          { k: 'note', tone: 'mistake', text: '"kara kimashita" = came FROM (country); "ni sunde imasu" = live IN (city). Don\'t swap kara and ni.' },
        ],
      },
    ],
  },

  /* ================= LESSON 10 ================= */
  {
    num: 10,
    keyPoints: [
      'Japanese has two tenses: past and non-past. Non-past covers both present and future.',
      'Group 1 (-u verbs): dictionary form ends in -u. Verbs ending in -ru are Group 1 when the letter before -ru is a, u, or o.',
      'Group 1 exceptions that look like -ru verbs: kaeru, shaberu, hairu, kiru (to cut).',
      'Group 2 (-ru verbs): end in -ru with e or i before it.',
      'Group 3 (irregular): kuru and suru (and compounds).',
      '-u verbs: drop -u → -i, add suffix (hanasu → hanashimasu, matsu → machimasu).',
      '-ru verbs: drop -ru, add suffix (taberu → tabemasu).',
      'kuru → kimasu · suru → shimasu.',
      'Suffixes: ~masu · ~masen · ~mashita · ~masen deshita.',
    ],
    sections: [
      {
        id: 'l10-1',
        title: 'Verb groups',
        blocks: [
          { k: 'p', text: 'Doushi (verbs) take up a large part of Japanese grammar. Verbs are grouped into three, and identifying a verb\'s group makes it easier to conjugate.' },
          { k: 'p', text: 'Verbs inflect in tense and polarity. Tense refers to past, present, and future; polarity refers to affirmative or negative. In Japanese there are only two tenses: past and non-past. English uses "will" and "shall" for the future, but Japanese has no equivalent words — so both present and future are classified as non-past.' },
          {
            k: 'table',
            head: ['Group', 'Name', 'How to identify'],
            rows: [
              ['Group 1', '-u verbs', 'The plain / dictionary form ends in -u. Also verbs ending in -ru when the letter before -ru is a, u, or o.'],
              ['Group 2', '-ru verbs', 'Ends in -ru, and the letter before -ru is e or i.'],
              ['Group 3', 'irregular verbs', 'Neither -u nor -ru verbs. Usually end with suru ("to do"); a few end with kuru ("to come").'],
            ],
          },
          { k: 'note', tone: 'mistake', text: 'Exceptions — these end in -eru/-iru but are Group 1 (-u verbs): kaeru (to return), shaberu (to chat), hairu (to enter), kiru (to cut). So: kaerimasu, not "kaemasu".' },
          { k: 'vocab', topic: 'l10-verbs', title: 'Verb list (by group)', showGroup: true },
        ],
      },
      {
        id: 'l10-2',
        title: '10.2 The ~masu form & conjugation',
        blocks: [
          { k: 'p', text: 'The ~masu form makes a sentence formal and polite. The dictionary form (-u, -ru, -suru/-kuru) may still be used in sentences, but it is casual in tone. The ~masu form is the present (non-past) affirmative form.' },
          {
            k: 'table',
            title: 'Tense × polarity',
            head: ['', 'non-past', 'past'],
            rows: [
              ['affirmative', '~masu', '~mashita'],
              ['negative', '~masen', '~masen deshita'],
            ],
          },
          { k: 'pattern', title: '10.3 Conjugating -u verbs', lines: ['1. Drop -u, change to -i (dictionary form → stem form)', '2. Add the appropriate suffix'] },
          {
            k: 'table',
            head: ['dictionary form', 'stem form', '~masu form', '~masen form'],
            rows: [
              ['iu', 'ii', 'iimasu', 'iimasen'],
              ['yobu', 'yobi', 'yobimasu', 'yobimasen'],
              ['hataraku', 'hataraki', 'hatarakimasu', 'hatarakimasen'],
              ['nomu', 'nomi', 'nomimasu', 'nomimasen'],
              ['hanasu', 'hanashi', 'hanashimasu', 'hanashimasen'],
              ['matsu', 'machi', 'machimasu', 'machimasen'],
              ['wakaru', 'wakari', 'wakarimasu', 'wakarimasen'],
              ['toru', 'tori', 'torimasu', 'torimasen'],
              ['kaeru', 'kaeri', 'kaerimasu', 'kaerimasen'],
              ['hairu', 'hairi', 'hairimasu', 'hairimasen'],
            ],
          },
          { k: 'note', tone: 'tip', text: 'Spelling in romaji: -su becomes -shi (hanasu → hanashimasu) and -tsu becomes -chi (matsu → machimasu).' },
          { k: 'pattern', title: '10.5 Conjugating -ru verbs', lines: ['1. Drop -ru (dictionary form → stem form)', '2. Add the appropriate suffix'] },
          {
            k: 'table',
            head: ['dictionary form', 'stem form', '~masu form', '~masen form'],
            rows: [
              ['iru', 'i', 'imasu', 'imasen'],
              ['dekiru', 'deki', 'dekimasu', 'dekimasen'],
              ['miru', 'mi', 'mimasu', 'mimasen'],
              ['okiru', 'oki', 'okimasu', 'okimasen'],
              ['hajimeru', 'hajime', 'hajimemasu', 'hajimemasen'],
              ['miseru', 'mise', 'misemasu', 'misemasen'],
              ['taberu', 'tabe', 'tabemasu', 'tabemasen'],
            ],
          },
          { k: 'pattern', title: '10.7 Conjugating irregular verbs', lines: ['kuru → kimasu', 'suru → shimasu'] },
          {
            k: 'table',
            head: ['dictionary form', 'stem form', '~masu form'],
            rows: [
              ['kuru', 'ki', 'kimasu'],
              ['motte kuru', 'motte ki', 'motte kimasu'],
              ['tsurete kuru', 'tsurete ki', 'tsurete kimasu'],
              ['suru', '—', 'shimasu'],
              ['benkyou suru', '—', 'benkyou shimasu'],
              ['kaimono suru', '—', 'kaimono shimasu'],
              ['sanpo suru', '—', 'sanpo shimasu'],
              ['shoukai suru', '—', 'shoukai shimasu'],
            ],
          },
          {
            k: 'table',
            title: 'All four forms (example: taberu & nomu)',
            head: ['', 'non-past affirmative', 'non-past negative', 'past affirmative', 'past negative'],
            rows: [
              ['taberu', 'tabemasu', 'tabemasen', 'tabemashita', 'tabemasen deshita'],
              ['nomu', 'nomimasu', 'nomimasen', 'nomimashita', 'nomimasen deshita'],
            ],
          },
          { k: 'note', tone: 'mistake', text: 'Do not drop -ru from a Group 1 verb: wakaru → wakarimasu (not "wakamasu"); kaeru → kaerimasu (not "kaemasu").' },
        ],
      },
    ],
  },

  /* ================= LESSON 11 ================= */
  {
    num: 11,
    keyPoints: [
      'A transitive verb needs a direct object (the receiver of the action) to make the thought complete.',
      'The direct object is marked with particle o, written を but read "o".',
      'Pattern: Topic wa direct object o transitive verb.',
      'Nani (what) replaces the direct object to ask what: Akira san wa nani o nomimasu ka.',
      'Nani o shimasu ka = What will you do? · Nani o shimashita ka = What did you do?',
      'Noun + o shimasu turns a noun into an action: kaigi o shimasu, shukudai o shimasu.',
    ],
    sections: [
      {
        id: 'l11-1',
        title: 'Transitive verbs and particle o',
        blocks: [
          { k: 'p', text: 'Transitive verbs are verbs that require an object to receive the action. When a transitive verb has no object, a message may still be conveyed, but the idea is not complete.' },
          { k: 'p', text: 'Example: "She eats." The sentence sounds incomplete — it may be followed by "She eats what?" The answer to this "what" is the direct object. In "She eats sushi", sushi is the direct object, the receiver of the action "eats".' },
          { k: 'p', text: 'In Nihongo the direct object of a transitive verb is marked with particle o. Particle o uses the hiragana を, but it is read as "o".' },
          { k: 'pattern', title: 'Sentence pattern', lines: ['Topic  wa  direct object  o  transitive verb.'] },
          {
            k: 'ex',
            title: '11.1 Sample phrases — direct object o transitive verb',
            items: [
              { jp: 'あさごはんをたべます', r: 'asagohan o tabemasu', en: 'eat breakfast' },
              { jp: 'ジュースをのみます', r: 'jūsu o nomimasu', en: 'drink juice' },
              { r: 'hon o yomimasu', en: 'read a book' },
              { r: 'shinbun o kaimasu', en: 'buy a newspaper' },
              { r: 'repōto o kakimasu', en: 'write a report' },
              { r: 'kuruma o unten shimasu', en: 'drive a car' },
              { r: 'ongaku o kikimasu', en: 'listen to music' },
              { r: 'Nihongo o benkyou shimasu', en: 'study Japanese' },
              { r: 'pen o karimasu', en: 'borrow a pen' },
              { r: 'shawā o abimasu', en: 'take a shower' },
              { r: 'denwa o kakemasu', en: 'call a telephone' },
              { r: 'omiyage o motte kimasu', en: 'bring a souvenir' },
              { r: 'chokorēto o agemasu', en: 'give chocolates' },
              { r: 'surippa o hakimasu', en: 'wear slippers' },
            ],
          },
          { k: 'note', tone: 'mistake', text: 'The particle is written を (wo) but pronounced and romanized "o". Don\'t confuse it with お.' },
        ],
      },
      {
        id: 'l11-vocab',
        title: 'Vocabulary',
        blocks: [
          { k: 'vocab', topic: 'l11-food', title: 'Tabemono (Food)' },
          { k: 'vocab', topic: 'l11-drinks', title: 'Nomimono (Drinks)' },
          { k: 'vocab', topic: 'l11-nouns', title: 'Other nouns & verbs' },
          { k: 'note', tone: 'flag', text: 'kiru appears twice in your slides: "to cut" in Lesson 10 (a Group 1 exception → kirimasu) and "to wear" here (→ kimasu). They are different verbs.' },
        ],
      },
      {
        id: 'l11-2',
        title: 'Asking "what?" — nani o',
        blocks: [
          { k: 'p', text: 'The interrogative nani may replace the direct object when asking what particular object is the receiver of the action.' },
          { k: 'pattern', lines: ['direct object  o  transitive verb', '↓', 'nani  o  transitive verb  ka'] },
          {
            k: 'ex',
            items: [
              { r: 'Akira san wa wain o nomimasu.', en: 'Mr. Akira drinks wine.' },
              { r: 'Akira san wa nani o nomimasu ka.', en: 'Mr. Akira, what will you drink?' },
              { r: 'Aiko chan wa sushi o tabemasu.', en: 'Aiko will eat sushi.' },
              { r: 'Aiko chan wa nani o tabemasu ka.', en: 'Aiko, what will you eat?' },
              { r: 'Kenzou kun wa omiyage o kaimashita.', en: 'Kenzou bought souvenirs.' },
              { r: 'Kenzou kun wa nani o kaimashita ka.', en: 'Kenzou, what did you buy?' },
            ],
          },
        ],
      },
      {
        id: 'l11-3',
        title: 'suru → shimasu and noun + o shimasu',
        blocks: [
          { k: 'p', text: 'The irregular verb suru → shimasu ("to do") is used when asking what a person will do, does, or did.' },
          {
            k: 'ex',
            items: [
              { jp: 'なにをしますか。', r: 'Nani o shimasu ka.', en: 'What will you do? / What do you do?' },
              { jp: 'なにをしましたか。', r: 'Nani o shimashita ka.', en: 'What did you do?' },
            ],
          },
          { k: 'p', text: 'Shimasu may also express something that is not originally a verb but is something you do. "o shimasu" is added to the noun, and the noun becomes an action word.' },
          { k: 'vocab', topic: 'l11-shimasu', title: 'Noun → verb' },
          {
            k: 'ex',
            title: 'Exercise #25',
            items: [
              { r: 'Watashi wa miruku o nomimasu.', en: 'I drink milk.' },
              { r: 'Watashi wa pan o tabemashita.', en: 'I ate bread.' },
              { r: 'Kare wa tegami o kakimasu.', en: 'He writes a letter.' },
              { r: 'Kanojo wa zasshi o yomimasu.', en: 'She reads a magazine.' },
              { r: 'Watashi wa Nihongo o benkyou shimashita.', en: 'I studied Japanese language.' },
              { r: 'Kenji kun wa kuruma o unten shimasu.', en: 'Kenji drives a car.' },
              { r: 'Nakamura san wa wain o nomimashita.', en: 'Mr. Nakamura drank wine.' },
              { r: 'Erika san wa nani o kaimashita ka.', en: 'What did you buy, Ms. Erika?' },
              { r: 'Maria chan wa daietto o shimasu.', en: 'Maria is on a diet.' },
              { r: 'Watanabe sensei wa kaigi o shimashita.', en: 'Teacher Watanabe conducted a meeting.' },
            ],
          },
        ],
      },
    ],
  },

  /* ================= LESSON 12 ================= */
  {
    num: 12,
    keyPoints: [
      'Only two tenses: past and non-past. Present and future use the same ~masu / ~masen form.',
      'Time expressions show WHEN: kyou yasumimasu (today) vs ashita yasumimasu (tomorrow).',
      'Pattern: Topic wa + time expression + (object o) + verb.',
      'Numeric time (hours, minutes, months, dates, years) takes particle ni = in / at / on.',
      'Relative words (kinou, ashita, mainichi, senshuu…) do NOT take ni.',
      'Past time words (kinou, kesa, senshuu, sengetsu, kyonen, ototoi) go with ~mashita.',
    ],
    sections: [
      {
        id: 'l12-vocab',
        title: 'Vocabulary — time expressions',
        blocks: [
          { k: 'p', text: 'Time expressions are essential to express verb tense accurately, since Japanese has only two tenses: past and non-past. Non-past covers present and future, so a present or future sentence uses the same ~masu or ~masen form. The time expression shows whether the action is in the present or will be in the future.' },
          { k: 'vocab', topic: 'l12-words' },
          { k: 'note', tone: 'flag', text: 'The slide\'s English column lists "rainen" for rainen (a typo). Following raishuu (next week) and raigetsu (next month), rainen = next year.' },
          {
            k: 'table',
            title: 'Pattern chart',
            head: ['', 'last (sen/kyo)', 'this (kon/ko)', 'next (rai)', 'every (mai)'],
            rows: [
              ['week', 'senshuu', 'konshuu', 'raishuu', 'maishuu'],
              ['month', 'sengetsu', 'kongetsu', 'raigetsu', 'maitsuki'],
              ['year', 'kyonen', 'kotoshi', 'rainen', 'maitoshi'],
            ],
          },
          { k: 'note', tone: 'mistake', text: 'Irregulars inside the chart: every month = maitsuki (not "maigetsu"), last year = kyonen, this year = kotoshi, every year = maitoshi.' },
        ],
      },
      {
        id: 'l12-1',
        title: '12.1 Sentences with time expressions',
        blocks: [
          { k: 'pattern', title: 'Sentence patterns', lines: ['Topic は + Time expression + Verb', 'or', 'Topic は + Time expression + Object を + Verb'] },
          {
            k: 'ex',
            items: [
              { jp: 'かのじょはきょうやすみます。', r: 'Kanojo wa kyou yasumimasu.', en: 'She takes a rest today. (present)', note: 'Slide kana omits きょう; the romaji includes kyou.' },
              { jp: 'かのじょはあしたやすみます。', r: 'Kanojo wa ashita yasumimasu.', en: 'She will take a rest tomorrow. (future)' },
              { jp: 'かのじょはやすみました。', r: 'Kanojo wa yasumimashita.', en: 'She took a rest. (past)' },
              { jp: 'ニカさんはこんしゅうしんぶんをかいます。', r: 'Nika san wa konshuu shinbun o kaimasu.', en: 'Nica buys newspaper this week. (present)' },
              { jp: 'ニカさんはらいしゅうしんぶんをかいます。', r: 'Nika san wa raishuu shinbun o kaimasu.', en: 'Nica will buy newspaper next week. (future)' },
              { jp: 'ニカさんはせんしゅうしんぶんをかいました。', r: 'Nika san wa senshuu shinbun o kaimashita.', en: 'Nica bought newspaper last week. (past)' },
            ],
          },
          { k: 'note', tone: 'tip', text: 'Same verb, different time word: kaimasu + konshuu = present; kaimasu + raishuu = future. Only the past (senshuu) changes the verb to ~mashita.' },
        ],
      },
      {
        id: 'l12-2',
        title: '12.2 Particle ni',
        blocks: [
          { k: 'p', text: 'Numeral time expressions — hours and minutes, months, dates, and years — are marked with particle ni. Particle ni corresponds to the English prepositions of time in, at, and on.' },
          {
            k: 'ex',
            items: [
              { jp: 'ごぜんごじにおきます。', r: 'Gozen goji ni okimasu.', en: 'I wake up at 5:00 A.M.' },
              { r: 'Watashi wa shichiji han ni asagohan o tabemasu.', en: 'I eat breakfast at 7:30.' },
              { r: 'Eri chan wa ashita gogo rokuji ni eiga o mimasu.', en: 'Eri will watch movie tomorrow at 6:00 P.M.' },
              { r: 'Watashi wa rokugatsu youka ni pātī o shimasu.', en: 'I will hold a party on June 8.' },
              { r: 'Tanaka san wa kinou hachiji yonjuugo fun ni kaerimashita.', en: 'Mr. Tanaka went home yesterday at 8:45.' },
              { r: 'Suzuki san wa shigatsu juugonichi ni kaigi o shimashita.', en: 'Mr. Suzuki conducted a meeting on April 15.' },
            ],
          },
          { k: 'note', tone: 'mistake', text: 'Notice "ashita gogo rokuji ni": ashita (relative word) has no ni; the clock time rokuji gets ni.' },
          {
            k: 'ex',
            title: 'Exercise #26',
            items: [
              { r: 'Watashi wa gogo ichiji ni hirugohan o tabemasu.', en: 'I eat lunch at 1:00 P.M.' },
              { r: 'Watashi wa maiban ongaku o kikimasu.', en: 'I listen to music every night.' },
              { r: 'Watashi wa maiasa shinbun o yomimasu.', en: 'I read a newspaper every morning.' },
              { r: 'Kare wa ashita gozen kujihan ni repōto o kakimasu.', en: 'He will write a report tomorrow at 9:30 A.M.' },
              { r: 'Kanojo wa mainichi gogo yoji ni Nihongo o benkyou shimasu.', en: 'She studies Japanese every day at 4:00 P.M.' },
              { r: 'Ron san wa maishuu utaimasu.', en: 'Ron sings every week.' },
              { r: 'Jana san wa kinou kaimono shimashita.', en: 'Jannah went shopping yesterday.' },
              { r: 'Nīru kun wa sengetsu sakkā o shimashita.', en: 'Neil played soccer last month.' },
              { r: 'Hose san wa ototoi surippa o kaimashita.', en: 'Jose bought slippers the other day.', note: 'ototoi literally = the day before yesterday.' },
              { r: 'Robina san wa kesa shichiji juugo fun ni okimashita.', en: 'Robina woke up this morning at 7:15.' },
            ],
          },
        ],
      },
    ],
  },
];

export const LESSON_BY_NUM: Record<number, Lesson> = Object.fromEntries(LESSONS.map((l) => [l.num, l]));
