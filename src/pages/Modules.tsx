import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CircleCheck, Circle, Eye, EyeOff, PencilLine, Layers, Sparkles, BookmarkCheck } from 'lucide-react';
import { Header } from '../components/Header';
import { Bar, JP, Note } from '../components/ui';
import { LESSONS, type Block, type Lesson } from '../data/lessons';
import { LESSON_META } from '../data/topics';
import { VOCAB } from '../data/vocab';
import { markSectionRead, toggleComplete, useAppState } from '../lib/store';
import { lessonQuizStats, sectionsRead, vocabStats } from '../lib/metrics';

export default function Modules() {
  const s = useAppState();
  return (
    <>
      <Header title="Study Modules" sub="Six lessons, organized exactly as your slides. Read, test yourself, then mark each lesson complete." />
      <div className="grid g3">
        {LESSON_META.map((l) => {
          const vs = vocabStats(s, l.num);
          const qs = lessonQuizStats(s, l.num);
          const rd = sectionsRead(s, l.num);
          const done = !!s.completed[l.num];
          return (
            <a key={l.num} href={`#lesson-${l.num}`} className="card module-card">
              <div className="row between" style={{ alignItems: 'flex-start' }}>
                <span className="jpbig">{l.jp}</span>
                {done ? <span className="badge green"><Check size={13} /> Completed</span> : rd.n > 0 ? <span className="badge amber">In progress</span> : <span className="badge">Not started</span>}
              </div>
              <div>
                <div className="tiny faint">Lesson {l.num}</div>
                <h3 style={{ marginTop: 2 }}>{l.title}</h3>
                <p className="small muted mt-s">{l.short}</p>
              </div>
              <div className="stack" style={{ gap: 6, marginTop: 'auto' }}>
                <div className="row between tiny muted"><span>Sections read</span><span className="num">{rd.n}/{rd.total}</span></div>
                <Bar value={(rd.n / rd.total) * 100} />
                <div className="row tiny muted" style={{ gap: 14 }}>
                  <span>Vocab {vs.mastered}/{vs.total} mastered</span>
                  <span>Quiz {qs.acc === null ? '—' : `${Math.round(qs.acc * 100)}%`}</span>
                </div>
              </div>
            </a>
          );
        })}
      </div>

      <div className="sec-title"><h2>Source notes</h2></div>
      <div className="card">
        <p className="small muted">Places where the slides look inconsistent. The app uses the corrected form shown here, and the original wording is noted where it appears in each lesson.</p>
        <ul className="keypoints mt">
          {FLAGS.map((f, i) => (
            <li key={i}><BookmarkCheck size={16} color="var(--amber)" /><span className="small">{f}</span></li>
          ))}
        </ul>
      </div>
    </>
  );
}

const FLAGS = [
  'L7.1 — "That is a book": the kana is printed as これ, but the romaji is "Sore wa hon desu". Using それ.',
  'L7.2 — "Dono sumaho ga atarashii desu ka": the kana leaves out the final か. Including it.',
  'L7.3 — "Soko wa kyoushitsu desu": the kana is misspelled きょうしす. Using きょうしつ.',
  'L7 Exercise #19 #7 — the English reads "Is that is a computer…". Using "Is that a computer over there?"',
  'L8 complete dates — October 12, 2014 is read as "… juu gatsu nijuuni nichi", but nijuuni nichi is the 22nd. The 12th is "juuni nichi".',
  'L8 — the slide gives the order Year→Month→Date, but the birthday sentence and Exercise #22 put month and date first, then year. Both orders are accepted.',
  'L12 vocabulary — the English for "rainen" repeats "rainen". Using "next year" (the same pattern as raishuu / raigetsu).',
  'L12.1 — "Kanojo wa kyou yasumimasu": the kana leaves out きょう. Including it.',
  'L12 Exercise #26 #9 — "the other day" is given as ototoi, which literally means "the day before yesterday". Kept as in the slide.',
  'kiru appears twice: "to cut" (L10, a Group 1 exception → kirimasu) and "to wear" (L11 → kimasu). They are different verbs.',
  'Lesson 8 and Lesson 9 give romaji only (plus kanji for calendar terms), so no kana is added for those items.',
];

export function LessonPage({ num, section }: { num: number; section?: string }) {
  const s = useAppState();
  const L = LESSONS.find((l) => l.num === num);
  const meta = LESSON_META.find((l) => l.num === num);
  const [active, setActive] = useState(section ?? L?.sections[0].id);
  const [hideR, setHideR] = useState(false);
  const [hideEn, setHideEn] = useState(false);

  useEffect(() => {
    if (section) {
      const el = document.getElementById(section);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      setActive(section);
    }
  }, [section]);

  // track which section is on screen and mark sections as read when they are viewed
  useEffect(() => {
    if (!L) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(e.target.id);
            markSectionRead(e.target.id, num);
          }
        }
      },
      { rootMargin: '-20% 0px -60% 0px' },
    );
    L.sections.forEach((x) => {
      const el = document.getElementById(x.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [L, num]);

  if (!L || !meta) return <p>Lesson not found.</p>;
  const done = !!s.completed[num];
  const idx = LESSON_META.findIndex((l) => l.num === num);
  const prev = LESSON_META[idx - 1];
  const next = LESSON_META[idx + 1];

  return (
    <>
      <a href="#modules" className="btn ghost sm" style={{ marginBottom: 10 }}><ArrowLeft size={16} /> All modules</a>
      <Header title={<>Lesson {num}: {meta.title} <JP className="faint" >{meta.jp}</JP></>} sub={meta.short} />

      <div className="lesson-layout">
        <nav className="toc" aria-label="Lesson sections">
          {L.sections.map((x) => (
            <a key={x.id} href={`#${x.id}`} className={active === x.id ? 'on' : ''}>
              {s.read[x.id] ? <CircleCheck size={15} color="var(--sage)" /> : <Circle size={15} />}
              <span>{x.title}</span>
            </a>
          ))}
          <a href="#keypoints" onClick={(e) => { e.preventDefault(); document.getElementById('keypoints')?.scrollIntoView({ behavior: 'smooth' }); }}>
            <Sparkles size={15} /> <span>Key points</span>
          </a>
        </nav>

        <div className={`${hideR ? 'hide-r' : ''} ${hideEn ? 'hide-en' : ''}`} onClick={(e) => {
          const t = e.target as HTMLElement;
          if ((hideR && t.matches('.r')) || (hideEn && t.matches('.en, td.e'))) t.classList.toggle('revealed');
        }}>
          <div className="card flat row" style={{ padding: '12px 16px', marginBottom: 16 }}>
            <span className="small muted">Self-test mode:</span>
            <button className={`chip ${hideR ? 'on' : ''}`} onClick={() => setHideR(!hideR)}>{hideR ? <EyeOff size={14} /> : <Eye size={14} />} Hide romaji</button>
            <button className={`chip ${hideEn ? 'on' : ''}`} onClick={() => setHideEn(!hideEn)}>{hideEn ? <EyeOff size={14} /> : <Eye size={14} />} Hide English</button>
            {(hideR || hideEn) && <span className="tiny faint">Tap a blurred answer to reveal it.</span>}
          </div>

          {L.sections.map((x) => (
            <section key={x.id} id={x.id} className="card pad-lg lesson-sec">
              <h2>{x.title}</h2>
              {x.blocks.map((b, i) => <BlockView key={i} b={b} />)}
            </section>
          ))}

          <section id="keypoints" className="card pad-lg lesson-sec" style={{ background: 'var(--sage-softer)' }}>
            <h2>Key points to remember</h2>
            <ul className="keypoints mt">
              {L.keyPoints.map((k, i) => <li key={i}><Check size={16} /><span>{k}</span></li>)}
            </ul>
            <div className="row mt-l">
              <button className={`btn ${done ? 'soft' : 'primary'}`} onClick={() => toggleComplete(num, meta.title)}>
                {done ? <><CircleCheck size={18} /> Completed — tap to undo</> : <><Check size={18} /> Mark lesson as completed</>}
              </button>
              <a className="btn" href={`#practice-lesson${num}`}><PencilLine size={17} /> Practise Lesson {num}</a>
              <a className="btn" href="#flashcards"><Layers size={17} /> Flashcards</a>
            </div>
          </section>

          <div className="row between mt">
            {prev ? <a className="btn ghost" href={`#lesson-${prev.num}`}><ArrowLeft size={16} /> Lesson {prev.num}</a> : <span />}
            {next && <a className="btn ghost" href={`#lesson-${next.num}`}>Lesson {next.num} <ArrowRight size={16} /></a>}
          </div>
        </div>
      </div>
    </>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.k) {
    case 'p':
      return <p>{b.text}</p>;
    case 'pattern':
      return (
        <div className="pattern">
          {b.title && <div className="lbl">{b.title}</div>}
          {b.lines.map((l, i) => <code key={i} className={/[぀-ヿ]/.test(l) ? 'jp' : ''}>{l}</code>)}
        </div>
      );
    case 'note':
      return <Note tone={b.tone}>{b.text}</Note>;
    case 'ex':
      return (
        <div className="exs">
          {b.title && <div className="h">{b.title}</div>}
          {b.items.map((e, i) => (
            <div key={i} className="ex">
              {e.jp && <span className="jp" lang="ja">{e.jp}</span>}
              <span className="r">{e.r}</span>
              <span className="en">{e.en}</span>
              {e.note && <span className="fl"><BookmarkCheck size={13} /> {e.note}</span>}
            </div>
          ))}
        </div>
      );
    case 'table':
      return (
        <div className="tbl">
          {b.title && <div className="cap">{b.title}</div>}
          <div className="scroll">
            <table>
              <thead><tr>{b.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i}>{r.map((c, j) => <td key={j} className={/[぀-ヿ一-龯]/.test(c) ? 'jp' : ''}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case 'vocab':
      return <VocabTable topic={b.topic} title={b.title} showGroup={b.showGroup} />;
    case 'distance':
      return (
        <div className="distance">
          {[['こ', 'Ko~', 'near the speaker'], ['そ', 'So~', 'near the listener'], ['あ', 'A~', 'far from both'], ['ど', 'Do~', 'question']].map(([k, r, e]) => (
            <div key={r}><div className="jp">{k}</div><b>{r}</b><div className="small muted">{e}</div></div>
          ))}
        </div>
      );
  }
}

function VocabTable({ topic, title, showGroup }: { topic: string; title?: string; showGroup?: boolean }) {
  const list = useMemo(() => VOCAB.filter((v) => v.topic === topic), [topic]);
  const hasJp = list.some((v) => v.jp);
  const hasKanji = list.some((v) => v.kanji);
  const hasNote = list.some((v) => v.note);
  const groups = showGroup ? [1, 2, 3] : [0];
  return (
    <>
      {groups.map((g) => {
        const rows = showGroup ? list.filter((v) => v.group === g) : list;
        return (
          <div className="tbl" key={g}>
            {(title || showGroup) && <div className="cap">{showGroup ? ['', 'Group 1 — -u verbs', 'Group 2 — -ru verbs', 'Group 3 — irregular verbs'][g] : title}</div>}
            <div className="scroll">
              <table className="vt">
                <thead>
                  <tr>
                    {hasJp && <th>Japanese</th>}
                    {hasKanji && <th>Kanji</th>}
                    <th>Romaji</th>
                    <th>English</th>
                    {showGroup && <th>~masu form</th>}
                    {hasNote && !showGroup && <th>Note</th>}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((v) => (
                    <tr key={v.id}>
                      {hasJp && <td className="j" lang="ja">{v.jp}</td>}
                      {hasKanji && <td className="j" lang="ja">{v.kanji ?? ''}</td>}
                      <td className="r">{v.romaji}</td>
                      <td className="e">{v.en}{showGroup && v.note ? <div className="tiny" style={{ color: 'var(--red)' }}>{v.note}</div> : null}</td>
                      {showGroup && <td className="r">{v.masu}</td>}
                      {hasNote && !showGroup && <td className="n">{v.note ?? ''}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </>
  );
}

export type { Lesson };
