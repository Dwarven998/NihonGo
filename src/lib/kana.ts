// Standard kana readings, used only for characters that appear in the lesson vocabulary.
import { VOCAB } from '../data/vocab';

const H = 'あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo';
const READ: Record<string, string> = {};
for (const t of H.split(' ')) {
  const ch = t[0];
  const r = t.slice(1);
  READ[ch] = r;
  READ[String.fromCharCode(ch.charCodeAt(0) + 0x60)] = r; // katakana is hiragana + 0x60
}

export const isHira = (c: string) => c >= 'ぁ' && c <= 'ゖ';
export const isKata = (c: string) => c >= 'ァ' && c <= 'ヺ';
export const isKanji = (c: string) => c >= '一' && c <= '鿿';

export interface Char { c: string; r: string; words: string[] }

function collect(test: (c: string) => boolean): Char[] {
  const map = new Map<string, Set<string>>();
  for (const v of VOCAB) {
    for (const src of [v.jp]) {
      for (const c of src) {
        if (!test(c) || !READ[c]) continue;
        if (!map.has(c)) map.set(c, new Set());
        map.get(c)!.add(`${v.jp} (${v.romaji})`);
      }
    }
  }
  const order = H.split(' ').map((t) => t[0]);
  return [...map.entries()]
    .map(([c, w]) => ({ c, r: READ[c], words: [...w].slice(0, 6) }))
    .sort((a, b) => {
      const ia = order.indexOf(isKata(a.c) ? String.fromCharCode(a.c.charCodeAt(0) - 0x60) : a.c);
      const ib = order.indexOf(isKata(b.c) ? String.fromCharCode(b.c.charCodeAt(0) - 0x60) : b.c);
      return ia - ib;
    });
}

export const HIRAGANA = collect(isHira);
export const KATAKANA = collect(isKata);

// Kanji shown in the calendar slides, with the slide words they appear in.
export const KANJI: { c: string; meaning: string; words: string[] }[] = [
  { c: '一', meaning: 'one', words: ['一月 ichigatsu', '一日 tsuitachi'] },
  { c: '二', meaning: 'two', words: ['二月 nigatsu', '二日 futsuka'] },
  { c: '三', meaning: 'three', words: ['三月 sangatsu', '三日 mikka'] },
  { c: '四', meaning: 'four', words: ['四月 shigatsu', '四日 yokka'] },
  { c: '五', meaning: 'five', words: ['五月 gogatsu', '五日 itsuka'] },
  { c: '六', meaning: 'six', words: ['六月 rokugatsu', '六日 muika'] },
  { c: '七', meaning: 'seven', words: ['七月 shichigatsu', '七日 nanoka'] },
  { c: '八', meaning: 'eight', words: ['八月 hachigatsu', '八日 youka'] },
  { c: '九', meaning: 'nine', words: ['九月 kugatsu', '九日 kokonoka'] },
  { c: '十', meaning: 'ten', words: ['十月 juugatsu', '十日 tooka'] },
  { c: '月', meaning: 'month · moon (Monday)', words: ['〜月 ~gatsu', '月曜日 getsuyoubi'] },
  { c: '日', meaning: 'day · sun (Sunday)', words: ['〜日 ~nichi / ~ka', '日曜日 nichiyoubi'] },
  { c: '年', meaning: 'year', words: ['〜年 ~nen', '2014年10月12日'] },
  { c: '曜', meaning: 'day of the week', words: ['〜曜日 ~youbi'] },
  { c: '火', meaning: 'fire (Tuesday)', words: ['火曜日 kayoubi'] },
  { c: '水', meaning: 'water (Wednesday)', words: ['水曜日 suiyoubi'] },
  { c: '木', meaning: 'wood (Thursday)', words: ['木曜日 mokuyoubi'] },
  { c: '金', meaning: 'gold (Friday)', words: ['金曜日 kinyoubi'] },
  { c: '土', meaning: 'earth (Saturday)', words: ['土曜日 doyoubi'] },
];
