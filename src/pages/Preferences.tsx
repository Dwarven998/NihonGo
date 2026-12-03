import { useState } from 'react';
import { Copy, Trash2, Upload } from 'lucide-react';
import { Header } from '../components/Header';
import { Modal, Seg, toast } from '../components/ui';
import { getState, replaceState, resetAll, storageWorks, update, useAppState, useSyncStatus, type State } from '../lib/store';
import { todayKey } from '../lib/text';

const SYNC_TEXT = { local: 'Saved in this browser', connecting: 'Connecting…', synced: 'Synced to your account', saving: 'Saving…', error: 'Sync failed — saved in this browser' };

export default function Preferences() {
  const s = useAppState();
  const sync = useSyncStatus();
  const [confirm, setConfirm] = useState(false);
  const [imp, setImp] = useState('');
  const p = s.profile;
  const set = <K extends keyof State['profile']>(k: K, v: State['profile'][K]) => update((d) => { d.profile[k] = v; });

  return (
    <>
      <Header title="Settings" sub="Your profile, exam details and saved progress." />
      <div className="grid g2" style={{ alignItems: 'start' }}>
        <div className="card pad-lg stack" style={{ gap: 18 }}>
          <h2>Profile & exam</h2>
          <div className="field"><label htmlFor="nm">Your name</label><input id="nm" className="input" value={p.name} onChange={(e) => set('name', e.target.value)} placeholder="Used in the dashboard greeting" /></div>
          <div className="field"><label htmlFor="dt">Final exam date</label><input id="dt" type="date" className="input" value={p.examDate} min={todayKey()} onChange={(e) => set('examDate', e.target.value)} /></div>
          <div className="field"><label>Mock exam length</label><Seg value={p.examMinutes} onChange={(v) => set('examMinutes', v)} items={[[20, '20 min'], [30, '30 min'], [45, '45 min'], [60, '60 min'], [90, '90 min']]} /></div>
          <div className="field"><label>Mock exam questions</label><Seg value={p.examCount} onChange={(v) => set('examCount', v)} items={[[20, '20'], [30, '30'], [40, '40'], [50, '50'], [60, '60']]} /></div>
          <div className="field"><label>Daily flashcard goal</label><Seg value={p.dailyGoal} onChange={(v) => set('dailyGoal', v)} items={[[15, '15'], [30, '30'], [50, '50'], [80, '80']]} /></div>
          <div className="field"><label>Default flashcard direction</label><Seg value={p.dir} onChange={(v) => set('dir', v)} items={[['je', 'Japanese → English'], ['ej', 'English → Japanese']]} /></div>
        </div>
        <div className="stack">
          <div className="card pad-lg">
            <h2>Saved progress</h2>
            <p className="small muted">{SYNC_TEXT[sync]}{!storageWorks() && ' · This browser blocked storage, so progress lasts only until you close the page.'}</p>
            <div className="row">
              <button className="btn" onClick={async () => { try { await navigator.clipboard.writeText(JSON.stringify(getState())); toast('Progress copied — paste it somewhere safe'); } catch { toast('Copy was blocked by the browser'); } }}><Copy size={16} /> Copy backup</button>
            </div>
            <div className="field mt">
              <label htmlFor="imp">Restore a backup</label>
              <textarea id="imp" className="input" rows={3} value={imp} onChange={(e) => setImp(e.target.value)} placeholder="Paste a copied backup here" />
              <button className="btn sm" style={{ alignSelf: 'flex-start' }} disabled={!imp.trim()} onClick={() => { try { const x = JSON.parse(imp); if (x?.v !== 1) throw 0; replaceState({ ...x, updatedAt: Date.now() }); setImp(''); toast('Backup restored'); } catch { toast('That is not a valid backup'); } }}><Upload size={15} /> Restore</button>
            </div>
          </div>
          <div className="card pad-lg">
            <h2>Reset</h2>
            <p className="small muted">Erase all progress: completed lessons, flashcards, quiz history, mistakes and exams.</p>
            <button className="btn danger" onClick={() => setConfirm(true)}><Trash2 size={16} /> Reset all progress</button>
          </div>
          <div className="card pad-lg small muted">
            <b style={{ color: 'var(--ink)' }}>About the content</b>
            <p>All lessons, vocabulary and questions come from your Lesson 7–12 slides (Prof. Jinky R. Delantar). Places where a slide looked inconsistent are marked “Source note” in the lessons.</p>
          </div>
        </div>
      </div>
      <Modal open={confirm} onClose={() => setConfirm(false)} title="Reset all progress?" actions={<><button className="btn" onClick={() => setConfirm(false)}>Cancel</button><button className="btn danger" onClick={() => { resetAll(); setConfirm(false); toast('Progress reset'); }}>Yes, erase everything</button></>}>
        <p className="small">This can't be undone. Copy a backup first if you might want it back.</p>
      </Modal>
    </>
  );
}
