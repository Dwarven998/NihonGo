import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, Shuffle, Repeat, PartyPopper, Layers } from 'lucide-react';
import { Header } from '../components/Header';
import { Bar, Empty, Seg } from '../components/ui';
import { VOCAB, type Vocab } from '../data/vocab';
import { LESSON_META, TOPICS, TOPIC_BY_ID } from '../data/topics';
import { getState, MASTERED_BOX, rateCard, update, useAppState, logEvent } from '../lib/store';
import { shuffle } from '../lib/text';

type Mode = 'due' | 'learning' | 'all';
const hasScript = (s: string) => /[぀-ヿ一-龯]/.test(s);

export default function Flashcards() {
  const s = useAppState();
  const [lesson, setLesson] = useState<number | 0>(0);
  const [topic, setTopic] = useState('');
  const [mode, setMode] = useState<Mode>('due');
  const dir = s.profile.dir;
  const [deck, setDeck] = useState<string[]>([]);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [rated, setRated] = useState(0);

  const filtered = useMemo(() => VOCAB.filter((v) => (!lesson || v.lesson === lesson) && (!topic || v.topic === topic)), [lesson, topic]);

  const build = useCallback(
    (doShuffle = false) => {
      const st = getState();
      const now = Date.now();
      let list: Vocab[];
      if (mode === 'due') {
        const due = filtered.filter((v) => st.cards[v.id] && st.cards[v.id].due <= now).sort((a, b) => st.cards[a.id].box - st.cards[b.id].box);
        const fresh = filtered.filter((v) => !st.cards[v.id]);
        list = [...due, ...fresh].slice(0, 30);
      } else if (mode === 'learning') list = filtered.filter((v) => st.cards[v.id] && st.cards[v.id].box < MASTERED_BOX);
      else list = filtered;
      const ids = list.map((v) => v.id);
      setDeck(doShuffle || mode !== 'due' ? shuffle(ids) : ids);
      setI(0);
      setFlip(false);
      setRated(0);
    },
    [filtered, mode],
  );

  useEffect(() => build(), [build]);

  const v = deck[i] ? VOCAB.find((x) => x.id === deck[i]) : undefined;
  const card = v ? s.cards[v.id] : undefined;

  const rate = useCallback(
    (known: boolean) => {
      if (!v) return;
      rateCard(v.id, known);
      setRated((n) => n + 1);
      setFlip(false);
      if (i + 1 >= deck.length) {
        update((d) => logEvent(d, 'cards', `Reviewed ${rated + 1} flashcard${rated ? 's' : ''}`));
      }
      setTimeout(() => setI((n) => n + 1), 120);
    },
    [v, i, deck.length, rated],
  );

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'SELECT') return;
      if (e.key === ' ') { e.preventDefault(); setFlip((f) => !f); }
      else if (flip && (e.key === '1' || e.key.toLowerCase() === 'l')) rate(false);
      else if (flip && (e.key === '2' || e.key.toLowerCase() === 'k')) rate(true);
      else if (e.key === 'ArrowRight') { setFlip(false); setI((n) => Math.min(deck.length, n + 1)); }
      else if (e.key === 'ArrowLeft') { setFlip(false); setI((n) => Math.max(0, n - 1)); }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [flip, rate, deck.length]);

  const stats = useMemo(() => {
    let m = 0, l = 0;
    filtered.forEach((x) => { const c = s.cards[x.id]; if (c) { if (c.box >= MASTERED_BOX) m++; else l++; } });
    return { m, l, n: filtered.length - m - l };
  }, [filtered, s.cards]);

  const front = (x: Vocab) => {
    const script = x.jp || x.kanji;
    if (dir === 'ej') return <div className="big en">{x.en}</div>;
    return <div className={`big ${script ? '' : 'romaji'}`} lang={script ? 'ja' : undefined}>{script || x.romaji}</div>;
  };
  const back = (x: Vocab) => (
    <>
      {dir === 'ej' ? (
        <>
          {(x.jp || x.kanji) && <div className="big" lang="ja">{x.jp || x.kanji}</div>}
          <div className="sub">{x.romaji}</div>
        </>
      ) : (
        <>
          {(x.jp || x.kanji) && <div className="sub">{x.romaji}</div>}
          <div className="meaning">{x.en}</div>
        </>
      )}
      {x.kanji && x.jp && <div className="small muted jp">{x.kanji}</div>}
      {x.masu && <div className="small muted" style={{ background: 'var(--card)' }}>~masu: <b>{x.masu}</b>{x.group ? ` · Group ${x.group}` : ''}</div>}
      {x.note && <div className="small" style={{ color: 'var(--amber)', background: 'var(--card)', padding: '0 6px' }}>{x.note}</div>}
    </>
  );

  return (
    <>
      <Header title="Vocabulary flashcards" sub="Recall the answer before you flip. Cards you mark “Still learning” come back sooner (spaced repetition)." />

      <div className="card">
        <div className="row" style={{ gap: 18, alignItems: 'flex-end' }}>
          <div className="field">
            <label>Lesson</label>
            <div className="chips">
              <button className={`chip ${lesson === 0 ? 'on' : ''}`} onClick={() => { setLesson(0); setTopic(''); }}>All</button>
              {LESSON_META.map((l) => (
                <button key={l.num} className={`chip ${lesson === l.num ? 'on' : ''}`} onClick={() => { setLesson(l.num); setTopic(''); }}>L{l.num}</button>
              ))}
            </div>
          </div>
          <div className="field" style={{ flex: '1 1 220px' }}>
            <label htmlFor="fc-topic">Topic</label>
            <select id="fc-topic" className="input" value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="">All topics</option>
              {TOPICS.filter((t) => (!lesson || t.lesson === lesson) && VOCAB.some((x) => x.topic === t.id)).map((t) => (
                <option key={t.id} value={t.id}>L{t.lesson} · {t.label}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="row mt" style={{ gap: 18 }}>
          <div className="field">
            <label>Deck</label>
            <Seg value={mode} onChange={setMode} items={[['due', 'Due & new'], ['learning', 'Still learning'], ['all', 'All cards']]} />
          </div>
          <div className="field">
            <label>Direction</label>
            <Seg value={dir} onChange={(d) => update((x) => { x.profile.dir = d; })} items={[['je', 'Japanese → English'], ['ej', 'English → Japanese']]} />
          </div>
          <div className="spacer" />
          <button className="btn" onClick={() => build(true)}><Shuffle size={16} /> Shuffle</button>
        </div>
        <div className="mt">
          <div className="row between small"><span className="muted">{TOPIC_BY_ID[topic]?.label ?? (lesson ? `Lesson ${lesson}` : 'All vocabulary')}</span><span className="num"><b>{stats.m}</b> mastered · {stats.l} learning · {stats.n} new</span></div>
          <div className="mt-s"><Bar value={(stats.m / Math.max(1, filtered.length)) * 100} thick label="Vocabulary mastery" /></div>
        </div>
      </div>

      <div className="mt-l">
        {!v ? (
          <div className="card" style={{ maxWidth: 640, margin: '0 auto' }}>
            {deck.length === 0 ? (
              <Empty icon={<Layers size={24} />} title={mode === 'learning' ? 'No cards in “Still learning”' : 'Nothing due right now'} action={<button className="btn soft" onClick={() => setMode('all')}><Repeat size={16} /> Study all cards</button>}>
                {mode === 'learning' ? 'Cards you mark “Still learning” collect here.' : 'All cards in this selection are scheduled for later. Come back soon, or review everything.'}
              </Empty>
            ) : (
              <Empty icon={<PartyPopper size={24} />} title="Deck complete!" action={<div className="row"><button className="btn primary" onClick={() => build(true)}><RotateCcw size={16} /> Go again</button><a className="btn" href="#practice">Practise with questions</a></div>}>
                You reviewed {rated} card{rated === 1 ? '' : 's'}. {stats.l ? `${stats.l} still learning — they'll come back soon.` : ''}
              </Empty>
            )}
          </div>
        ) : (
          <>
            <div className="row between small muted" style={{ maxWidth: 640, margin: '0 auto 10px' }}>
              <span>Card {i + 1} of {deck.length}</span>
              <span>{TOPIC_BY_ID[v.topic]?.label} · L{v.lesson}</span>
            </div>
            <div className="fc-stage">
              <div className={`fc ${flip ? 'flip' : ''}`} onClick={() => setFlip(!flip)} role="button" tabIndex={0} aria-label={flip ? 'Card back. Press space to flip.' : 'Card front. Press space to reveal.'}>
                <div className="fc-face">
                  <span className="corner badge">{dir === 'je' ? (hasScript(v.jp || v.kanji || '') ? 'Japanese' : 'Romaji') : 'English'}</span>
                  {card && <span className="corner2 badge green">Box {card.box}/5</span>}
                  {front(v)}
                  <span className="hint">Think of the answer, then tap or press Space to flip</span>
                </div>
                <div className="fc-face back">
                  {card && card.box >= MASTERED_BOX && <span className="corner2"><span className="stamp">覚</span></span>}
                  {back(v)}
                  <span className="hint">Did you remember it?</span>
                </div>
              </div>
            </div>
            <div className="fc-actions">
              <button className="btn lg danger" onClick={() => (flip ? rate(false) : setFlip(true))}>
                <RotateCcw size={18} /> Still learning <span className="kbd">1</span>
              </button>
              <button className="btn lg primary" onClick={() => (flip ? rate(true) : setFlip(true))}>
                <Check size={18} /> Known <span className="kbd" style={{ background: 'transparent', color: 'inherit' }}>2</span>
              </button>
            </div>
            <div className="fc-nav">
              <button className="btn ghost sm" onClick={() => { setFlip(false); setI(Math.max(0, i - 1)); }} disabled={i === 0}><ArrowLeft size={16} /> Previous</button>
              <span className="tiny faint">Space flip · ← → move · 1 / 2 rate</span>
              <button className="btn ghost sm" onClick={() => { setFlip(false); setI(i + 1); }}>Skip <ArrowRight size={16} /></button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
