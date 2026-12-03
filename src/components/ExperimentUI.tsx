// File: src/components/ExperimentUI.tsx
import { useState } from 'react';
import { Menu, Play, ClipboardList, ChevronRight } from 'lucide-react';
import { useTelemetryStore } from '../store';

export function ExperimentUI() {
  const appPhase = useTelemetryStore(s => s.appPhase);
  const menuOpen = useTelemetryStore(s => s.menuOpen);
  const sessionComplete = useTelemetryStore(s => s.sessionComplete);
  const setSubjectAndStart = useTelemetryStore(s => s.setSubjectAndStart);
  const openMenu = useTelemetryStore(s => s.openMenu);
  const closeMenu = useTelemetryStore(s => s.closeMenu);
  const goToTraining = useTelemetryStore(s => s.goToTraining);
  const startSession = useTelemetryStore(s => s.startSession);
  const downloadCSV = useTelemetryStore(s => s.downloadCSV);
  const sessionRecords = useTelemetryStore(s => s.sessionRecords);

  const quickStart = useTelemetryStore(s => s.quickStart);
  const goHome = useTelemetryStore(s => s.goHome);
  const [confirmHome, setConfirmHome] = useState(false);

  const [idInput, setIdInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  // מסך הפתיחה: קודם בוחרים בין הרצה מיידית לבין ניסוי; רק בניסוי ממלאים פרטי נבדק.
  const [experimentMode, setExperimentMode] = useState(false);

  // ===== מסך פתיחה: בחירת מצב הרצה =====
  if (appPhase === 'registration' && !experimentMode) {
    return (
      <div className="absolute inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-auto">
        <div className="bg-black/70 border border-white/20 rounded-2xl p-2.5 w-[400px] font-sans text-white shadow-2xl" dir="ltr">
          <button
            onClick={() => quickStart()}
            className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/10 hover:bg-white/15 transition-colors text-left"
          >
            <span className="w-10 h-10 shrink-0 rounded-lg bg-white text-black flex items-center justify-center">
              <Play size={20} className="ml-0.5" />
            </span>
            <span className="flex-1">
              <span className="block font-semibold">Start now</span>
              <span className="block text-xs text-white/60">Jump into session 1</span>
            </span>
            <ChevronRight size={18} className="text-white/60" />
          </button>
          <div className="h-px bg-white/10 mx-4 my-1.5" />
          <button
            onClick={() => setExperimentMode(true)}
            className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-white/10 transition-colors text-left"
          >
            <span className="w-10 h-10 shrink-0 rounded-lg border border-white/40 flex items-center justify-center">
              <ClipboardList size={20} />
            </span>
            <span className="flex-1">
              <span className="block font-semibold">I'm running an experiment</span>
              <span className="block text-xs text-white/60">Subject name and number, then training</span>
            </span>
            <ChevronRight size={18} className="text-white/60" />
          </button>
        </div>
      </div>
    );
  }

  // ===== מסך רישום נבדק (כרטיס ממורכז) =====
  if (appPhase === 'registration') {
    return (
      <div className="absolute inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-auto">
        <div className="bg-black/70 border border-white/20 rounded-xl p-8 w-96 font-sans text-white shadow-2xl" dir="ltr">

          <label className="block text-sm text-white/80 mb-1">Full Name</label>
          <input
            value={nameInput}
            onChange={e => setNameInput(e.target.value)}
            className="w-full mb-6 px-3 py-2 bg-black/50 border border-white/30 rounded text-white outline-none focus:border-white/60"
          />

          <label className="block text-sm text-white/80 mb-1">Subject Number</label>
          <input
            value={idInput}
            onChange={e => setIdInput(e.target.value)}
            className="w-full mb-4 px-3 py-2 bg-black/50 border border-white/30 rounded text-white outline-none focus:border-white/60"
          />

          <button
            onClick={() => { if (idInput.trim()) setSubjectAndStart(idInput.trim(), nameInput.trim()); }}
            disabled={!idInput.trim()}
            className="w-full py-2 rounded bg-white text-black font-bold disabled:bg-white/30 disabled:text-white/50 transition-colors"
          >
            Continue
          </button>
          <button
            onClick={() => setExperimentMode(false)}
            className="w-full mt-3 text-sm text-white/60 hover:text-white transition-colors"
          >
            ‹ Back
          </button>
        </div>
      </div>
    );
  }

  // ===== לוח כפתורים בפינה ימנית-תחתונה =====
  return (
    <div className="absolute bottom-6 right-6 z-[100] pointer-events-auto font-sans" dir="ltr">
      {(appPhase === 'training' || appPhase === 'session') && (
        <>
          {/* הכפתור — מוצג תמיד */}
          <button
            onClick={() => (menuOpen ? closeMenu() : openMenu())}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-black/70 border border-white/30 text-white hover:bg-black/90 transition-colors backdrop-blur-md shadow-xl"
            title="Menu"
          >
            {sessionComplete ? <span className="text-sm font-bold">Next ›</span> : <Menu size={18} />}
          </button>

          {/* התפריט — מופיע לצד הכפתור רק כשהוא פתוח */}
          {menuOpen && (
            <div className="absolute bottom-0 right-12 bg-black/80 border border-white/20 rounded-lg p-2 w-40 text-white shadow-xl backdrop-blur-md">
              <div className="flex flex-col gap-2">
                <button onClick={() => goToTraining()} className="w-full py-1 rounded border border-white/30 hover:bg-white/10 transition-colors text-xs">
                  Training
                </button>
                {[1, 2, 3, 4, 5, 6].map(n => (
                  <button key={n} onClick={() => startSession(n)} className="w-full py-1 rounded border border-white/30 hover:bg-white/10 transition-colors text-xs">
                    Session {n}
                  </button>
                ))}
                <button onClick={() => downloadCSV()} className="w-full py-1 mt-1 rounded bg-white text-black font-bold hover:bg-white/80 transition-colors text-xs">
                  Finish &amp; Download ({sessionRecords.length})
                </button>
                <button onClick={() => { closeMenu(); setConfirmHome(true); }} className="w-full py-1 rounded border border-white/30 hover:bg-white/10 transition-colors text-xs">
                  Back to home page
                </button>

              </div>
            </div>
          )}
        </>
      )}

      {/* אישור חזרה למסך הפתיחה — הנתונים שלא הורדו נמחקים */}
      {confirmHome && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-black/80 border border-white/20 rounded-xl p-6 w-96 text-white shadow-2xl">
            <div className="font-bold mb-2">Back to home page?</div>
            <p className="text-sm text-white/70 mb-5">
              The current run will end, and any data you haven't downloaded will be lost.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmHome(false)}
                className="flex-1 py-2 rounded border border-white/30 hover:bg-white/10 transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setConfirmHome(false);
                  setExperimentMode(false);
                  setIdInput('');
                  setNameInput('');
                  goHome();
                }}
                className="flex-1 py-2 rounded bg-white text-black font-bold hover:bg-white/80 transition-colors text-sm"
              >
                Go to home page
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}