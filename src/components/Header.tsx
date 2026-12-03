import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Bell, CircleHelp, Layers, RotateCcw, Hourglass, Flame, BellOff, Moon, Sun } from 'lucide-react';
import { streak, useAppState } from '../lib/store';
import { examDaysLeft, vocabStats } from '../lib/metrics';
import { Modal } from './ui';

export function Header({ title, sub, children }: { title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  const s = useAppState();
  const [open, setOpen] = useState(false);
  const [help, setHelp] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = document.documentElement.dataset.theme;
    return savedTheme === 'dark' || (savedTheme !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener('mousedown', h);
    return () => window.removeEventListener('mousedown', h);
  }, [open]);

  const due = vocabStats(s).due;
  const mistakes = Object.keys(s.mistakes).length;
  const days = examDaysLeft(s);
  const st = streak(s);
  const items: { icon: ReactNode; text: string; href: string }[] = [];
  if (due > 0) items.push({ icon: <Layers size={17} />, text: `${due} flashcard${due > 1 ? 's are' : ' is'} due for review`, href: '#flashcards' });
  if (mistakes > 0) items.push({ icon: <RotateCcw size={17} />, text: `${mistakes} question${mistakes > 1 ? 's' : ''} waiting in Mistake Review`, href: '#mistakes' });
  if (days !== null && days >= 0) items.push({ icon: <Hourglass size={17} />, text: days === 0 ? 'Your final exam is today. You can do this.' : `${days} day${days > 1 ? 's' : ''} until your final exam`, href: '#plan' });
  if (days === null) items.push({ icon: <Hourglass size={17} />, text: 'Set your exam date to get a countdown and daily plan', href: '#preferences' });
  if (st > 0) items.push({ icon: <Flame size={17} />, text: `${st}-day study streak — keep it going`, href: '#progress' });
  const initial = (s.profile.name.trim()[0] || '学').toUpperCase();
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
    try {
      localStorage.setItem('nihongo-theme', nextTheme);
    } catch {
      // The current page still uses the selected theme when storage is unavailable.
    }
  };

  return (
    <div className="head">
      <div className="t">
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {children}
      <div className="head-actions">
        <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="icon-btn help" onClick={() => setHelp(true)} aria-label="Help">
          <CircleHelp size={20} />
        </button>
        <div ref={ref} style={{ position: 'relative' }}>
          <button className="icon-btn" onClick={() => setOpen(!open)} aria-label={`Notifications (${items.length})`} aria-expanded={open}>
            <Bell size={20} />
            {(due > 0 || mistakes > 0) && <span className="dotn" />}
          </button>
          {open && (
            <div className="pop" role="menu">
              {items.length === 0 ? (
                <div className="pi muted"><BellOff size={17} /> You're all caught up.</div>
              ) : (
                items.map((it, i) => (
                  <a key={i} href={it.href} onClick={() => setOpen(false)} role="menuitem">
                    {it.icon}
                    <span>{it.text}</span>
                  </a>
                ))
              )}
            </div>
          )}
        </div>
        <a className="avatar" href="#preferences" aria-label="Profile and settings" style={{ textDecoration: 'none' }}>
          <span className={initial === '学' ? 'jp' : ''}>{initial}</span>
        </a>
      </div>
      <Modal open={help} onClose={() => setHelp(false)} title="How to use this app">
        <div className="stack small" style={{ gap: 12 }}>
          <p><b>1. Learn.</b> Open <a href="#modules" onClick={() => setHelp(false)}>Study Modules</a> and read each lesson. Blur the romaji or English to test yourself, then mark the lesson complete.</p>
          <p><b>2. Memorize.</b> <a href="#flashcards" onClick={() => setHelp(false)}>Flashcards</a> use spaced repetition: words you mark “Still learning” come back sooner.</p>
          <p><b>3. Practise.</b> <a href="#practice" onClick={() => setHelp(false)}>Practice</a> has 9 question types with explanations. Questions you miss, and weak topics, come up more often.</p>
          <p><b>4. Test.</b> The <a href="#exam" onClick={() => setHelp(false)}>Mock Examination</a> is timed, covers every lesson, and shows a topic-by-topic breakdown.</p>
          <p><b>5. Fix.</b> Everything you get wrong goes to <a href="#mistakes" onClick={() => setHelp(false)}>Mistake Review</a> until you answer it correctly.</p>
          <p className="faint">Your progress saves automatically. Content comes only from your Lesson 7–12 slides. Where a slide looks inconsistent, it's marked as a “Source note”.</p>
        </div>
      </Modal>
    </div>
  );
}
