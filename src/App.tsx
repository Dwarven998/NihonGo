import { useEffect, useState } from 'react';
import {
  LayoutDashboard, BookOpen, CalendarRange, Layers, Languages, PencilLine, FileCheck2, RotateCcw, ChartNoAxesCombined, Settings, Menu, X,
} from 'lucide-react';
import { LogoMark } from './components/art';
import { ToastHost } from './components/ui';
import { useAppState } from './lib/store';
import { vocabStats } from './lib/metrics';
import Dashboard from './pages/Dashboard';
import Modules, { LessonPage } from './pages/Modules';
import StudyPlan from './pages/StudyPlan';
import Flashcards from './pages/Flashcards';
import ScriptPractice from './pages/ScriptPractice';
import Practice from './pages/Practice';
import Exam from './pages/Exam';
import Mistakes from './pages/Mistakes';
import Progress from './pages/Progress';
import Preferences from './pages/Preferences';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'modules', label: 'Study Modules', icon: BookOpen },
  { id: 'plan', label: 'Study Plan', icon: CalendarRange },
  { id: 'flashcards', label: 'Vocabulary / Flashcards', icon: Layers },
  { id: 'script', label: 'Kana & Kanji', icon: Languages },
  { id: 'practice', label: 'Practice', icon: PencilLine },
  { id: 'exam', label: 'Mock Examination', icon: FileCheck2 },
  { id: 'mistakes', label: 'Mistake Review', icon: RotateCcw },
  { id: 'progress', label: 'Progress', icon: ChartNoAxesCombined },
];

function readHash() {
  return decodeURIComponent(location.hash.replace(/^#/, '')) || 'dashboard';
}

export default function App() {
  const [route, setRoute] = useState(readHash());
  const [menu, setMenu] = useState(false);
  const s = useAppState();

  useEffect(() => {
    const h = () => {
      setRoute(readHash());
      setMenu(false);
    };
    window.addEventListener('hashchange', h);
    return () => window.removeEventListener('hashchange', h);
  }, []);

  // Section anchors like #l8-2 open the lesson and scroll to the section.
  const sec = /^l(\d+)-[a-z0-9]+$/.exec(route);
  const lessonNum = /^lesson-(\d+)$/.exec(route)?.[1] ?? sec?.[1];
  const base = lessonNum ? 'modules' : route.startsWith('practice') ? 'practice' : route;

  useEffect(() => {
    if (!sec) window.scrollTo({ top: 0 });
  }, [route]); // eslint-disable-line react-hooks/exhaustive-deps

  const mistakes = Object.keys(s.mistakes).length;
  const due = vocabStats(s).due;

  let page;
  if (lessonNum) page = <LessonPage num={Number(lessonNum)} section={sec ? route : undefined} />;
  else if (route === 'modules') page = <Modules />;
  else if (route === 'plan') page = <StudyPlan />;
  else if (route === 'flashcards') page = <Flashcards />;
  else if (route === 'script') page = <ScriptPractice />;
  else if (route.startsWith('practice')) page = <Practice key={route} initialTopic={route.slice(9) || undefined} />;
  else if (route === 'exam') page = <Exam />;
  else if (route === 'mistakes') page = <Mistakes />;
  else if (route === 'progress') page = <Progress />;
  else if (route === 'preferences') page = <Preferences />;
  else page = <Dashboard />;

  return (
    <div className="shell">
      <div className="topbar">
        <button className="icon-btn" onClick={() => setMenu(true)} aria-label="Open menu">
          <Menu size={20} />
        </button>
        <LogoMark />
        <b>Nihongo Final</b>
      </div>
      {menu && <div className="scrim" onClick={() => setMenu(false)} />}
      <aside className={`side ${menu ? 'open' : ''}`} aria-label="Main navigation">
        <div className="brand">
          <LogoMark />
          <div>
            <b>Nihongo Final</b>
            <span className="jp">日本語・期末試験</span>
          </div>
          {menu && (
            <button className="icon-btn" style={{ marginLeft: 'auto', width: 38, height: 38 }} onClick={() => setMenu(false)} aria-label="Close menu">
              <X size={18} />
            </button>
          )}
        </div>
        <nav className="nav">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={base === n.id ? 'on' : ''} aria-current={base === n.id ? 'page' : undefined}>
              <n.icon size={19} strokeWidth={1.8} />
              {n.label}
              {n.id === 'mistakes' && mistakes > 0 && <span className="count">{mistakes}</span>}
              {n.id === 'flashcards' && due > 0 && <span className="count" style={{ background: 'var(--sage-soft)', color: 'var(--sage-strong)' }}>{due}</span>}
            </a>
          ))}
          <div className="nav-label">Account</div>
          <a href="#preferences" className={base === 'preferences' ? 'on' : ''}>
            <Settings size={19} strokeWidth={1.8} /> Settings
          </a>
        </nav>
        <div className="side-foot tiny faint">
          Lessons 7–12 · Prof. Jinky R. Delantar
          <br />
          Content from your class slides.
        </div>
      </aside>
      <main className="main">{page}</main>
      <ToastHost />
    </div>
  );
}
