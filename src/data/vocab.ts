// Vocabulary transcribed from the lesson slides (Prof. Jinky R. Delantar, Lessons 7–12).
// jp = Japanese script exactly as given in the slides ('' when the slide gives romaji only).
// kanji = kanji form when the slide shows one (calendar terms).

export interface Vocab {
  id: string;
  lesson: number;
  topic: string;
  jp: string;
  romaji: string;
  en: string;
  kanji?: string;
  note?: string;
  group?: 1 | 2 | 3; // verbs only
  masu?: string; // verbs only
}

type Row = [jp: string, romaji: string, en: string, extra?: Partial<Vocab>];

function make(lesson: number, topic: string, rows: Row[]): Vocab[] {
  return rows.map(([jp, romaji, en, extra], i) => ({
    id: `${topic}-${i + 1}`,
    lesson,
    topic,
    jp,
    romaji,
    en,
    ...extra,
  }));
}

/* ---------------- Lesson 7 ---------------- */

const l7demo = make(7, 'l7-kore', [
  ['これ', 'kore', 'this (thing near the speaker)'],
  ['それ', 'sore', 'that (thing near the listener)'],
  ['あれ', 'are', 'that over there (thing far from both)'],
  ['どれ', 'dore', 'which one (of three or more)'],
  ['なん', 'nan', 'what'],
  ['いくら', 'ikura', 'how much (price)'],
]);

const l7kono = make(7, 'l7-kono', [
  ['この', 'kono', 'this ~ (+ noun)'],
  ['その', 'sono', 'that ~ (+ noun)'],
  ['あの', 'ano', 'that ~ over there (+ noun)'],
  ['どの', 'dono', 'which ~ (+ noun)'],
]);

const l7koko = make(7, 'l7-koko', [
  ['ここ', 'koko', 'this place; here'],
  ['そこ', 'soko', 'that place; there'],
  ['あそこ', 'asoko', 'that place over there'],
  ['どこ', 'doko', 'where'],
]);

const l7kochira = make(7, 'l7-kochira', [
  ['こちら', 'kochira', 'this way (polite of koko)'],
  ['そちら', 'sochira', 'that way (polite of soko)'],
  ['あちら', 'achira', 'that way over there (polite of asoko)'],
  ['どちら', 'dochira', 'which way; which one (of two); polite "where"'],
]);

const l7things = make(7, 'l7-things', [
  ['ほん', 'hon', 'book'],
  ['じしょ', 'jisho', 'dictionary'],
  ['ノート', 'nooto', 'notebook'],
  ['えんぴつ', 'enpitsu', 'pencil'],
  ['シャープペンシル', 'shaapupenshiru', 'mechanical pencil'],
  ['ボールペン', 'boorupen', 'ballpen'],
  ['かばん', 'kaban', 'bag; briefcase'],
  ['カード', 'kaado', 'card'],
  ['めいし', 'meishi', 'business card'],
  ['ざいりゅう カード', 'zairyuu kaado', 'residence card'],
  ['テレホン カード', 'terehon kaado', 'telephone card'],
  ['めんきょしょう', 'menkyoshou', "driver's license"],
  ['しゃしん', 'shashin', 'picture'],
  ['しんぶん', 'shinbun', 'newspaper'],
  ['ざっし', 'zasshi', 'magazine'],
  ['てちょう', 'techou', 'pocket notebook'],
  ['つくえ', 'tsukue', 'desk'],
  ['テーブル', 'teeburu', 'table'],
  ['いす', 'isu', 'chair'],
  ['コンピューター', 'konpyuutaa', 'computer'],
  ['とけい', 'tokei', 'clock, watch'],
  ['かぎ', 'kagi', 'key'],
  ['かさ', 'kasa', 'umbrella'],
]);

const l7items = make(7, 'l7-items', [
  ['テレビ', 'terebi', 'television'],
  ['ラジオ', 'rajio', 'radio'],
  ['カメラ', 'kamera', 'camera'],
  ['パソコン', 'pasokon', 'laptop; personal computer'],
  ['でんわ', 'denwa', 'telephone'],
  ['けいたいでんわ', 'keitai denwa', 'cellphone; mobile phone'],
  ['スマホ', 'sumaho', 'smart phone'],
  ['くるま', 'kuruma', 'car'],
]);

const l7adj = make(7, 'l7-adj', [
  ['おおきい', 'ookii', 'big; large'],
  ['ちいさい', 'chiisai', 'small; little'],
  ['あたらしい', 'atarashii', 'new'],
  ['ふるい', 'furui', 'old (things/places)'],
  ['たかい', 'takai', 'expensive'],
  ['やすい', 'yasui', 'cheap; inexpensive'],
  ['しろい', 'shiroi', 'white'],
  ['くろい', 'kuroi', 'black'],
  ['きいろい', 'kiiroi', 'yellow'],
  ['あおい', 'aoi', 'blue'],
  ['あかい', 'akai', 'red'],
]);

const l7places = make(7, 'l7-places', [
  ['がっこう', 'gakkou', 'school'],
  ['だいがく', 'daigaku', 'university'],
  ['としょかん', 'toshokan', 'library'],
  ['きょうしつ', 'kyoushitsu', 'classroom'],
  ['かいしゃ', 'kaisha', 'company'],
  ['じむしょ', 'jimusho', 'office'],
  ['かいぎしつ', 'kaigishitsu', 'conference room'],
  ['ホテル', 'hoteru', 'hotel'],
  ['うけつけ', 'uketsuke', 'reception desk'],
  ['ロビー', 'robii', 'lobby'],
  ['しょくどう', 'shokudou', 'cafeteria; dining hall'],
  ['へや', 'heya', 'room'],
  ['げんかん', 'genkan', 'front door; entrance'],
  ['エレベーター', 'erebeetaa', 'elevator'],
  ['エスカレーター', 'esukareetaa', 'escalator'],
  ['うち', 'uchi', 'home'],
  ['いえ', 'ie', 'house'],
  ['かいだん', 'kaidan', 'stairs; staircase'],
  ['トイレ', 'toire', 'toilet'],
  ['おてあらい', 'otearai', 'rest room'],
  ['だいどころ', 'daidokoro', 'kitchen'],
  ['きっさてん', 'kissaten', 'coffee shop'],
  ['ぎんこう', 'ginkou', 'bank'],
  ['びょういん', 'byouin', 'hospital'],
]);

/* ---------------- Lesson 8 ---------------- */

const l8age = make(8, 'l8-age', [
  ['', 'issai', '1 year old', { note: 'Exception (1)' }],
  ['', 'nisai', '2 years old'],
  ['', 'sansai', '3 years old'],
  ['', 'yonsai', '4 years old'],
  ['', 'gosai', '5 years old'],
  ['', 'rokusai', '6 years old'],
  ['', 'nanasai', '7 years old'],
  ['', 'hassai', '8 years old', { note: 'Exception (8)' }],
  ['', 'kyuusai', '9 years old'],
  ['', 'jussai', '10 years old', { note: 'Exception: one u, double s' }],
  ['', 'juu issai', '11 years old'],
  ['', 'juu hassai', '18 years old'],
  ['', 'hatachi', '20 years old', { note: 'Special term; no ~sai needed' }],
  ['', 'nijussai', '20 years old', { note: 'Multiple of 10 form' }],
  ['', 'nijuu issai', '21 years old'],
  ['', 'nijuu hassai', '28 years old'],
  ['', 'sanjussai', '30 years old'],
  ['', 'sanjuu issai', '31 years old'],
  ['', 'sanjuu hassai', '38 years old'],
  ['', 'yonjussai', '40 years old'],
  ['', 'gojussai', '50 years old'],
  ['なんさいですか。', 'Nansai desu ka.', 'How old are you? (casual form)'],
  ['おいくつですか。', 'Oikutsu desu ka.', 'How old are you? (polite form)'],
]);

const l8hours = make(8, 'l8-hours', [
  ['', 'ichiji', "1 o'clock", { note: 'duration: ichijikan' }],
  ['', 'niji', "2 o'clock", { note: 'duration: nijikan' }],
  ['', 'sanji', "3 o'clock", { note: 'duration: sanjikan' }],
  ['', 'yoji', "4 o'clock", { note: 'Exception · duration: yojikan' }],
  ['', 'goji', "5 o'clock", { note: 'duration: gojikan' }],
  ['', 'rokuji', "6 o'clock", { note: 'duration: rokujikan' }],
  ['', 'shichiji', "7 o'clock", { note: 'Exception · duration: shichijikan' }],
  ['', 'hachiji', "8 o'clock", { note: 'duration: hachijikan' }],
  ['', 'kuji', "9 o'clock", { note: 'Exception · duration: kujikan' }],
  ['', 'juuji', "10 o'clock", { note: 'duration: juujikan' }],
  ['', 'juuichiji', "11 o'clock", { note: 'duration: juuichijikan' }],
  ['', 'juuniji', "12 o'clock", { note: 'duration: juunijikan' }],
  ['', 'yojikan', '4 hours (duration)'],
  ['', 'shichijikan', '7 hours (duration)'],
  ['', 'kujikan', '9 hours (duration)'],
  ['', 'jikan', 'time'],
]);

const l8minutes = make(8, 'l8-minutes', [
  ['', 'ippun', '1 minute', { note: 'Exception' }],
  ['', 'nifun', '2 minutes'],
  ['', 'sanpun', '3 minutes'],
  ['', 'yonpun', '4 minutes'],
  ['', 'gofun', '5 minutes'],
  ['', 'roppun', '6 minutes', { note: 'Exception' }],
  ['', 'nanafun', '7 minutes'],
  ['', 'happun', '8 minutes', { note: 'Exception' }],
  ['', 'kyuufun', '9 minutes'],
  ['', 'juppun', '10 minutes', { note: 'Exception' }],
  ['', 'juuippun', '11 minutes'],
  ['', 'juuroppun', '16 minutes'],
  ['', 'juuhappun', '18 minutes'],
  ['', 'nijuppun', '20 minutes'],
  ['', 'nijuuippun', '21 minutes'],
  ['', 'nijuuroppun', '26 minutes'],
  ['', 'nijuuhappun', '28 minutes'],
  ['', 'sanjuppun', '30 minutes'],
  ['', 'yonjuppun', '40 minutes'],
  ['', 'gojuppun', '50 minutes'],
  ['', 'rokujuppun', '60 minutes'],
  ['', 'han', 'half past (added after ~ji)'],
]);

const l8ampm = make(8, 'l8-ampm', [
  ['', 'gozen', 'A.M.'],
  ['', 'gogo', 'P.M.'],
  ['(いま)なんじですか。', '(Ima) nanji desu ka.', 'What time is it (now)?'],
  ['(いまは)ごごさんじはんです。', '(Ima wa) gogo sanji han desu.', 'It is 3:30 P.M. (now).'],
  ['じかんがありますか。', 'Jikan ga arimasu ka.', 'Do you have time?'],
  ['はい、あります。', 'Hai, arimasu.', 'Yes, I have.'],
  ['いいえ、ありません。', 'Iie, arimasen.', "No, I don't have."],
]);

const l8months = make(8, 'l8-months', [
  ['', 'ichigatsu', 'January', { kanji: '一月' }],
  ['', 'nigatsu', 'February', { kanji: '二月' }],
  ['', 'sangatsu', 'March', { kanji: '三月' }],
  ['', 'shigatsu', 'April', { kanji: '四月', note: 'Exception: shi, not yon' }],
  ['', 'gogatsu', 'May', { kanji: '五月' }],
  ['', 'rokugatsu', 'June', { kanji: '六月' }],
  ['', 'shichigatsu', 'July', { kanji: '七月', note: 'Exception: shichi, not nana' }],
  ['', 'hachigatsu', 'August', { kanji: '八月' }],
  ['', 'kugatsu', 'September', { kanji: '九月', note: 'Exception: ku, not kyuu' }],
  ['', 'juugatsu', 'October', { kanji: '十月' }],
  ['', 'juuichigatsu', 'November', { kanji: '十一月' }],
  ['', 'juunigatsu', 'December', { kanji: '十二月' }],
]);

const l8days = make(8, 'l8-days', [
  ['', 'nichiyoubi', 'Sunday', { kanji: '日曜日' }],
  ['', 'getsuyoubi', 'Monday', { kanji: '月曜日' }],
  ['', 'kayoubi', 'Tuesday', { kanji: '火曜日' }],
  ['', 'suiyoubi', 'Wednesday', { kanji: '水曜日' }],
  ['', 'mokuyoubi', 'Thursday', { kanji: '木曜日' }],
  ['', 'kinyoubi', 'Friday', { kanji: '金曜日' }],
  ['', 'doyoubi', 'Saturday', { kanji: '土曜日' }],
]);

const DATE_ROWS: [number, string, string?][] = [
  [1, 'tsuitachi', '一日'], [2, 'futsuka', '二日'], [3, 'mikka', '三日'], [4, 'yokka', '四日'],
  [5, 'itsuka', '五日'], [6, 'muika', '六日'], [7, 'nanoka', '七日'], [8, 'youka', '八日'],
  [9, 'kokonoka', '九日'], [10, 'tooka', '十日'], [11, 'juuichi nichi'], [12, 'juuni nichi'],
  [13, 'juu san nichi'], [14, 'juuyokka'], [15, 'juugo nichi'], [16, 'juuroku nichi'],
  [17, 'juushichi nichi'], [18, 'juuhachi nichi'], [19, 'juuku nichi'], [20, 'hatsuka'],
  [21, 'nijuuichi nichi'], [22, 'nijuuni nichi'], [23, 'nijuusan nichi'], [24, 'nijuuyokka'],
  [25, 'nijuugo nichi'], [26, 'nijuuroku nichi'], [27, 'nijuushichi nichi'], [28, 'nijuuhachi nichi'],
  [29, 'nijuuku nichi'], [30, 'sanjuu nichi'], [31, 'sanjuuichi nichi'],
];
const ORD = (n: number) => (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
const SPECIAL_DATES = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 20, 24]);
const SHICHI_KU = new Set([17, 19, 27, 29]);
const l8dates = make(
  8,
  'l8-dates',
  DATE_ROWS.map(([n, r, k]) => [
    '',
    r,
    `${n}${ORD(n)} (date)`,
    {
      ...(k ? { kanji: k } : {}),
      ...(SPECIAL_DATES.has(n)
        ? { note: 'Special term' }
        : SHICHI_KU.has(n)
          ? { note: n % 10 === 7 ? 'Uses shichi' : 'Uses ku' }
          : {}),
    },
  ]),
);
l8dates.push(
  ...make(8, 'l8-dates-x', [['', 'ichinichi', '1 day (duration)', { note: 'tsuitachi is a date only; use ichinichi for "one day"' }]]).map((v) => ({ ...v, topic: 'l8-dates' })),
);

const l8kagetsu = make(8, 'l8-kagetsu', [
  ['', 'ikkagetsu', '1 month (duration)', { kanji: '一か月', note: 'Deviates' }],
  ['', 'nikagetsu', '2 months', { kanji: '二か月' }],
  ['', 'sankagetsu', '3 months', { kanji: '三か月' }],
  ['', 'yonkagetsu', '4 months', { kanji: '四か月' }],
  ['', 'gokagetsu', '5 months', { kanji: '五か月' }],
  ['', 'rokkagetsu', '6 months', { kanji: '六か月', note: 'Deviates' }],
  ['', 'nanakagetsu', '7 months', { kanji: '七か月' }],
  ['', 'hakkagetsu', '8 months', { kanji: '八か月', note: 'Deviates' }],
  ['', 'kyuukagetsu', '9 months', { kanji: '九か月' }],
  ['', 'jukkagetsu', '10 months', { kanji: '十か月', note: 'Deviates' }],
  ['', 'juuikkagetsu', '11 months', { kanji: '十一か月' }],
  ['', 'juunikagetsu', '12 months', { kanji: '十二か月' }],
  ['', 'juugokagetsu', '15 months', { kanji: '十五か月' }],
  ['', 'juurokkagetsu', '16 months', { note: 'From Exercise #22' }],
]);

const l8year = make(8, 'l8-year', [
  ['', 'Nisen nijuu yon nen', 'Year 2024'],
  ['', 'Sen kyuuhyaku hachijuu kyuu nen', 'Year 1989'],
  ['', 'nisen juu nen', 'Year 2010'],
  ['', 'sen kyuuhyaku kyuujuu go nen', 'Year 1995'],
  ['いつですか。', 'Itsu desu ka.', 'When is it?'],
  ['なんがつですか。', 'Nangatsu desu ka.', 'What month is it?'],
  ['なんようびですか。', 'Nanyoubi desu ka.', 'What day is it?'],
  ['おたんじょうびはいつですか。', 'Otanjoubi wa itsu desu ka.', 'When is your birthday?'],
]);

/* ---------------- Lesson 9 ---------------- */

const l9 = make(9, 'l9-intro', [
  ['', 'Hajimemashite.', 'How do you do? / Hello.', { note: 'Opening greeting' }],
  ['', 'Erika to moushimasu.', 'I am Erika.', { note: 'Name' }],
  ['', 'Watashi wa Erika desu.', 'I am Erika.', { note: 'Name' }],
  ['', 'Watashi no namae wa Erika desu.', 'My name is Erika.', { note: 'Name' }],
  ['', 'Eri to yonde kudasai.', 'Please call me Eri.', { note: 'Nickname' }],
  ['', 'Firipin kara kimashita.', 'I came from the Philippines.', { note: 'Place' }],
  ['', 'Cebu ni sunde imasu.', 'I live in Cebu.', { note: 'Place' }],
  ['', 'Hatachi desu.', 'I am twenty years old.', { note: 'Age' }],
  ['', 'Nijuuissai desu.', 'I am twenty-one years old.', { note: 'Age' }],
  ['', 'CIT daigaku no shain desu.', 'I am an employee of CIT University.', { note: 'Occupation' }],
  ['', 'CIT daigaku no kyoushi desu.', 'I am a teacher of CIT University.', { note: 'Occupation' }],
  ['', 'CIT daigaku no gakusei desu.', 'I am a student of CIT University.', { note: 'Occupation' }],
  ['', 'Watashi wa ichi nensei desu.', 'I am a first-year student.', { note: 'Year' }],
  ['', 'Senmon wa banking desu.', 'My major is banking.', { note: 'Major' }],
  ['', '(Douzo) yoroshiku onegaishimasu.', 'Nice to meet you. / Please take care of me. / Please be good to me.', { note: 'Closing' }],
]);

/* ---------------- Lesson 10 ---------------- */

type VRow = [jp: string, dict: string, en: string, group: 1 | 2 | 3, masu: string, note?: string];
const verbRows: VRow[] = [
  // Group 1: -u verbs
  ['あう', 'au', 'to meet; to encounter', 1, 'aimasu'],
  ['かう', 'kau', 'to buy; to purchase', 1, 'kaimasu'],
  ['もらう', 'morau', 'to receive; to take; to accept', 1, 'moraimasu'],
  ['ならう', 'narau', 'to take lessons; to learn', 1, 'naraimasu'],
  ['つかう', 'tsukau', 'to use (a tool or method)', 1, 'tsukaimasu'],
  ['いう', 'iu', 'to say; to name; to call', 1, 'iimasu'],
  ['すう', 'suu', 'to smoke', 1, 'suimasu'],
  ['よぶ', 'yobu', 'to call (by a name)', 1, 'yobimasu'],
  ['いそぐ', 'isogu', 'to hurry; to rush', 1, 'isogimasu'],
  ['ぬぐ', 'nugu', 'to take off (clothes or shoes)', 1, 'nugimasu'],
  ['はたらく', 'hataraku', 'to work', 1, 'hatarakimasu'],
  ['いく', 'iku', 'to go; to move (towards)', 1, 'ikimasu'],
  ['かく', 'kaku', 'to write, to draw, to paint', 1, 'kakimasu'],
  ['きく', 'kiku', 'to hear; to listen', 1, 'kikimasu'],
  ['のむ', 'nomu', 'to drink', 1, 'nomimasu'],
  ['やすむ', 'yasumu', 'to take a rest; to have a break', 1, 'yasumimasu'],
  ['よむ', 'yomu', 'to read', 1, 'yomimasu'],
  ['はなす', 'hanasu', 'to talk; to speak', 1, 'hanashimasu'],
  ['かす', 'kasu', 'to lend; to loan', 1, 'kashimasu'],
  ['おす', 'osu', 'to push', 1, 'oshimasu'],
  ['おとす', 'otosu', 'to drop; to lose', 1, 'otoshimasu'],
  ['まつ', 'matsu', 'to wait', 1, 'machimasu'],
  ['たつ', 'tatsu', 'to stand (up)', 1, 'tachimasu'],
  ['ある', 'aru', 'to be (of inanimate objects); to have', 1, 'arimasu', '-u verb ending in -ru (a before ru)'],
  ['がんばる', 'ganbaru', "to do one's best", 1, 'ganbarimasu', '-u verb ending in -ru (a before ru)'],
  ['おわる', 'owaru', 'to end; to finish', 1, 'owarimasu', '-u verb ending in -ru (a before ru)'],
  ['とまる', 'tomaru', 'to stop moving; to come to a stop', 1, 'tomarimasu', '-u verb ending in -ru (a before ru)'],
  ['わかる', 'wakaru', 'to understand; to comprehend', 1, 'wakarimasu', '-u verb ending in -ru (a before ru)'],
  ['おくる', 'okuru', 'to send (a thing)', 1, 'okurimasu', '-u verb ending in -ru (u before ru)'],
  ['のぼる', 'noboru', 'to climb; to go up', 1, 'noborimasu', '-u verb ending in -ru (o before ru)'],
  ['のる', 'noru', 'to get on (vehicle)', 1, 'norimasu', '-u verb ending in -ru (o before ru)'],
  ['とる', 'toru', 'to take [an attendance]', 1, 'torimasu', '-u verb ending in -ru (o before ru)'],
  ['かえる', 'kaeru', 'to return; to go home', 1, 'kaerimasu', 'Exception: looks like -ru verb, but is a -u verb'],
  ['しゃべる', 'shaberu', 'to talk; to chat; to chatter', 1, 'shaberimasu', 'Exception: looks like -ru verb, but is a -u verb'],
  ['はいる', 'hairu', 'to enter; to come in', 1, 'hairimasu', 'Exception: looks like -ru verb, but is a -u verb'],
  ['きる', 'kiru', 'to cut', 1, 'kirimasu', 'Exception: looks like -ru verb, but is a -u verb. (Different from kiru "to wear" in Lesson 11)'],
  // Group 2: -ru verbs
  ['いる', 'iru', 'to be (of animate objects); to exist', 2, 'imasu'],
  ['できる', 'dekiru', 'to be able to do; to be completed', 2, 'dekimasu'],
  ['かりる', 'kariru', 'to borrow', 2, 'karimasu'],
  ['みる', 'miru', 'to see; to look; to watch', 2, 'mimasu'],
  ['おきる', 'okiru', 'to get up; to wake up', 2, 'okimasu'],
  ['おりる', 'oriru', 'to alight (from bus); to disembark; to get off; to go down', 2, 'orimasu'],
  ['あげる', 'ageru', 'to raise; to elevate; to give', 2, 'agemasu'],
  ['はじめる', 'hajimeru', 'to start; to begin', 2, 'hajimemasu'],
  ['かける', 'kakeru', 'to make (a call)', 2, 'kakemasu'],
  ['みせる', 'miseru', 'to show; to display', 2, 'misemasu'],
  ['ねる', 'neru', 'to go to bed; to sleep', 2, 'nemasu'],
  ['おしえる', 'oshieru', 'to teach; to instruct', 2, 'oshiemasu'],
  ['たべる', 'taberu', 'to eat', 2, 'tabemasu'],
  // Group 3: irregular
  ['くる', 'kuru', 'to come', 3, 'kimasu'],
  ['もってくる', 'motte kuru', 'to bring (something)', 3, 'motte kimasu'],
  ['つれてくる', 'tsurete kuru', 'to bring (someone)', 3, 'tsurete kimasu'],
  ['する', 'suru', 'to do', 3, 'shimasu'],
  ['べんきょうする', 'benkyou suru', 'to study', 3, 'benkyou shimasu'],
  ['かいものする', 'kaimono suru', 'to go shopping', 3, 'kaimono shimasu'],
  ['さんぽする', 'sanpo suru', 'to take a walk', 3, 'sanpo shimasu'],
  ['しょうかいする', 'shoukai suru', 'to introduce', 3, 'shoukai shimasu'],
];
const l10verbs: Vocab[] = verbRows.map(([jp, r, en, group, masu, note], i) => ({
  id: `l10-verbs-${i + 1}`,
  lesson: 10,
  topic: 'l10-verbs',
  jp,
  romaji: r,
  en,
  group,
  masu,
  ...(note ? { note } : {}),
}));

/* ---------------- Lesson 11 ---------------- */

const l11food = make(11, 'l11-food', [
  ['ごはん', 'gohan', 'meal; cooked rice'],
  ['あさごはん', 'asagohan', 'breakfast'],
  ['ひるごはん', 'hirugohan', 'lunch'],
  ['ばんごはん', 'bangohan', 'dinner'],
  ['くだもの', 'kudamono', 'fruits'],
  ['やさい', 'yasai', 'vegetables'],
  ['パン', 'pan', 'bread'],
  ['たまご', 'tamago', 'egg'],
  ['さかな', 'sakana', 'fish'],
  ['にく', 'niku', 'meat'],
  ['ぎゅうにく', 'gyuuniku', 'beef'],
  ['ぶたにく', 'butaniku', 'pork'],
  ['とりにく', 'toriniku', 'chicken meat'],
  ['カレー', 'karē', 'curry'],
  ['カレーライス', 'karē raisu', 'curry and rice'],
  ['なっとう', 'nattou', 'fermented soybeans'],
  ['すし', 'sushi', 'vinegared rice'],
  ['ラーメン', 'rāmen', 'Chinese-style wheat noodles in broth'],
  ['てんぷら', 'tenpura', 'deep fried battered seafoods and veggies'],
  ['たこやき', 'takoyaki', 'ball-shaped snack made of wheat flour-based batter'],
]);

const l11drinks = make(11, 'l11-drinks', [
  ['みず', 'mizu', 'water'],
  ['おちゃ', 'ocha', 'tea; green tea'],
  ['こうちゃ', 'koucha', 'black tea'],
  ['コーヒー', 'kōhī', 'coffee'],
  ['ぎゅうにゅう', 'gyuunyuu', "(cow's) milk"],
  ['ミルク', 'miruku', 'milk'],
  ['ジュース', 'jūsu', 'juice'],
  ['オレンジジュース', 'orenji jūsu', 'orange juice'],
  ['りんごジュース', 'ringo jūsu', 'apple juice'],
  ['トマトジュース', 'tomato jūsu', 'tomato juice'],
  ['コーラ', 'kōra', 'cola'],
  ['ワイン', 'wain', 'wine'],
  ['ビール', 'bīru', 'beer'],
  ['[お]さけ', '[o]sake', 'Japanese rice wine; alcohol'],
]);

const l11nouns = make(11, 'l11-nouns', [
  ['えいが', 'eiga', 'movie'],
  ['おんがく', 'ongaku', 'music'],
  ['うた', 'uta', 'song'],
  ['しゅっせき', 'shusseki', 'attendance'],
  ['しゃしん', 'shashin', 'picture'],
  ['てがみ', 'tegami', 'letter'],
  ['レポート', 'repōto', 'report'],
  ['あびます', 'abiru → abimasu', 'to take [a shower]', { group: 2, masu: 'abimasu' }],
  ['うたいます', 'utau → utaimasu', 'to sing', { group: 1, masu: 'utaimasu' }],
  ['きます', 'kiru → kimasu', 'to wear', { group: 2, masu: 'kimasu', note: 'Different from kiru "to cut" (Lesson 10, kirimasu)' }],
  ['うんてんします', 'unten suru → unten shimasu', 'to drive', { group: 3, masu: 'unten shimasu' }],
]);

const l11shimasu = make(11, 'l11-shimasu', [
  ['', 'daietto o shimasu', 'go on a diet', { note: 'daietto = diet' }],
  ['', 'kaigi o shimasu', 'conduct a meeting', { note: 'kaigi = meeting' }],
  ['', '[o]inori o shimasu', 'pray', { note: '[o]inori = prayer' }],
  ['', 'pātī o shimasu', 'throw a party', { note: 'pātī = party' }],
  ['', 'ryokou o shimasu', 'make a trip', { note: 'ryokou = travel; trip' }],
  ['', 'sakkā o shimasu', 'play soccer', { note: 'sakkā = soccer' }],
  ['', 'shigoto o shimasu', "do one's job", { note: 'shigoto = job' }],
  ['', 'shukudai o shimasu', 'do homework', { note: 'shukudai = homework' }],
]);

const l11phrases = make(11, 'l11-o', [
  ['あさごはんをたべます', 'asagohan o tabemasu', 'eat breakfast'],
  ['ジュースをのみます', 'jūsu o nomimasu', 'drink juice'],
  ['', 'hon o yomimasu', 'read a book'],
  ['', 'shinbun o kaimasu', 'buy a newspaper'],
  ['', 'repōto o kakimasu', 'write a report'],
  ['', 'kuruma o unten shimasu', 'drive a car'],
  ['', 'ongaku o kikimasu', 'listen to music'],
  ['', 'Nihongo o benkyou shimasu', 'study Japanese'],
  ['', 'pen o karimasu', 'borrow a pen'],
  ['', 'shawā o abimasu', 'take a shower'],
  ['', 'denwa o kakemasu', 'call a telephone'],
  ['', 'omiyage o motte kimasu', 'bring a souvenir'],
  ['', 'chokorēto o agemasu', 'give chocolates'],
  ['', 'surippa o hakimasu', 'wear slippers'],
]);

/* ---------------- Lesson 12 ---------------- */

const l12 = make(12, 'l12-words', [
  ['きのう', 'kinou', 'yesterday'],
  ['きょう', 'kyou', 'today'],
  ['あした', 'ashita', 'tomorrow'],
  ['おととい', 'ototoi', 'the day before yesterday'],
  ['あさって', 'asatte', 'the day after tomorrow'],
  ['あさ', 'asa', 'morning'],
  ['けさ', 'kesa', 'this morning'],
  ['ひる', 'hiru', 'noon; midday'],
  ['ばん / よる', 'ban / yoru', 'evening; night'],
  ['こんばん', 'konban', 'this evening; tonight'],
  ['まいにち', 'mainichi', 'every day'],
  ['まいあさ', 'maiasa', 'every morning'],
  ['まいばん', 'maiban', 'every night'],
  ['まいしゅう', 'maishuu', 'every week'],
  ['まいつき', 'maitsuki', 'every month'],
  ['まいとし', 'maitoshi', 'every year; annually'],
  ['せんしゅう', 'senshuu', 'last week'],
  ['こんしゅう', 'konshuu', 'this week'],
  ['らいしゅう', 'raishuu', 'next week'],
  ['せんげつ', 'sengetsu', 'last month'],
  ['こんげつ', 'kongetsu', 'this month'],
  ['らいげつ', 'raigetsu', 'next month'],
  ['きょねん', 'kyonen', 'last year'],
  ['ことし', 'kotoshi', 'this year'],
  ['らいねん', 'rainen', 'next year', { note: 'The slide\'s English column repeats "rainen"; "next year" follows the senshuu/raishuu pattern.' }],
  ['いま', 'ima', 'now'],
  ['あとで', 'atode', 'later'],
]);

export const VOCAB: Vocab[] = [
  ...l7demo, ...l7kono, ...l7koko, ...l7kochira, ...l7things, ...l7items, ...l7adj, ...l7places,
  ...l8age, ...l8hours, ...l8minutes, ...l8ampm, ...l8months, ...l8days, ...l8dates, ...l8kagetsu, ...l8year,
  ...l9,
  ...l10verbs,
  ...l11food, ...l11drinks, ...l11nouns, ...l11shimasu, ...l11phrases,
  ...l12,
];

export const VOCAB_BY_ID: Record<string, Vocab> = Object.fromEntries(VOCAB.map((v) => [v.id, v]));

export const vocabByTopic = (topic: string) => VOCAB.filter((v) => v.topic === topic);
