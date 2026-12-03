import { useMemo, useState } from 'react';
import { Check, Play, X } from 'lucide-react';
import { Header } from '../components/Header';
import { QuizRunner } from '../components/QuizRunner';
import { Tabs, Note } from '../components/ui';
import { HIRAGANA, KATAKANA, KANJI, isHira, isKata, isKanji, type Char } from '../lib/kana';
import { BANK } from '../lib/questionGen';
import { getState, update, useAppState } from '../lib/store';
import { sample, shuffle, todayKey } from '../lib/text';

type Tab = 'hira' | 'kata' | 'kanji';

function recordChar(c: string, ok: boolean) {
  update((d) => {
    const s = (d.q['k-' + c] ??= { a: 0, c: 0, last: 0, ok: false, streak: 0 });
    s.a++;
    if (ok) s.c++;
    s.ok = ok;
    s.last = Date.now();
    s.streak = ok ? s.streak + 1 : 0;
    const k = todayKey();
    const day = (d.days[k] ??= { q: 0, c: 0, cards: 0, lessons: 0, sec: 0 });
    day.q++;
    if (ok) day.c++;
  });
}

function CharDrill({ set, onExit }: { set: Char[]; onExit: () => void }) {
  const [items] = useState(() => {
    const s = getState();
    // weak characters first, then unseen, then the rest
    const w = (c: Char) => { const q = s.q['k-' + c.c]; return !q ? 1 : q.ok ? 0 : 2; };
    return shuffle(set).sort((a, b) => w(b) - w(a)).slice(0, 15);
  });
  const [i, setI] = useState(0);
  const [mode] = useState(() => items.map(() => (Math.random() < 0.6 ? 'c2r' : 'r2c')));
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const cur = items[i];
  const choices = useMemo(() => {
    if (!cur) return [];
    const others = sample(set.filter((x) => x.r !== cur.r), 3);
    return shuffle([cur, ...others]);
  }, [cur, set]);
  if (!cur) {
    return (
      <div className="card pad-lg" style={{ textAlign: 'center' }}>
        <div className="score-big">{score}/{items.length}</div>
        <p className="muted">Character drill finished. Characters you missed are outlined in red on the grid.</p>
        <button className="btn primary" onClick={onExit}>Back to characters</button>
      </div>
    );
  }
  const m = mode[i];
  const choose = (x: Char) => {
    if (picked) return;
    const ok = x.c === cur.c;
    setPicked(x.c);
    if (ok) setScore(score + 1);
    recordChar(cur.c, ok);
  };
  return (
    <div className="card pad-lg quiz">
      <div className="q-meta"><span className="badge">{i + 1} / {items.length}</span><span className="badge green">{m === 'c2r' ? 'Character → romaji' : 'Romaji → character'}</span></div>
      <div className="q-prompt">{m === 'c2r' ? 'How is this character read?' : 'Which character is read like this?'}</div>
      <div className="q-jp" lang={m === 'c2r' ? 'ja' : undefined}>{m === 'c2r' ? cur.c : cur.r}</div>
      <div className="choices">
        {choices.map((x) => {
          const st = picked ? (x.c === cur.c ? 'right' : x.c === picked ? 'wrong' : '') : '';
          return (
            <button key={x.c} className={`choice ${st}`} onClick={() => choose(x)} disabled={!!picked}>
              <span className={m === 'r2c' ? 'jp' : ''} style={m === 'r2c' ? { fontSize: 24 } : undefined}>{m === 'c2r' ? x.r : x.c}</span>
            </button>
          );
        })}
      </div>
      {picked && (
        <div className={`feedback ${picked === cur.c ? 'ok' : 'bad'}`}>
          {picked === cur.c ? <Check size={18} /> : <X size={18} />}
          <div>
            <b>{cur.c} = {cur.r}</b>
            <div className="small">Seen in: <span className="jp">{cur.words.slice(0, 3).join(' · ')}</span></div>
          </div>
        </div>
      )}
      <div className="row mt-s">
        <button className="btn ghost" onClick={onExit}>Stop</button>
        <span className="spacer" />
        {picked && <button className="btn primary" onClick={() => { setPicked(null); setI(i + 1); }} autoFocus>Next</button>}
      </div>
    </div>
  );
}

export default function ScriptPractice() {
  const s = useAppState();
  const [tab, setTab] = useState<Tab>('hira');
  const [drill, setDrill] = useState(false);
  const [words, setWords] = useState(false);
  const [sel, setSel] = useState<string | null>(null);

  const set = tab === 'hira' ? HIRAGANA : KATAKANA;
  const wordQs = useMemo(() => {
    const test = tab === 'hira' ? isHira : tab === 'kata' ? isKata : isKanji;
    return BANK.filter((q) => q.type === 'romaji' && q.jp && [...q.jp].some(test) && (tab === 'kanji' || ![...q.jp].some(tab === 'hira' ? isKata : isHira)));
  }, [tab]);

  if (drill) return <><Header title="Kana & Kanji" /><CharDrill set={set} onExit={() => setDrill(false)} /></>;
  if (words) return <QuizRunner questions={sample(wordQs, 12)} kind="drill" label={`Word reading · ${tab === 'hira' ? 'hiragana' : tab === 'kata' ? 'katakana' : 'kanji'}`} onExit={() => setWords(false)} />;

  const st = (c: string) => s.q['k-' + c];
  const selChar = set.find((x) => x.c === sel);

  return (
    <>
      <Header title="Kana & Kanji" sub="Every character here appears in your Lesson 7–12 slides. Nothing extra is added as exam coverage." />
      <Tabs value={tab} onChange={(t) => { setTab(t); setSel(null); }} items={[['hira', `Hiragana (${HIRAGANA.length})`], ['kata', `Katakana (${KATAKANA.length})`], ['kanji', `Kanji (${KANJI.length})`]]} />

      {tab !== 'kanji' ? (
        <div className="grid g2 mt" style={{ alignItems: 'start' }}>
          <div className="card pad-lg">
            <div className="card-h"><h2>{tab === 'hira' ? 'Hiragana' : 'Katakana'} in your lessons</h2><span className="badge">tap a character</span></div>
            <div className="kana-grid">
              {set.map((x) => {
                const q = st(x.c);
                return (
                  <button key={x.c} className={`kana ${q ? (q.ok ? 'good' : 'weak') : ''}`} onClick={() => setSel(x.c)} aria-label={`${x.c} ${x.r}`}>
                    <span className="c" lang="ja">{x.c}</span>
                    <span className="r">{x.r}</span>
                  </button>
                );
              })}
            </div>
            <p className="tiny faint mt-s">Green outline = last answer correct · red = last answer wrong. Small っ/ゃ/ゅ/ょ and the long-vowel mark ー are read with the character before them, so they aren't drilled alone.</p>
          </div>
          <div className="stack">
            <div className="card pad-lg">
              {selChar ? (
                <>
                  <div className="row"><span className="jp" style={{ fontSize: 56, fontWeight: 700, lineHeight: 1 }}>{selChar.c}</span><div><b style={{ fontSize: 22 }}>{selChar.r}</b>{st(selChar.c) && <div className="small muted">{st(selChar.c)!.c}/{st(selChar.c)!.a} correct</div>}</div></div>
                  <div className="small muted mt-s">Words from your slides with this character:</div>
                  <ul className="small">{selChar.words.map((w) => <li key={w} className="jp">{w}</li>)}</ul>
                </>
              ) : (
                <p className="muted small" style={{ margin: 0 }}>Select a character to see the slide words that use it.</p>
              )}
            </div>
            <button className="qa" onClick={() => setDrill(true)}><span className="ic"><Play size={20} /></span><div><b>Character drill</b><span>15 characters · character ↔ romaji · weak ones first</span></div></button>
            <button className="qa blue" onClick={() => setWords(true)} disabled={!wordQs.length}><span className="ic"><Play size={20} /></span><div><b>Word reading</b><span>Read whole {tab === 'hira' ? 'hiragana' : 'katakana'} words from the vocabulary ({wordQs.length})</span></div></button>
          </div>
        </div>
      ) : (
        <div className="grid g2 mt" style={{ alignItems: 'start' }}>
          <div className="card pad-lg">
            <div className="card-h"><h2>Calendar kanji (Lesson 8)</h2></div>
            <div className="list">
              {KANJI.map((k) => (
                <div className="li" key={k.c}>
                  <span className="jp" style={{ fontSize: 30, fontWeight: 700, width: 44, textAlign: 'center' }}>{k.c}</span>
                  <div className="grow"><b>{k.meaning}</b><div className="small muted jp">{k.words.join(' · ')}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div className="stack">
            <Note tone="tip">The slides show kanji only for months, days of the week, dates and years. Read them by their counting words: 四月 is <b>shigatsu</b>, 四日 is <b>yokka</b>.</Note>
            <button className="qa blue" onClick={() => setWords(true)} disabled={!wordQs.length}><span className="ic"><Play size={20} /></span><div><b>Kanji reading drill</b><span>{wordQs.length} calendar words · choose the romaji</span></div></button>
          </div>
        </div>
      )}
    </>
  );
}
