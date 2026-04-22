/*
 * DEPLOYMENT STEPS
 * ----------------
 * 1. Run: npm install
 * 2. Create a Supabase project at supabase.com (free tier)
 * 3. Run the SQL in supabase/schema.sql in the Supabase SQL editor
 * 4. Copy your project URL and anon key from Supabase Settings > API
 * 5. Create a .env file with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY filled in
 * 6. Push to GitHub
 * 7. Connect repo to Netlify
 * 8. In Netlify: Site Settings > Environment Variables — add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
 * 9. Trigger a deploy
 */

import { useState, useEffect, useCallback } from 'react';
import { supabase, supabaseConfigured } from './lib/supabase';
import { days, principles, nutrition, schedule } from './data/trainingData';

import Header from './components/Header';
import DaySelector from './components/DaySelector';
import ExerciseCard from './components/ExerciseCard';
import ScienceTab from './components/ScienceTab';
import NutritionTab from './components/NutritionTab';
import ScheduleTab from './components/ScheduleTab';
import JournalTab from './components/JournalTab';
import BottomNav from './components/BottomNav';

export default function App() {
  const [activeTab, setActiveTab] = useState('training');
  const [activeDay, setActiveDay] = useState(0);
  const [expandedEx, setExpandedEx] = useState(null);

  // { [dayIndex]: Set<exerciseIndex> }
  const [completedExercises, setCompletedExercises] = useState({});

  const [banner, setBanner] = useState(null); // { label, color }
  const [toast, setToast] = useState(null);   // error string
  const [journalRefresh, setJournalRefresh] = useState(0);

  const current = days[activeDay];

  // ── Error toast ──────────────────────────────────────────────────────────
  const showError = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  }, []);

  // ── Exercise check/uncheck ────────────────────────────────────────────────
  function handleCheck(dayIndex, exIndex) {
    setCompletedExercises(prev => {
      const set = new Set(prev[dayIndex] ?? []);
      if (set.has(exIndex)) {
        set.delete(exIndex);
      } else {
        set.add(exIndex);
      }
      return { ...prev, [dayIndex]: set };
    });
  }

  // ── Complete workout ──────────────────────────────────────────────────────
  async function completeWorkout(dayIndex) {
    const day = days[dayIndex];
    const checkedIndices = completedExercises[dayIndex] ?? new Set();

    const exercisesCompleted = [...checkedIndices].map(i => ({
      name: day.exercises[i].name,
      sets: day.exercises[i].sets,
      reps: day.exercises[i].reps,
      rpe:  day.exercises[i].rpe,
    }));

    const entry = {
      day_index:           dayIndex,
      day_label:           day.label,
      day_subtitle:        day.subtitle,
      day_color:           day.color,
      exercises_completed: exercisesCompleted,
      notes:               '',
    };

    if (supabaseConfigured) {
      try {
        const { error } = await supabase.from('workout_completions').insert(entry);
        if (error) throw error;
      } catch {
        showError('Failed to save workout. Check your Supabase connection.');
        return;
      }
    }

    // Show completion banner
    setBanner({ label: `${day.day} — ${day.label} COMPLETE ✓`, color: day.color });
    setTimeout(() => setBanner(null), 3000);

    // Clear checked exercises for this day
    setCompletedExercises(prev => {
      const next = { ...prev };
      delete next[dayIndex];
      return next;
    });

    // Refresh journal
    setJournalRefresh(n => n + 1);
  }

  // ── Day selection resets expanded card ───────────────────────────────────
  function handleSelectDay(i) {
    setActiveDay(i);
    setExpandedEx(null);
  }

  const checkedForDay = completedExercises[activeDay] ?? new Set();
  const hasAnyChecked = checkedForDay.size > 0;

  return (
    <div style={{ minHeight: '100dvh', background: '#0a0a0f', color: '#e8e8f0', fontFamily: "'DM Sans', sans-serif", paddingBottom: 80 }}>

      {/* Error toast */}
      {toast && <div className="toast">{toast}</div>}

      {/* Completion banner */}
      {banner && (
        <div className="completion-banner" style={{ background: banner.color }}>
          {banner.label}
        </div>
      )}

      <Header />

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '24px 16px' }}>

        {/* ── TRAINING TAB ── */}
        {activeTab === 'training' && (
          <>
            <DaySelector days={days} activeDay={activeDay} onSelectDay={handleSelectDay} />

            {/* Day summary card */}
            <div style={{ background: '#0f0f18', border: `1px solid ${current.color}30`, borderRadius: 14, padding: '20px', marginBottom: 14, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: -30, right: -30, width: 150, height: 150, background: `radial-gradient(circle,${current.color}18 0%,transparent 70%)`, pointerEvents: 'none' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <div style={{ fontSize: 10, color: current.color, fontWeight: 600, letterSpacing: '0.12em', marginBottom: 4 }}>{current.day}</div>
                  <div className="bebas" style={{ fontSize: 30, color: '#f0f0f8', lineHeight: 1 }}>{current.label}</div>
                  <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>{current.subtitle}</div>
                </div>
                <span style={{ fontSize: 10, fontWeight: 500, padding: '4px 10px', borderRadius: 4, background: `${current.color}20`, color: current.color, border: `1px solid ${current.color}40` }}>{current.focus}</span>
              </div>
            </div>

            {/* Exercise list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {current.exercises.map((ex, i) => (
                <ExerciseCard
                  key={i}
                  ex={ex}
                  index={i}
                  color={current.color}
                  isOpen={expandedEx === i}
                  isCompleted={checkedForDay.has(i)}
                  onToggle={idx => setExpandedEx(expandedEx === idx ? null : idx)}
                  onCheck={idx => handleCheck(activeDay, idx)}
                />
              ))}
            </div>

            {/* Mark Workout Complete button */}
            <button
              className="mark-complete-btn"
              disabled={!hasAnyChecked}
              style={hasAnyChecked ? { background: current.color, color: '#0a0a0f' } : {}}
              onClick={() => completeWorkout(activeDay)}
            >
              {supabaseConfigured ? 'MARK WORKOUT COMPLETE & SAVE' : 'MARK WORKOUT COMPLETE'}
            </button>

            {!supabaseConfigured && (
              <div style={{ marginTop: 10, fontSize: 11, color: '#555', textAlign: 'center', lineHeight: 1.6 }}>
                Add your Supabase credentials to the <code style={{ background: '#1a1a25', padding: '1px 5px', borderRadius: 3 }}>.env</code> file to enable cloud sync.
              </div>
            )}
          </>
        )}

        {/* ── SCIENCE TAB ── */}
        {activeTab === 'science' && <ScienceTab principles={principles} />}

        {/* ── NUTRITION TAB ── */}
        {activeTab === 'nutrition' && <NutritionTab nutrition={nutrition} />}

        {/* ── SCHEDULE TAB ── */}
        {activeTab === 'schedule' && <ScheduleTab schedule={schedule} />}

        {/* ── JOURNAL TAB ── */}
        {activeTab === 'journal' && (
          <JournalTab onError={showError} refreshTrigger={journalRefresh} />
        )}
      </div>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
