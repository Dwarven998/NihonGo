// Hand-written questions. Every answer is taken from, or follows directly from, the lesson slides.
// Generated vocabulary / conjugation questions are added at runtime in lib/questionGen.ts.

export type QType = 'mc' | 'fill' | 'j2e' | 'e2j' | 'romaji' | 'match' | 'build' | 'grammar' | 'tf';

export interface Question {
  id: string;
  lesson: number;
  topic: string;
  type: QType;
  prompt: string;
  jp?: string; // Japanese text shown large (kana / kanji / romaji sentence)
  choices?: string[];
  answer: string; // for match: unused; for build: tokens joined by ' '
  accept?: string[]; // extra accepted typed answers
  pairs?: [string, string][];
  tokens?: string[]; // build: correct order
  extra?: string[]; // build: distractor tokens
  explanation: string;
  level: 1 | 2 | 3;
}

let n = 0;
const q = (x: Omit<Question, 'id'>): Question => ({ id: `h${++n}`, ...x });
const TF = ['True', 'False'];
const build = (lesson: number, topic: string, en: string, sentence: string, explanation: string, level: 1 | 2 | 3 = 2, extra: string[] = []): Question =>
  q({ lesson, topic, type: 'build', prompt: `Build the sentence: "${en}"`, tokens: sentence.replace(/\.$/, '').split(' '), answer: sentence.replace(/\.$/, ''), extra, explanation, level });
const e2j = (lesson: number, topic: string, en: string, ans: string, explanation: string, level: 1 | 2 | 3 = 2, accept: string[] = []): Question =>
  q({ lesson, topic, type: 'e2j', prompt: `Translate into Japanese (romaji): "${en}"`, answer: ans, accept, explanation, level });

export const HAND_QUESTIONS: Question[] = [
  /* ============ LESSON 7 ============ */
  q({ lesson: 7, topic: 'l7-concept', type: 'mc', prompt: 'Demonstratives that start with Ko~ point to things, people or places that are…', choices: ['near the speaker', 'near the listener', 'far from both speaker and listener', 'used to ask questions'], answer: 'near the speaker', explanation: 'Ko~ = near the speaker; So~ = near the listener; A~ = far from both; Do~ = questions.', level: 1 }),
  q({ lesson: 7, topic: 'l7-concept', type: 'mc', prompt: 'Which prefix is used to ask questions?', choices: ['Do~', 'Ko~', 'So~', 'A~'], answer: 'Do~', explanation: 'Do~ words (dore, dono, doko, dochira) are question words.', level: 1 }),
  q({ lesson: 7, topic: 'l7-concept', type: 'tf', prompt: 'True or false: When the speaker and the listener share the same place, So~ can refer to something just a bit distant from both of them.', choices: TF, answer: 'True', explanation: 'The slides say So~ = near the listener, OR a bit distant from both when they share the same place or territory.', level: 2 }),
  q({ lesson: 7, topic: 'l7-concept', type: 'match', prompt: 'Match each demonstrative to what it refers to.', pairs: [['kore', 'thing'], ['kono', 'specific thing / person (+ noun)'], ['koko', 'place'], ['kochira', 'direction (polite)']], answer: '', explanation: 'Things: kore/sore/are · specific things & people: kono/sono/ano + noun · places: koko/soko/asoko · directions: kochira/sochira/achira.', level: 1 }),

  q({ lesson: 7, topic: 'l7-kore', type: 'mc', prompt: 'You are holding a pencil. How do you say "This is a pencil"?', choices: ['Kore wa enpitsu desu.', 'Sore wa enpitsu desu.', 'Kono wa enpitsu desu.', 'Koko wa enpitsu desu.'], answer: 'Kore wa enpitsu desu.', explanation: 'A thing near the speaker = kore. Kono needs a noun after it; koko is for places.', level: 1 }),
  q({ lesson: 7, topic: 'l7-kore', type: 'mc', prompt: 'Your friend is holding a dictionary. You ask what it is. Which is correct?', choices: ['Sore wa nan desu ka.', 'Kore wa nan desu ka.', 'Sore wa ikura desu ka.', 'Doko wa nan desu ka.'], answer: 'Sore wa nan desu ka.', explanation: 'Near the listener = sore. Nan (what) replaces the noun to ask what something is.', level: 2 }),
  q({ lesson: 7, topic: 'l7-kore', type: 'fill', prompt: 'Complete: "How much is that over there?" — Are wa ___ desu ka.', choices: ['ikura', 'nan', 'dore', 'doko'], answer: 'ikura', explanation: 'Ikura (how much) replaces the statement when asking the price.', level: 1 }),
  q({ lesson: 7, topic: 'l7-kore', type: 'grammar', prompt: 'In "Kore wa hon desu", which part is the TOPIC?', choices: ['Kore', 'hon', 'desu', 'wa'], answer: 'Kore', explanation: 'Pattern: Topic wa statement desu. Kore is the topic (marked by wa); hon is the statement.', level: 1 }),
  q({ lesson: 7, topic: 'l7-kore', type: 'j2e', prompt: 'What does this mean?', jp: 'これ は いくら です か。', choices: ['How much is this?', 'What is this?', 'Which one is it?', 'Where is this?'], answer: 'How much is this?', explanation: 'これ (kore) = this; いくら (ikura) = how much.', level: 1 }),
  q({ lesson: 7, topic: 'l7-kore', type: 'j2e', prompt: 'What does this mean?', jp: 'あれ は なん です か。', choices: ['What is that over there?', 'What is this?', 'How much is that?', 'Which is that?'], answer: 'What is that over there?', explanation: 'あれ (are) = that over there; なん (nan) = what.', level: 1 }),
  q({ lesson: 7, topic: 'l7-kore', type: 'mc', prompt: 'Which word asks "which one?" among THREE OR MORE choices?', choices: ['dore', 'dochira', 'dono', 'doko'], answer: 'dore', explanation: 'Dore = which of three or more. Dochira = which of two.', level: 2 }),
  e2j(7, 'l7-kore', 'This is a business card.', 'Kore wa meishi desu.', 'Exercise #19 #1: これ は めいし です。'),
  e2j(7, 'l7-kore', 'Is this a pocket notebook?', 'Kore wa techou desu ka.', 'Exercise #19 #3: add ka to make a question.'),
  e2j(7, 'l7-kore', 'That is a clock over there.', 'Are wa tokei desu.', 'Exercise #19 #6: far from both = are.'),
  e2j(7, 'l7-kore', 'Is that a chair?', 'Sore wa isu desu ka.', 'Exercise #19 #5.'),
  build(7, 'l7-kore', 'Is that a computer over there?', 'Are wa konpyuutaa desu ka.', 'Exercise #19 #7: Are wa + noun + desu ka.', 2, ['kore', 'ni']),
  build(7, 'l7-kore', 'That is a newspaper.', 'Sore wa shinbun desu.', 'Exercise #19 #4.', 1, ['o']),

  q({ lesson: 7, topic: 'l7-kono', type: 'mc', prompt: 'Which sentence is grammatically correct?', choices: ['Kono sumaho wa atarashii desu.', 'Kono wa sumaho desu.', 'Kore sumaho wa atarashii desu.', 'Koko sumaho wa atarashii desu.'], answer: 'Kono sumaho wa atarashii desu.', explanation: 'Kono/sono/ano must be followed by a noun. Kore stands alone, so "Kono wa…" and "Kore sumaho…" are wrong.', level: 2 }),
  q({ lesson: 7, topic: 'l7-kono', type: 'fill', prompt: 'Complete: "Which car is expensive?" — Dono kuruma ___ takai desu ka.', choices: ['ga', 'wa', 'o', 'no'], answer: 'ga', explanation: 'Dono N is marked using the particle ga.', level: 2 }),
  q({ lesson: 7, topic: 'l7-kono', type: 'fill', prompt: 'Complete: "That car over there is mine." — Ano kuruma wa watashi ___ desu.', choices: ['no', 'ga', 'o', 'ni'], answer: 'no', explanation: 'Person + no expresses ownership: watashi no = mine.', level: 2 }),
  q({ lesson: 7, topic: 'l7-kono', type: 'j2e', prompt: 'What does this mean?', jp: 'その ラジオ は ふるい です。', choices: ['That radio is old.', 'That is an old radio over there.', 'This radio is new.', 'Which radio is old?'], answer: 'That radio is old.', explanation: 'その = that (near listener) + noun; ふるい = old.', level: 2 }),
  q({ lesson: 7, topic: 'l7-kono', type: 'j2e', prompt: 'What does this mean?', jp: 'あの テレビ は なかむら さん の です。', choices: ["That television over there is Mr. Nakamura's.", 'That is Mr. Nakamura over there.', "This television is Mr. Nakamura's.", 'Mr. Nakamura has a big television.'], answer: "That television over there is Mr. Nakamura's.", explanation: 'あの + テレビ = that TV over there; なかむらさんの = Mr. Nakamura\'s.', level: 2 }),
  q({ lesson: 7, topic: 'l7-kono', type: 'tf', prompt: 'True or false: "Kono" can be used to refer to a person.', choices: TF, answer: 'True', explanation: 'Kono, sono and ano are demonstratives for specific things as well as for people.', level: 2 }),
  q({ lesson: 7, topic: 'l7-kono', type: 'grammar', prompt: 'In "Kono kamera wa yasui desu", what is "yasui"?', choices: ['an adjective (the statement)', 'the topic', 'a demonstrative', 'a particle'], answer: 'an adjective (the statement)', explanation: 'In the kono/sono/ano pattern the statement may be an adjective describing the thing. Yasui = cheap/inexpensive.', level: 2 }),
  e2j(7, 'l7-kono', 'This smart phone is new.', 'Kono sumaho wa atarashii desu.', 'Kono + noun + wa + adjective + desu.'),
  e2j(7, 'l7-kono', 'That laptop is small.', 'Sono pasokon wa chiisai desu.', 'Sono + pasokon + wa + chiisai desu.'),
  build(7, 'l7-kono', 'Which smart phone is new?', 'Dono sumaho ga atarashii desu ka.', 'Dono N takes ga.', 3, ['wa', 'kono']),
  build(7, 'l7-kono', 'That car over there is expensive.', 'Ano kuruma wa takai desu.', 'Ano + noun for "that … over there".', 2, ['are', 'yasui']),

  q({ lesson: 7, topic: 'l7-koko', type: 'mc', prompt: 'How do you ask "Where is the elevator?"', choices: ['Erebeetaa wa doko desu ka.', 'Erebeetaa wa nan desu ka.', 'Doko wa erebeetaa desu ka.', 'Erebeetaa wa dore desu ka.'], answer: 'Erebeetaa wa doko desu ka.', explanation: 'Pattern: Noun (place) wa doko desu ka.', level: 1 }),
  q({ lesson: 7, topic: 'l7-koko', type: 'mc', prompt: '"Toire wa koko desu." What is the best translation?', choices: ['The toilet is here.', 'This is the toilet.', 'Where is the toilet?', 'That is the toilet over there.'], answer: 'The toilet is here.', explanation: 'When koko is the statement (after wa) it points out the location: "The toilet is this place (here)". "Koko wa toire desu" = "This is the toilet."', level: 3 }),
  q({ lesson: 7, topic: 'l7-koko', type: 'tf', prompt: 'True or false: Doko can also be used to ask where a thing or a person is.', choices: TF, answer: 'True', explanation: 'Shinbun wa doko desu ka (newspaper) · Otousan wa doko desu ka (father).', level: 1 }),
  q({ lesson: 7, topic: 'l7-koko', type: 'mc', prompt: 'What is the most natural way to ask where someone works?', choices: ['Kaisha wa doko desu ka.', 'Kaisha wa nan desu ka.', 'Kaisha wa dore desu ka.', 'Kaisha wa ikura desu ka.'], answer: 'Kaisha wa doko desu ka.', explanation: 'The slides note it is more common to ask "Where is your company?" than "What is the name of your company?"', level: 2 }),
  q({ lesson: 7, topic: 'l7-koko', type: 'fill', prompt: 'A library is far from both of you. "That is a library over there." — ___ wa toshokan desu.', choices: ['Asoko', 'Soko', 'Are', 'Ano'], answer: 'Asoko', explanation: 'Places far from both = asoko. Are is for things, not places.', level: 2 }),
  q({ lesson: 7, topic: 'l7-koko', type: 'j2e', prompt: 'What does this mean?', jp: 'しんぶん は どこ です か。', choices: ['Where is the newspaper?', 'What is the newspaper?', 'Is this a newspaper?', 'Which newspaper is it?'], answer: 'Where is the newspaper?', explanation: 'どこ (doko) = where.', level: 1 }),
  e2j(7, 'l7-koko', 'This is a dining hall.', 'Koko wa shokudou desu.', 'Koko wa + place + desu.'),
  e2j(7, 'l7-koko', 'Where is your school?', 'Gakkou wa doko desu ka.', 'Gakkou (school) + wa doko desu ka.'),
  build(7, 'l7-koko', 'The classroom is that place (there).', 'Kyoushitsu wa soko desu.', 'Noun (place) wa soko desu — the place word is the statement.', 2, ['koko', 'nan']),

  q({ lesson: 7, topic: 'l7-kochira', type: 'mc', prompt: 'Kochira, sochira and achira are the polite equivalents of…', choices: ['koko, soko, asoko', 'kore, sore, are', 'kono, sono, ano', 'dore, dono, doko'], answer: 'koko, soko, asoko', explanation: 'They mean this way / that way / that way over there and are the polite forms of the place words.', level: 1 }),
  q({ lesson: 7, topic: 'l7-kochira', type: 'mc', prompt: 'How do you introduce Mr. Yamada politely?', choices: ['Kochira wa Yamada san desu.', 'Kore wa Yamada san desu.', 'Koko wa Yamada san desu.', 'Kono wa Yamada san desu.'], answer: 'Kochira wa Yamada san desu.', explanation: 'Kochira is used when introducing a person because it is the politest demonstrative.', level: 2 }),
  q({ lesson: 7, topic: 'l7-kochira', type: 'mc', prompt: 'Someone says "Douzo yoroshiku onegaishimasu." Which reply means "I am pleased to meet you too"?', choices: ['Kochira koso douzo yoroshiku.', 'Hajimemashite.', 'Dochira desu ka.', 'Hai, arimasu.'], answer: 'Kochira koso douzo yoroshiku.', explanation: 'Lesson 7.4: こちら こそ どうぞ よろしく。', level: 2 }),
  q({ lesson: 7, topic: 'l7-kochira', type: 'mc', prompt: 'You show two bags and ask "Which one?" Which word fits?', choices: ['Dochira desu ka.', 'Dore desu ka.', 'Doko desu ka.', 'Dono desu ka.'], answer: 'Dochira desu ka.', explanation: 'Dochira = which of TWO things. Dore = which of three or more.', level: 3 }),
  q({ lesson: 7, topic: 'l7-kochira', type: 'tf', prompt: 'True or false: Dochira is a polite way of asking "where".', choices: TF, answer: 'True', explanation: 'Dochira, like doko, asks a question: which way — and it is also the polite way of asking where.', level: 2 }),
  e2j(7, 'l7-kochira', 'Which way is to the restaurant?', 'Resutoran wa dochira desu ka.', 'Noun (place) wa dochira desu ka.'),
  build(7, 'l7-kochira', 'The elevator is that way (over there).', 'Erebeetaa wa achira desu.', 'Achira = that way over there.', 2, ['kochira', 'ga']),

  /* ============ LESSON 8 ============ */
  q({ lesson: 8, topic: 'l8-age', type: 'mc', prompt: 'How do you say "8 years old"?', choices: ['hassai', 'hachisai', 'hachi sai', 'hassei'], answer: 'hassai', explanation: '8 is an exception: hassai.', level: 1 }),
  q({ lesson: 8, topic: 'l8-age', type: 'mc', prompt: 'How do you say "40 years old"?', choices: ['yonjussai', 'yonjuusai', 'shijussai', 'yonsai'], answer: 'yonjussai', explanation: 'Multiples of 10 are written with one u and double s: yonjussai.', level: 2 }),
  q({ lesson: 8, topic: 'l8-age', type: 'mc', prompt: 'How do you say "28 years old"?', choices: ['nijuu hassai', 'nijuu hachisai', 'nijussai hachi', 'hatachi hassai'], answer: 'nijuu hassai', explanation: 'Ages that end with 8 still use hassai.', level: 2 }),
  q({ lesson: 8, topic: 'l8-age', type: 'mc', prompt: 'Which special term means "20 years old" and needs no ~sai?', choices: ['hatachi', 'hatsuka', 'nijussai', 'futsuka'], answer: 'hatachi', explanation: 'Hatachi = twenty years old. (Hatsuka is the 20th day of the month — don\'t confuse them!)', level: 2 }),
  q({ lesson: 8, topic: 'l8-age', type: 'mc', prompt: 'Which is the POLITE way to ask "How old are you?"', choices: ['Oikutsu desu ka.', 'Nansai desu ka.', 'Ikura desu ka.', 'Itsu desu ka.'], answer: 'Oikutsu desu ka.', explanation: 'Nansai desu ka = casual; Oikutsu desu ka = polite.', level: 1 }),
  q({ lesson: 8, topic: 'l8-age', type: 'tf', prompt: 'True or false: Seijin no Hi is celebrated every second Monday of January.', choices: TF, answer: 'True', explanation: 'Seijin no Hi (Coming-of-Age Day) — every second Monday of January.', level: 1 }),
  q({ lesson: 8, topic: 'l8-age', type: 'tf', prompt: 'True or false: Ages in multiples of 10 are written with "juu", e.g. "sanjuusai".', choices: TF, answer: 'False', explanation: 'They use one u and a double s: sanjussai.', level: 2 }),
  e2j(8, 'l8-age', '31 years old', 'sanjuu issai', 'Ages ending in 1 use issai.', 2),
  e2j(8, 'l8-age', '10 years old', 'jussai', '10 is an exception: jussai.', 1),
  q({ lesson: 8, topic: 'l8-age', type: 'match', prompt: 'Match each age.', pairs: [['issai', '1 year old'], ['hassai', '8 years old'], ['jussai', '10 years old'], ['hatachi', '20 years old']], answer: '', explanation: 'The exceptions are 1, 8, 10 (and multiples of 10), and 20 (hatachi).', level: 1 }),

  q({ lesson: 8, topic: 'l8-hours', type: 'mc', prompt: "How do you say \"4 o'clock\"?", choices: ['yoji', 'yonji', 'shiji', 'yojikan'], answer: 'yoji', explanation: '4 o\'clock is an exception: yoji. Yojikan = 4 hours (duration).', level: 1 }),
  q({ lesson: 8, topic: 'l8-hours', type: 'mc', prompt: "How do you say \"9 o'clock\"?", choices: ['kuji', 'kyuuji', 'kyuji', 'kujikan'], answer: 'kuji', explanation: '9 o\'clock is an exception: kuji.', level: 1 }),
  q({ lesson: 8, topic: 'l8-hours', type: 'mc', prompt: "How do you say \"7 o'clock\"?", choices: ['shichiji', 'nanaji', 'shichijikan', 'nanajikan'], answer: 'shichiji', explanation: '7 o\'clock is an exception: shichiji.', level: 1 }),
  q({ lesson: 8, topic: 'l8-hours', type: 'mc', prompt: 'What does "rokujikan" mean?', choices: ['6 hours', "6 o'clock", '6 minutes', '6 months'], answer: '6 hours', explanation: '~ji = o\'clock; ~jikan = hours (duration).', level: 2 }),
  q({ lesson: 8, topic: 'l8-hours', type: 'tf', prompt: "True or false: The o'clock times that do not follow plain counting are 4, 7 and 9.", choices: TF, answer: 'True', explanation: 'yoji, shichiji, kuji.', level: 1 }),

  q({ lesson: 8, topic: 'l8-minutes', type: 'mc', prompt: 'How do you say "6 minutes"?', choices: ['roppun', 'rokufun', 'rokupun', 'roppfun'], answer: 'roppun', explanation: '1, 6, 8, 10 minutes are ippun, roppun, happun, juppun.', level: 1 }),
  q({ lesson: 8, topic: 'l8-minutes', type: 'mc', prompt: 'Which minute counts use ~fun?', choices: ['those ending in 2, 5, 7, 9', 'those ending in 1, 6, 8, 0', 'only odd numbers', 'those ending in 3 and 4'], answer: 'those ending in 2, 5, 7, 9', explanation: 'Last digit 2, 5, 7, 9 → ~fun; the rest → ~pun.', level: 2 }),
  q({ lesson: 8, topic: 'l8-minutes', type: 'mc', prompt: 'How do you say "45 minutes"?', choices: ['yonjuugo fun', 'yonjuugo pun', 'yonjuu gopun', 'shijuugo fun'], answer: 'yonjuugo fun', explanation: 'Last digit 5 → ~fun. Lesson 12 example: hachiji yonjuugo fun (8:45).', level: 2 }),
  q({ lesson: 8, topic: 'l8-minutes', type: 'mc', prompt: 'How do you say "30 minutes"?', choices: ['sanjuppun', 'sanjuufun', 'sanjupun', 'sanjuu pun'], answer: 'sanjuppun', explanation: '10 and its multiples follow juppun: nijuppun, sanjuppun…', level: 2 }),
  q({ lesson: 8, topic: 'l8-minutes', type: 'mc', prompt: 'How do you say 2:30?', choices: ['niji han', 'han niji', 'nijikan han', 'niji sanjuu'], answer: 'niji han', explanation: 'Han is added AFTER ~ji: niji han.', level: 1 }),
  q({ lesson: 8, topic: 'l8-minutes', type: 'match', prompt: 'Match the minutes.', pairs: [['ippun', '1 minute'], ['nifun', '2 minutes'], ['happun', '8 minutes'], ['kyuufun', '9 minutes']], answer: '', explanation: '2 and 9 end in fun; 1 and 8 are the special ~ppun forms.', level: 2 }),
  e2j(8, 'l8-minutes', '16 minutes', 'juuroppun', 'Continuing past 11, 6 still uses roppun.', 2),

  q({ lesson: 8, topic: 'l8-ampm', type: 'mc', prompt: 'How do you say "8:00 A.M."?', choices: ['gozen hachiji', 'hachiji gozen', 'gogo hachiji', 'hachiji gogo'], answer: 'gozen hachiji', explanation: 'A.M. = gozen, placed BEFORE the time.', level: 1 }),
  q({ lesson: 8, topic: 'l8-ampm', type: 'mc', prompt: 'How do you say "3:30 P.M."?', choices: ['gogo sanji han', 'gozen sanji han', 'sanji han gogo', 'gogo sanjikan han'], answer: 'gogo sanji han', explanation: '(Ima wa) gogo sanji han desu = It is 3:30 P.M.', level: 2 }),
  q({ lesson: 8, topic: 'l8-ampm', type: 'j2e', prompt: 'What does this mean?', jp: 'じかんがありますか。', choices: ['Do you have time?', 'What time is it?', 'Is it time?', 'How many hours?'], answer: 'Do you have time?', explanation: 'Jikan ga arimasu ka = Do you have time?', level: 1 }),
  q({ lesson: 8, topic: 'l8-ampm', type: 'mc', prompt: '"Jikan ga arimasu ka." You do NOT have time. Reply:', choices: ['Iie, arimasen.', 'Hai, arimasu.', 'Iie, arimasu.', 'Hai, arimasen deshita.'], answer: 'Iie, arimasen.', explanation: 'いいえ、ありません。 = No, I don\'t have.', level: 1 }),
  e2j(8, 'l8-ampm', 'What time is it (now)?', 'Ima nanji desu ka.', '(Ima) nanji desu ka — ima is optional.', 1, ['Nanji desu ka.']),

  q({ lesson: 8, topic: 'l8-months', type: 'mc', prompt: 'April in Japanese is…', choices: ['shigatsu', 'yongatsu', 'yogatsu', 'shingatsu'], answer: 'shigatsu', explanation: 'April = shigatsu 四月.', level: 1 }),
  q({ lesson: 8, topic: 'l8-months', type: 'mc', prompt: 'September in Japanese is…', choices: ['kugatsu', 'kyuugatsu', 'kyugatsu', 'kunigatsu'], answer: 'kugatsu', explanation: 'September = kugatsu 九月.', level: 1 }),
  q({ lesson: 8, topic: 'l8-months', type: 'mc', prompt: 'July in Japanese is…', choices: ['shichigatsu', 'nanagatsu', 'shichikagetsu', 'nanakagetsu'], answer: 'shichigatsu', explanation: 'July = shichigatsu 七月. Nanakagetsu = 7 months (duration).', level: 1 }),
  q({ lesson: 8, topic: 'l8-months', type: 'tf', prompt: 'True or false: Japanese months have special names like English (January, February…).', choices: TF, answer: 'False', explanation: 'Japanese months just use regular counting + ~gatsu.', level: 1 }),
  q({ lesson: 8, topic: 'l8-days', type: 'mc', prompt: 'Which day is 金曜日 (kinyoubi)?', choices: ['Friday', 'Thursday', 'Tuesday', 'Saturday'], answer: 'Friday', explanation: 'kinyoubi 金曜日 = Friday.', level: 1 }),
  q({ lesson: 8, topic: 'l8-days', type: 'mc', prompt: 'How do you say "Tuesday"?', choices: ['kayoubi', 'kinyoubi', 'suiyoubi', 'getsuyoubi'], answer: 'kayoubi', explanation: 'Tuesday = kayoubi 火曜日.', level: 1 }),
  q({ lesson: 8, topic: 'l8-days', type: 'match', prompt: 'Match the days.', pairs: [['nichiyoubi', 'Sunday'], ['getsuyoubi', 'Monday'], ['mokuyoubi', 'Thursday'], ['doyoubi', 'Saturday']], answer: '', explanation: '日 Sun · 月 Mon · 火 Tue · 水 Wed · 木 Thu · 金 Fri · 土 Sat.', level: 1 }),
  q({ lesson: 8, topic: 'l8-days', type: 'j2e', prompt: 'What does this mean?', jp: 'なんようびですか。', choices: ['What day is it?', 'What month is it?', 'When is it?', 'What time is it?'], answer: 'What day is it?', explanation: 'Nanyoubi = what day (of the week).', level: 1 }),

  q({ lesson: 8, topic: 'l8-dates', type: 'mc', prompt: 'The 8th day of the month is…', choices: ['youka', 'yokka', 'hachinichi', 'yooka'], answer: 'youka', explanation: '8th = youka; 4th = yokka. A classic mix-up!', level: 2 }),
  q({ lesson: 8, topic: 'l8-dates', type: 'mc', prompt: 'The 4th day of the month is…', choices: ['yokka', 'youka', 'yonnichi', 'shinichi'], answer: 'yokka', explanation: '4th = yokka.', level: 2 }),
  q({ lesson: 8, topic: 'l8-dates', type: 'mc', prompt: 'The 20th day of the month is…', choices: ['hatsuka', 'hatachi', 'nijuu nichi', 'futsuka'], answer: 'hatsuka', explanation: '20th = hatsuka (special term). Hatachi = 20 years old.', level: 2 }),
  q({ lesson: 8, topic: 'l8-dates', type: 'mc', prompt: 'The 14th day of the month is…', choices: ['juuyokka', 'juuyon nichi', 'juuyouka', 'juushi nichi'], answer: 'juuyokka', explanation: '14, 20 and 24 have special terms: juuyokka, hatsuka, nijuuyokka.', level: 2 }),
  q({ lesson: 8, topic: 'l8-dates', type: 'mc', prompt: 'How do you say "one day" as a DURATION?', choices: ['ichinichi', 'tsuitachi', 'ichigatsu', 'ikkagetsu'], answer: 'ichinichi', explanation: 'Tsuitachi is used as a date only (the 1st). For "1 day" as a duration, use ichinichi.', level: 3 }),
  q({ lesson: 8, topic: 'l8-dates', type: 'tf', prompt: 'True or false: Dates can also be used to mean a number of days, except tsuitachi.', choices: TF, answer: 'True', explanation: 'e.g. nanoka / nanoka kan = seven days; but 1 day = ichinichi.', level: 2 }),
  q({ lesson: 8, topic: 'l8-dates', type: 'mc', prompt: 'The 17th day of the month is…', choices: ['juushichi nichi', 'juunana nichi', 'juunanoka', 'juushichi ka'], answer: 'juushichi nichi', explanation: 'The slides use shichi for 17 and 27: juushichi nichi, nijuushichi nichi.', level: 2 }),
  q({ lesson: 8, topic: 'l8-dates', type: 'match', prompt: 'Match the dates.', pairs: [['tsuitachi', '1st'], ['futsuka', '2nd'], ['mikka', '3rd'], ['tooka', '10th']], answer: '', explanation: 'Dates 1–10 have special terms.', level: 1 }),
  e2j(8, 'l8-dates', 'seven days', 'nanoka', 'Exercise #22 #13: nanoka / nanoka kan.', 2, ['nanoka kan', 'nanokakan']),

  q({ lesson: 8, topic: 'l8-kagetsu', type: 'mc', prompt: 'How do you say "6 months" (duration)?', choices: ['rokkagetsu', 'rokugatsu', 'rokukagetsu', 'rokujikan'], answer: 'rokkagetsu', explanation: 'Counting months uses ~kagetsu; 6 deviates → rokkagetsu. Rokugatsu = June.', level: 2 }),
  q({ lesson: 8, topic: 'l8-kagetsu', type: 'mc', prompt: 'What is the difference between ~gatsu and ~kagetsu?', choices: ['~gatsu names a month; ~kagetsu counts months', '~gatsu counts months; ~kagetsu names a month', 'They mean the same thing', '~kagetsu is for years'], answer: '~gatsu names a month; ~kagetsu counts months', explanation: 'Months in the calendar use ~gatsu; counting months as a duration uses ~kagetsu.', level: 2 }),
  q({ lesson: 8, topic: 'l8-kagetsu', type: 'mc', prompt: 'How do you say "10 months"?', choices: ['jukkagetsu', 'juukagetsu', 'juugatsu', 'jukkagatsu'], answer: 'jukkagetsu', explanation: '10 months = jukkagetsu (十か月). Juugatsu = October.', level: 2 }),
  e2j(8, 'l8-kagetsu', '8 months', 'hakkagetsu', 'Exercise #22 #17.', 2),
  e2j(8, 'l8-kagetsu', '16 months', 'juurokkagetsu', 'Exercise #22 #18.', 3),

  q({ lesson: 8, topic: 'l8-year', type: 'mc', prompt: 'In what order are complete Japanese dates arranged (according to the slide)?', choices: ['Year → Month → Date', 'Month → Date → Year', 'Date → Month → Year', 'Month → Year → Date'], answer: 'Year → Month → Date', explanation: 'Year (年) Month (月) Date (日): 2014年10月12日.', level: 1 }),
  q({ lesson: 8, topic: 'l8-year', type: 'mc', prompt: 'How do you say the year 1995?', choices: ['sen kyuuhyaku kyuujuu go nen', 'sen kyuuhyaku kyuujuu go gatsu', 'issen kyuuhyaku go nen', 'sen kyuujuu go nen'], answer: 'sen kyuuhyaku kyuujuu go nen', explanation: 'Exercise #22 #15. Years take ~nen.', level: 2 }),
  q({ lesson: 8, topic: 'l8-year', type: 'j2e', prompt: 'What does this mean?', jp: 'おたんじょうびはいつですか。', choices: ['When is your birthday?', 'How old are you?', 'What day is it today?', 'What month is your birthday?'], answer: 'When is your birthday?', explanation: 'Otanjoubi = birthday; itsu = when.', level: 1 }),
  e2j(8, 'l8-year', 'January 5', 'Ichigatsu itsuka', 'Exercise #22 #9.', 2),
  e2j(8, 'l8-year', 'February 14', 'Nigatsu juuyokka', 'Exercise #22 #10: 14th = juuyokka.', 2),
  e2j(8, 'l8-year', 'June 12', 'Rokugatsu juuni nichi', 'Exercise #22 #11.', 2),
  e2j(8, 'l8-year', 'September 20, 1996', 'Kugatsu hatsuka sen kyuuhyaku kyuujuu roku nen', 'Exercise #22 #19. The year-first order (sen kyuuhyaku kyuujuu roku nen kugatsu hatsuka) is also accepted.', 3, ['sen kyuuhyaku kyuujuu roku nen kugatsu hatsuka']),
  e2j(8, 'l8-year', 'November 24, 2018', 'Juuichigatsu nijuuyokka nisen juuhachi nen', 'Exercise #22 #20. Year-first order is also accepted.', 3, ['nisen juuhachi nen juuichigatsu nijuuyokka']),
  e2j(8, 'l8-year', 'year 2010', 'nisen juu nen', 'Exercise #22 #16.', 2),

  /* ============ LESSON 9 ============ */
  q({ lesson: 9, topic: 'l9-intro', type: 'mc', prompt: 'Which phrase OPENS a self-introduction?', choices: ['Hajimemashite.', 'Yoroshiku onegaishimasu.', 'Kochira koso.', 'Eri to yonde kudasai.'], answer: 'Hajimemashite.', explanation: 'Opening greeting: Hajimemashite = How do you do? / Hello.', level: 1 }),
  q({ lesson: 9, topic: 'l9-intro', type: 'mc', prompt: 'Which phrase CLOSES a self-introduction?', choices: ['(Douzo) yoroshiku onegaishimasu.', 'Hajimemashite.', 'Firipin kara kimashita.', 'Senmon wa banking desu.'], answer: '(Douzo) yoroshiku onegaishimasu.', explanation: 'Closing: Nice to meet you / Please take care of me.', level: 1 }),
  q({ lesson: 9, topic: 'l9-intro', type: 'j2e', prompt: 'What does this mean?', jp: 'Eri to yonde kudasai.', choices: ['Please call me Eri.', 'My name is Eri.', 'I came from Eri.', 'This is Eri.'], answer: 'Please call me Eri.', explanation: 'Nickname: ___ to yonde kudasai.', level: 1 }),
  q({ lesson: 9, topic: 'l9-intro', type: 'j2e', prompt: 'What does this mean?', jp: 'Cebu ni sunde imasu.', choices: ['I live in Cebu.', 'I came from Cebu.', 'I study in Cebu.', 'I work in Cebu.'], answer: 'I live in Cebu.', explanation: '___ ni sunde imasu = I live in ___.', level: 1 }),
  q({ lesson: 9, topic: 'l9-intro', type: 'fill', prompt: '"I came from the Philippines." — Firipin ___ kimashita.', choices: ['kara', 'ni', 'no', 'wa'], answer: 'kara', explanation: 'kara = from: Firipin kara kimashita.', level: 1 }),
  q({ lesson: 9, topic: 'l9-intro', type: 'fill', prompt: '"I am a student of CIT University." — CIT daigaku no ___ desu.', choices: ['gakusei', 'kyoushi', 'shain', 'senmon'], answer: 'gakusei', explanation: 'gakusei = student; kyoushi = teacher; shain = employee.', level: 1 }),
  q({ lesson: 9, topic: 'l9-intro', type: 'mc', prompt: '"Senmon wa banking desu" means…', choices: ['My major is banking.', 'I work in banking.', 'I am a banking student in first year.', 'My company is a bank.'], answer: 'My major is banking.', explanation: 'Senmon = major (field of study).', level: 1 }),
  q({ lesson: 9, topic: 'l9-intro', type: 'mc', prompt: 'How do you say "I am a first-year student"?', choices: ['Watashi wa ichi nensei desu.', 'Watashi wa ichi nen desu.', 'Watashi wa issai desu.', 'Watashi wa ichigatsu desu.'], answer: 'Watashi wa ichi nensei desu.', explanation: 'ichi nensei = first-year student.', level: 2 }),
  q({ lesson: 9, topic: 'l9-intro', type: 'mc', prompt: 'Which is NOT a way to state your name from the slides?', choices: ['Erika to yonde kudasai.', 'Erika to moushimasu.', 'Watashi wa Erika desu.', 'Watashi no namae wa Erika desu.'], answer: 'Erika to yonde kudasai.', explanation: '"___ to yonde kudasai" asks people to call you by a nickname; the other three state your name.', level: 2 }),
  q({ lesson: 9, topic: 'l9-intro', type: 'tf', prompt: 'True or false: "Hatachi desu" in a self-introduction means "I am twenty years old."', choices: TF, answer: 'True', explanation: 'Age line from Lesson 9 (uses Lesson 8 hatachi).', level: 1 }),
  e2j(9, 'l9-intro', 'My name is Erika.', 'Watashi no namae wa Erika desu.', 'Watashi no namae wa ___ desu.', 1),
  e2j(9, 'l9-intro', 'I am twenty-one years old.', 'Nijuuissai desu.', 'Age line: nijuu issai.', 2, ['nijuu issai desu']),
  build(9, 'l9-intro', 'I am a teacher of CIT University.', 'CIT daigaku no kyoushi desu.', 'school + no + occupation + desu.', 2, ['wa', 'gakusei']),
  build(9, 'l9-intro', 'I live in Cebu.', 'Cebu ni sunde imasu.', '___ ni sunde imasu.', 1, ['kara']),
  q({ lesson: 9, topic: 'l9-intro', type: 'grammar', prompt: 'Put the self-introduction parts in the slide\'s order. Which comes right AFTER the name?', choices: ['Nickname', 'Closing statement', 'Year and major', 'Occupation'], answer: 'Nickname', explanation: 'Order in the slides: opening → name → nickname → place → age → occupation → year & major → closing.', level: 2 }),

  /* ============ LESSON 10 ============ */
  q({ lesson: 10, topic: 'l10-tense', type: 'mc', prompt: 'How many verb tenses does Japanese have?', choices: ['Two: past and non-past', 'Three: past, present, future', 'One', 'Four'], answer: 'Two: past and non-past', explanation: 'Present and future are both non-past because Japanese has no equivalent of "will/shall".', level: 1 }),
  q({ lesson: 10, topic: 'l10-tense', type: 'tf', prompt: 'True or false: The dictionary form of a verb is formal and polite.', choices: TF, answer: 'False', explanation: 'The ~masu form is formal and polite; the dictionary form is casual in tone.', level: 1 }),
  q({ lesson: 10, topic: 'l10-tense', type: 'mc', prompt: 'Which suffix is PAST NEGATIVE?', choices: ['~masen deshita', '~mashita', '~masen', '~masu'], answer: '~masen deshita', explanation: 'non-past aff. ~masu · non-past neg. ~masen · past aff. ~mashita · past neg. ~masen deshita.', level: 1 }),
  q({ lesson: 10, topic: 'l10-tense', type: 'match', prompt: 'Match each suffix with its tense and polarity.', pairs: [['~masu', 'non-past affirmative'], ['~masen', 'non-past negative'], ['~mashita', 'past affirmative'], ['~masen deshita', 'past negative']], answer: '', explanation: 'Tense × polarity table, Lesson 10.2.', level: 1 }),
  q({ lesson: 10, topic: 'l10-tense', type: 'mc', prompt: 'What does "polarity" refer to?', choices: ['affirmative or negative', 'past or non-past', 'polite or casual', 'transitive or intransitive'], answer: 'affirmative or negative', explanation: 'Tense = past/present/future; polarity = affirmative/negative.', level: 2 }),
  q({ lesson: 10, topic: 'l10-tense', type: 'mc', prompt: '"Tabemasen deshita" means…', choices: ['did not eat', 'does not eat', 'ate', 'will eat'], answer: 'did not eat', explanation: '~masen deshita = past negative.', level: 2 }),

  q({ lesson: 10, topic: 'l10-groups', type: 'mc', prompt: 'Why are kaeru, shaberu, hairu and kiru (to cut) special?', choices: ['They look like -ru verbs but are -u verbs', 'They are irregular verbs', 'They are -ru verbs ending in -u', 'They have no ~masu form'], answer: 'They look like -ru verbs but are -u verbs', explanation: 'They are listed as -u verbs that are exceptions from -ru verbs.', level: 2 }),
  q({ lesson: 10, topic: 'l10-groups', type: 'mc', prompt: 'A verb ends in -ru and the letter before -ru is "a" (e.g. wakaru). Which group?', choices: ['Group 1 (-u verb)', 'Group 2 (-ru verb)', 'Group 3 (irregular)', 'It depends on the meaning'], answer: 'Group 1 (-u verb)', explanation: '-u verbs ending in -ru: the letter before -ru is a, u, or o.', level: 2 }),
  q({ lesson: 10, topic: 'l10-groups', type: 'mc', prompt: 'For a Group 2 (-ru) verb, the letter before -ru is…', choices: ['e or i', 'a, u or o', 'any vowel', 's or k'], answer: 'e or i', explanation: 'RU verbs end with -ru and the letter preceding -ru is e or i.', level: 1 }),
  q({ lesson: 10, topic: 'l10-groups', type: 'tf', prompt: 'True or false: Irregular verbs usually end with suru, and a few end with kuru.', choices: TF, answer: 'True', explanation: 'Group 3: suru ("to do") and kuru ("to come") and their compounds.', level: 1 }),

  q({ lesson: 10, topic: 'l10-masu', type: 'mc', prompt: 'What is the ~masu form of hanasu?', choices: ['hanashimasu', 'hanasimasu', 'hanasemasu', 'hanamasu'], answer: 'hanashimasu', explanation: '-u verb: drop -u, change to -i. In romaji "si" is written shi → hanashimasu.', level: 2 }),
  q({ lesson: 10, topic: 'l10-masu', type: 'mc', prompt: 'What is the ~masu form of matsu?', choices: ['machimasu', 'matsimasu', 'matimasu', 'matemasu'], answer: 'machimasu', explanation: 'tsu → chi: machimasu.', level: 2 }),
  q({ lesson: 10, topic: 'l10-masu', type: 'mc', prompt: 'What is the ~masu form of kaeru (to return)?', choices: ['kaerimasu', 'kaemasu', 'kaeremasu', 'kaimasu'], answer: 'kaerimasu', explanation: 'kaeru is an exception — a -u verb — so -u → -i: kaerimasu.', level: 3 }),
  q({ lesson: 10, topic: 'l10-masu', type: 'mc', prompt: 'What is the ~masu form of okiru?', choices: ['okimasu', 'okirimasu', 'okemasu', 'okumasu'], answer: 'okimasu', explanation: 'okiru is a -ru verb (i before ru): drop -ru → okimasu.', level: 2 }),
  q({ lesson: 10, topic: 'l10-masu', type: 'mc', prompt: 'What is the ~masu form of kuru?', choices: ['kimasu', 'kurimasu', 'kumasu', 'koimasu'], answer: 'kimasu', explanation: 'Irregular: kuru → kimasu.', level: 1 }),
  q({ lesson: 10, topic: 'l10-masu', type: 'mc', prompt: 'What is the ~masen form of wakaru?', choices: ['wakarimasen', 'wakamasen', 'wakaremasen', 'wakarimasu'], answer: 'wakarimasen', explanation: 'wakaru is a -u verb (a before ru): wakari + masen.', level: 2 }),
  q({ lesson: 10, topic: 'l10-masu', type: 'mc', prompt: 'What is the STEM form of yobu?', choices: ['yobi', 'yobu', 'yo', 'yobe'], answer: 'yobi', explanation: '-u → -i: yobi (yobimasu, yobimasen).', level: 2 }),
  q({ lesson: 10, topic: 'l10-masu', type: 'mc', prompt: 'What is the STEM form of dekiru?', choices: ['deki', 'dekiri', 'dekir', 'deku'], answer: 'deki', explanation: '-ru verb: drop -ru → deki.', level: 2 }),
  e2j(10, 'l10-masu', '~masu form of "benkyou suru"', 'benkyou shimasu', 'suru → shimasu.', 1),
  e2j(10, 'l10-masu', 'past affirmative (~mashita) of "nomu"', 'nomimashita', 'nomu → nomi + mashita.', 2),
  e2j(10, 'l10-masu', 'past negative of "taberu"', 'tabemasen deshita', 'tabe + masen deshita.', 3),
  e2j(10, 'l10-masu', '~masen form of "hairu"', 'hairimasen', 'hairu is a -u verb exception → hairi + masen.', 3),
  e2j(10, 'l10-masu', '~masu form of "motte kuru"', 'motte kimasu', 'kuru → kimasu.', 2),

  /* ============ LESSON 11 ============ */
  q({ lesson: 11, topic: 'l11-o', type: 'mc', prompt: 'A transitive verb is a verb that…', choices: ['requires an object to receive the action', 'never takes an object', 'only describes the past', 'is always irregular'], answer: 'requires an object to receive the action', explanation: 'Without an object the idea is not complete ("She eats … what?").', level: 1 }),
  q({ lesson: 11, topic: 'l11-o', type: 'mc', prompt: 'Particle o is written with which hiragana?', choices: ['を', 'お', 'の', 'に'], answer: 'を', explanation: 'Particle o uses を but is read "o".', level: 1 }),
  q({ lesson: 11, topic: 'l11-o', type: 'grammar', prompt: 'In "Aiko chan wa sushi o tabemasu", what is the direct object?', choices: ['sushi', 'Aiko chan', 'tabemasu', 'wa'], answer: 'sushi', explanation: 'The direct object (receiver of the action) is marked by o.', level: 1 }),
  q({ lesson: 11, topic: 'l11-o', type: 'fill', prompt: '"I drink milk." — Watashi wa miruku ___ nomimasu.', choices: ['o', 'wa', 'ni', 'ga'], answer: 'o', explanation: 'Direct object + o + transitive verb.', level: 1 }),
  q({ lesson: 11, topic: 'l11-o', type: 'mc', prompt: 'Which phrase means "take a shower"?', choices: ['shawā o abimasu', 'shawā o kimasu', 'shawā o hakimasu', 'shawā o shimasu'], answer: 'shawā o abimasu', explanation: 'abiru → abimasu = to take [a shower].', level: 2 }),
  q({ lesson: 11, topic: 'l11-o', type: 'mc', prompt: 'Which phrase means "call a telephone"?', choices: ['denwa o kakemasu', 'denwa o kakimasu', 'denwa o kikimasu', 'denwa o kaimasu'], answer: 'denwa o kakemasu', explanation: 'kakeru (to make a call) → kakemasu. Kakimasu = write.', level: 3 }),
  q({ lesson: 11, topic: 'l11-o', type: 'mc', prompt: 'Which phrase means "wear slippers"?', choices: ['surippa o hakimasu', 'surippa o kimasu', 'surippa o abimasu', 'surippa o motte kimasu'], answer: 'surippa o hakimasu', explanation: 'From the sample phrases: surippa o hakimasu.', level: 2 }),
  q({ lesson: 11, topic: 'l11-o', type: 'j2e', prompt: 'What does this mean?', jp: 'omiyage o motte kimasu', choices: ['bring a souvenir', 'buy a souvenir', 'give chocolates', 'borrow a pen'], answer: 'bring a souvenir', explanation: 'motte kuru → motte kimasu = to bring (something).', level: 2 }),
  q({ lesson: 11, topic: 'l11-o', type: 'match', prompt: 'Match the phrases.', pairs: [['hon o yomimasu', 'read a book'], ['repōto o kakimasu', 'write a report'], ['ongaku o kikimasu', 'listen to music'], ['pen o karimasu', 'borrow a pen']], answer: '', explanation: 'Sample phrases, Lesson 11.1.', level: 1 }),
  e2j(11, 'l11-o', 'I ate bread.', 'Watashi wa pan o tabemashita.', 'Exercise #25 #2: past → ~mashita.', 2),
  e2j(11, 'l11-o', 'He writes a letter.', 'Kare wa tegami o kakimasu.', 'Exercise #25 #3.', 2),
  e2j(11, 'l11-o', 'She reads a magazine.', 'Kanojo wa zasshi o yomimasu.', 'Exercise #25 #4.', 2),
  e2j(11, 'l11-o', 'Mr. Nakamura drank wine.', 'Nakamura san wa wain o nomimashita.', 'Exercise #25 #7.', 2),
  e2j(11, 'l11-o', 'Kenji drives a car.', 'Kenji kun wa kuruma o unten shimasu.', 'Exercise #25 #6.', 2),
  build(11, 'l11-o', 'I studied Japanese language.', 'Watashi wa Nihongo o benkyou shimashita.', 'Exercise #25 #5.', 2, ['ni', 'shimasu']),
  build(11, 'l11-o', 'Mr. Akira drinks wine.', 'Akira san wa wain o nomimasu.', 'Topic wa object o verb.', 1, ['ga']),

  q({ lesson: 11, topic: 'l11-nani', type: 'mc', prompt: 'Turn "Akira san wa wain o nomimasu" into "What will Mr. Akira drink?"', choices: ['Akira san wa nani o nomimasu ka.', 'Akira san wa nan o nomimasu.', 'Nani wa Akira san o nomimasu ka.', 'Akira san wa wain o nani ka.'], answer: 'Akira san wa nani o nomimasu ka.', explanation: 'Nani replaces the direct object; add ka.', level: 2 }),
  q({ lesson: 11, topic: 'l11-nani', type: 'j2e', prompt: 'What does this mean?', jp: 'なにをしましたか。', choices: ['What did you do?', 'What will you do?', 'What did you buy?', 'What do you eat?'], answer: 'What did you do?', explanation: 'shimashita = past of shimasu.', level: 1 }),
  e2j(11, 'l11-nani', 'What did you buy, Ms. Erika?', 'Erika san wa nani o kaimashita ka.', 'Exercise #25 #8.', 2),
  e2j(11, 'l11-nani', 'Aiko, what will you eat?', 'Aiko chan wa nani o tabemasu ka.', 'nani o + verb + ka.', 2),
  build(11, 'l11-nani', 'Kenzou, what did you buy?', 'Kenzou kun wa nani o kaimashita ka.', 'Past question with nani o.', 2, ['nan', 'kaimasu']),

  q({ lesson: 11, topic: 'l11-shimasu', type: 'mc', prompt: 'What does "o shimasu" do when added to a noun like kaigi?', choices: ['turns the noun into an action word', 'makes the noun plural', 'makes the noun the topic', 'makes it a question'], answer: 'turns the noun into an action word', explanation: 'kaigi (meeting) → kaigi o shimasu (conduct a meeting).', level: 1 }),
  q({ lesson: 11, topic: 'l11-shimasu', type: 'mc', prompt: '"Shukudai o shimasu" means…', choices: ['do homework', "do one's job", 'make a trip', 'conduct a meeting'], answer: 'do homework', explanation: 'shukudai = homework.', level: 1 }),
  q({ lesson: 11, topic: 'l11-shimasu', type: 'match', prompt: 'Match noun + o shimasu.', pairs: [['ryokou o shimasu', 'make a trip'], ['sakkā o shimasu', 'play soccer'], ['pātī o shimasu', 'throw a party'], ['[o]inori o shimasu', 'pray']], answer: '', explanation: 'Noun → verb table, Lesson 11.', level: 1 }),
  e2j(11, 'l11-shimasu', 'Maria is on a diet.', 'Maria chan wa daietto o shimasu.', 'Exercise #25 #9.', 2),
  e2j(11, 'l11-shimasu', 'Teacher Watanabe conducted a meeting.', 'Watanabe sensei wa kaigi o shimashita.', 'Exercise #25 #10.', 2),

  /* ============ LESSON 12 ============ */
  q({ lesson: 12, topic: 'l12-tense', type: 'mc', prompt: '"Kanojo wa ashita yasumimasu." What tense is this in English?', choices: ['Future: She will take a rest tomorrow.', 'Present: She takes a rest.', 'Past: She took a rest.', 'Past negative'], answer: 'Future: She will take a rest tomorrow.', explanation: 'Non-past ~masu + ashita (tomorrow) = future.', level: 1 }),
  q({ lesson: 12, topic: 'l12-tense', type: 'mc', prompt: 'Which time word fits a sentence ending in ~mashita?', choices: ['senshuu', 'raishuu', 'ashita', 'asatte'], answer: 'senshuu', explanation: 'senshuu = last week (past). The others are future.', level: 2 }),
  q({ lesson: 12, topic: 'l12-tense', type: 'fill', prompt: '"Nica bought newspaper last week." — Nika san wa senshuu shinbun o ___.', choices: ['kaimashita', 'kaimasu', 'kaimasen', 'kakimashita'], answer: 'kaimashita', explanation: 'Past → ~mashita. kakimashita = wrote.', level: 2 }),
  q({ lesson: 12, topic: 'l12-tense', type: 'tf', prompt: 'True or false: Present and future sentences use the same ~masu / ~masen verb form.', choices: TF, answer: 'True', explanation: 'Non-past covers present and future; the time expression shows which.', level: 1 }),
  q({ lesson: 12, topic: 'l12-tense', type: 'grammar', prompt: 'Which sentence pattern does Lesson 12 give?', choices: ['Topic は + Time expression + Object を + Verb', 'Time expression は + Topic を + Verb', 'Verb + Topic は + Time expression', 'Object を + Topic は + Verb + Time expression'], answer: 'Topic は + Time expression + Object を + Verb', explanation: 'Topic は + Time Expressions + (Object を) + Verb.', level: 2 }),
  build(12, 'l12-tense', 'Nica will buy newspaper next week.', 'Nika san wa raishuu shinbun o kaimasu.', 'Topic wa + time + object o + verb.', 2, ['senshuu', 'kaimashita']),

  q({ lesson: 12, topic: 'l12-ni', type: 'mc', prompt: 'Which time expressions are marked with particle ni?', choices: ['numeral ones: hours, minutes, months, dates, years', 'every time word including kinou and ashita', 'only days of the week', 'none'], answer: 'numeral ones: hours, minutes, months, dates, years', explanation: 'Numeral time expressions take ni (= in, at, on).', level: 2 }),
  q({ lesson: 12, topic: 'l12-ni', type: 'mc', prompt: 'Which sentence uses ni correctly?', choices: ['Watashi wa shichiji han ni asagohan o tabemasu.', 'Watashi wa ashita ni asagohan o tabemasu.', 'Watashi wa mainichi ni asagohan o tabemasu.', 'Watashi wa kesa ni asagohan o tabemashita.'], answer: 'Watashi wa shichiji han ni asagohan o tabemasu.', explanation: 'shichiji han (7:30) is numeric → ni. Ashita, mainichi, kesa are not numeral times, so the slides use them without ni.', level: 3 }),
  q({ lesson: 12, topic: 'l12-ni', type: 'fill', prompt: '"I wake up at 5:00 A.M." — Gozen goji ___ okimasu.', choices: ['ni', 'o', 'wa', 'no'], answer: 'ni', explanation: 'ごぜんごじにおきます。', level: 1 }),
  q({ lesson: 12, topic: 'l12-ni', type: 'mc', prompt: 'Particle ni corresponds to which English prepositions of time?', choices: ['in, at, on', 'from, to', 'of, for', 'by, with'], answer: 'in, at, on', explanation: 'Slide 12.2.', level: 1 }),
  e2j(12, 'l12-ni', 'I eat lunch at 1:00 P.M.', 'Watashi wa gogo ichiji ni hirugohan o tabemasu.', 'Exercise #26 #1.', 2),
  e2j(12, 'l12-ni', 'He will write a report tomorrow at 9:30 A.M.', 'Kare wa ashita gozen kujihan ni repōto o kakimasu.', 'Exercise #26 #4: ashita (no ni) + gozen kuji han ni.', 3, ['Kare wa ashita gozen kuji han ni repoto o kakimasu.']),
  e2j(12, 'l12-ni', 'She studies Japanese every day at 4:00 P.M.', 'Kanojo wa mainichi gogo yoji ni Nihongo o benkyou shimasu.', 'Exercise #26 #5: 4 o\'clock = yoji.', 3),
  e2j(12, 'l12-ni', 'Robina woke up this morning at 7:15.', 'Robina san wa kesa shichiji juugo fun ni okimashita.', 'Exercise #26 #10: 15 minutes → juugo fun (ends in 5).', 3),
  e2j(12, 'l12-ni', 'I will hold a party on June 8.', 'Watashi wa rokugatsu youka ni pātī o shimasu.', 'June 8 = rokugatsu youka; numeric date → ni.', 3),
  e2j(12, 'l12-ni', 'Mr. Tanaka went home yesterday at 8:45.', 'Tanaka san wa kinou hachiji yonjuugo fun ni kaerimashita.', 'kaeru (exception -u verb) → kaerimashita.', 3),
  build(12, 'l12-ni', 'Eri will watch movie tomorrow at 6:00 P.M.', 'Eri chan wa ashita gogo rokuji ni eiga o mimasu.', 'ashita (no ni), gogo rokuji ni.', 3, ['gozen', 'o']),
  build(12, 'l12-ni', 'Mr. Suzuki conducted a meeting on April 15.', 'Suzuki san wa shigatsu juugonichi ni kaigi o shimashita.', 'April = shigatsu; date + ni.', 3, ['yongatsu']),

  q({ lesson: 12, topic: 'l12-words', type: 'mc', prompt: '"ototoi" means…', choices: ['the day before yesterday', 'the day after tomorrow', 'yesterday', 'last week'], answer: 'the day before yesterday', explanation: 'ototoi = day before yesterday; asatte = day after tomorrow.', level: 1 }),
  q({ lesson: 12, topic: 'l12-words', type: 'mc', prompt: 'How do you say "every month"?', choices: ['maitsuki', 'maigetsu', 'maishuu', 'maitoshi'], answer: 'maitsuki', explanation: 'every month = maitsuki (not "maigetsu").', level: 2 }),
  q({ lesson: 12, topic: 'l12-words', type: 'mc', prompt: 'How do you say "last year"?', choices: ['kyonen', 'sennen', 'rainen', 'kotoshi'], answer: 'kyonen', explanation: 'last year = kyonen; this year = kotoshi; next year = rainen.', level: 2 }),
  q({ lesson: 12, topic: 'l12-words', type: 'match', prompt: 'Match the time words.', pairs: [['kesa', 'this morning'], ['konban', 'this evening; tonight'], ['maiasa', 'every morning'], ['atode', 'later']], answer: '', explanation: 'Lesson 12 vocabulary.', level: 1 }),
  e2j(12, 'l12-words', 'I listen to music every night.', 'Watashi wa maiban ongaku o kikimasu.', 'Exercise #26 #2.', 2),
  e2j(12, 'l12-words', 'I read a newspaper every morning.', 'Watashi wa maiasa shinbun o yomimasu.', 'Exercise #26 #3.', 2),
  e2j(12, 'l12-words', 'Ron sings every week.', 'Ron san wa maishuu utaimasu.', 'Exercise #26 #6.', 2),
  e2j(12, 'l12-words', 'Jannah went shopping yesterday.', 'Jana san wa kinou kaimono shimashita.', 'Exercise #26 #7.', 2),
  e2j(12, 'l12-words', 'Neil played soccer last month.', 'Nīru kun wa sengetsu sakkā o shimashita.', 'Exercise #26 #8.', 3),
];
