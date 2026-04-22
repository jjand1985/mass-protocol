import { useState, useEffect, useCallback } from 'react';
import { supabase, supabaseConfigured } from '../lib/supabase';

function formatDate(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) +
    ' · ' +
    d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export default function JournalTab({ onError, refreshTrigger }) {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [noteDrafts, setNoteDrafts] = useState({});

  const fetchEntries = useCallback(async () => {
    if (!supabaseConfigured) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('workout_completions')
        .select('*')
        .order('completed_at', { ascending: false });
      if (error) throw error;
      setEntries(data ?? []);
    } catch (err) {
      onError('Failed to load journal entries.');
    } finally {
      setLoading(false);
    }
  }, [onError]);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries, refreshTrigger]);

  async function handleNoteBlur(id, notes) {
    try {
      const { error } = await supabase
        .from('workout_completions')
        .update({ notes })
        .eq('id', id);
      if (error) throw error;
    } catch {
      onError('Failed to save notes.');
    }
  }

  async function handleClearLog() {
    if (!window.confirm('Delete all workout entries? This cannot be undone.')) return;
    try {
      const { error } = await supabase
        .from('workout_completions')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000'); // delete all
      if (error) throw error;
      setEntries([]);
      setNoteDrafts({});
    } catch {
      onError('Failed to clear log.');
    }
  }

  if (!supabaseConfigured) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 20px', color: '#666' }}>
        <div style={{ fontSize: 28, marginBottom: 12 }}>☁️</div>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#888', marginBottom: 8 }}>Cloud sync not configured</div>
        <div style={{ fontSize: 12, lineHeight: 1.7 }}>
          Add your Supabase credentials to the <code style={{ background: '#1a1a25', padding: '1px 6px', borderRadius: 4 }}>.env</code> file to enable cloud sync.
        </div>
      </div>
    );
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div className="bebas" style={{ fontSize: 20, color: '#f0f0f8' }}>WORKOUT JOURNAL</div>
        {entries.length > 0 && (
          <button className="clear-log-btn" onClick={handleClearLog}>Clear Log</button>
        )}
      </div>

      {loading && <div className="spinner" />}

      {!loading && entries.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px 20px', color: '#444', fontSize: 13, lineHeight: 1.7 }}>
          No workouts logged yet.<br />Complete your first session to start your journal.
        </div>
      )}

      {!loading && entries.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {entries.map(entry => {
            const noteValue = noteDrafts[entry.id] !== undefined ? noteDrafts[entry.id] : (entry.notes ?? '');
            return (
              <div key={entry.id} className="journal-card">
                {/* Color accent bar */}
                <div style={{ height: 3, background: entry.day_color }} />
                <div style={{ padding: '14px 16px' }}>
                  {/* Date + label */}
                  <div style={{ fontSize: 10, color: '#555', marginBottom: 4 }}>{formatDate(entry.completed_at)}</div>
                  <div className="bebas" style={{ fontSize: 22, color: '#f0f0f8', lineHeight: 1 }}>{entry.day_label}</div>
                  <div style={{ fontSize: 11, color: '#666', marginBottom: 10 }}>{entry.day_subtitle}</div>

                  {/* Exercises */}
                  {Array.isArray(entry.exercises_completed) && entry.exercises_completed.length > 0 && (
                    <div style={{ marginBottom: 12 }}>
                      {entry.exercises_completed.map((ex, i) => (
                        <div key={i} style={{ fontSize: 11, color: '#888', padding: '3px 0', borderBottom: '1px solid #111', display: 'flex', gap: 8 }}>
                          <span style={{ color: entry.day_color }}>✓</span>
                          <span>{ex.name}</span>
                          <span style={{ color: '#555', marginLeft: 'auto' }}>{ex.sets}×{ex.reps} RPE{ex.rpe}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Notes */}
                  <textarea
                    className="journal-notes"
                    placeholder="Add notes, PRs, how you felt..."
                    value={noteValue}
                    onChange={e => setNoteDrafts(prev => ({ ...prev, [entry.id]: e.target.value }))}
                    onBlur={() => handleNoteBlur(entry.id, noteValue)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
