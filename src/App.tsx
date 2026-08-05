import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ScoreButton } from './components/ScoreButton';
import { StatsPanel } from './components/StatsPanel';
import { HistoryModal } from './components/HistoryModal';
import { SettingsModal } from './components/SettingsModal';
import { Counter, Settings, FloatingText, HistoryEntry } from './types';
import { playTapSound, playGoalReachedSound, triggerHaptic } from './utils/audio';

const STORAGE_KEY_COUNTERS = 'app_score_counters_v1';
const STORAGE_KEY_ACTIVE_ID = 'app_score_active_id_v1';
const STORAGE_KEY_SETTINGS = 'app_score_settings_v1';

const DEFAULT_SETTINGS: Settings = {
  soundEnabled: true,
  vibrationEnabled: true,
  confirmReset: true,
  darkMode: true,
  autoSave: true,
};

const DEFAULT_COUNTER: Counter = {
  id: 'default-1',
  name: 'Mon Compteur',
  count: 0,
  step: 1,
  targetGoal: null,
  color: 'indigo',
  history: [],
  createdAt: Date.now(),
};

export default function App() {
  // LocalStorage initialization
  const [counters, setCounters] = useState<Counter[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_COUNTERS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to load counters:', e);
    }
    return [DEFAULT_COUNTER];
  });

  const [activeCounterId, setActiveCounterId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ACTIVE_ID);
      if (saved && counters.some((c) => c.id === saved)) return saved;
    } catch (e) {
      console.warn('Failed to load active id:', e);
    }
    return counters[0]?.id || DEFAULT_COUNTER.id;
  });

  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (saved) return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    } catch (e) {
      console.warn('Failed to load settings:', e);
    }
    return DEFAULT_SETTINGS;
  });

  // UI state
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Active counter object
  const activeCounter = counters.find((c) => c.id === activeCounterId) || counters[0] || DEFAULT_COUNTER;

  // Sync to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_COUNTERS, JSON.stringify(counters));
    } catch (e) {
      console.warn('Failed to save counters:', e);
    }
  }, [counters]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ACTIVE_ID, activeCounterId);
    } catch (e) {
      console.warn('Failed to save active id:', e);
    }
  }, [activeCounterId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.warn('Failed to save settings:', e);
    }
  }, [settings]);

  // Handle Increment
  const handleIncrement = (stepValue = activeCounter.step, e?: React.MouseEvent | React.TouchEvent) => {
    const delta = stepValue;
    const newCount = activeCounter.count + delta;

    // Check if goal reached
    const wasGoalReached = activeCounter.targetGoal !== null && activeCounter.count >= activeCounter.targetGoal;
    const isGoalNowReached = activeCounter.targetGoal !== null && newCount >= activeCounter.targetGoal;

    // Audio & Vibration Feedback
    if (settings.soundEnabled) {
      if (!wasGoalReached && isGoalNowReached) {
        playGoalReachedSound();
      } else {
        playTapSound(true);
      }
    }

    if (settings.vibrationEnabled) {
      triggerHaptic(isGoalNowReached ? 100 : 25);
    }

    // Spawn floating +delta badge
    if (e) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.width / 2 + (Math.random() * 40 - 20);
      const y = rect.height / 2 + (Math.random() * 20 - 10);
      const newFloating: FloatingText = {
        id: `${Date.now()}-${Math.random()}`,
        text: `+${delta}`,
        x,
        y,
      };
      setFloatingTexts((prev) => [...prev.slice(-8), newFloating]);
    }

    // Add History Entry
    const newHistoryEntry: HistoryEntry = {
      id: `${Date.now()}-${Math.random()}`,
      timestamp: Date.now(),
      delta,
      newScore: newCount,
    };

    // Update Counter State
    setCounters((prev) =>
      prev.map((c) =>
        c.id === activeCounter.id
          ? {
              ...c,
              count: newCount,
              history: [newHistoryEntry, ...c.history].slice(0, 100), // Keep last 100
            }
          : c
      )
    );
  };

  // Handle Decrement
  const handleDecrement = () => {
    const delta = -activeCounter.step;
    const newCount = Math.max(0, activeCounter.count + delta);

    if (settings.soundEnabled) {
      playTapSound(false);
    }
    if (settings.vibrationEnabled) {
      triggerHaptic(15);
    }

    const newHistoryEntry: HistoryEntry = {
      id: `${Date.now()}-${Math.random()}`,
      timestamp: Date.now(),
      delta,
      newScore: newCount,
    };

    setCounters((prev) =>
      prev.map((c) =>
        c.id === activeCounter.id
          ? {
              ...c,
              count: newCount,
              history: [newHistoryEntry, ...c.history].slice(0, 100),
            }
          : c
      )
    );
  };

  // Handle Step change
  const handleStepChange = (newStep: number) => {
    setCounters((prev) =>
      prev.map((c) => (c.id === activeCounter.id ? { ...c, step: newStep } : c))
    );
  };

  // Reset functionality
  const executeReset = () => {
    setCounters((prev) =>
      prev.map((c) =>
        c.id === activeCounter.id
          ? {
              ...c,
              count: 0,
              history: [
                {
                  id: `${Date.now()}`,
                  timestamp: Date.now(),
                  delta: -c.count,
                  newScore: 0,
                  note: 'Réinitialisation',
                },
                ...c.history,
              ].slice(0, 100),
            }
          : c
      )
    );
    setShowResetConfirm(false);
    if (settings.vibrationEnabled) triggerHaptic(50);
  };

  const handleRequestReset = () => {
    if (settings.confirmReset) {
      setShowResetConfirm(true);
    } else {
      executeReset();
    }
  };

  // Add new counter tab
  const handleAddCounter = () => {
    const newId = `counter-${Date.now()}`;
    const newCounter: Counter = {
      id: newId,
      name: `Compteur ${counters.length + 1}`,
      count: 0,
      step: 1,
      targetGoal: null,
      color: 'indigo',
      history: [],
      createdAt: Date.now(),
    };
    setCounters((prev) => [...prev, newCounter]);
    setActiveCounterId(newId);
  };

  // Undo last action in history
  const handleUndoLast = () => {
    if (activeCounter.history.length === 0) return;
    const [lastAction, ...remainingHistory] = activeCounter.history;
    const previousScore = Math.max(0, activeCounter.count - lastAction.delta);

    setCounters((prev) =>
      prev.map((c) =>
        c.id === activeCounter.id
          ? {
              ...c,
              count: previousScore,
              history: remainingHistory,
            }
          : c
      )
    );
  };

  // Clear history list only
  const handleClearHistory = () => {
    setCounters((prev) =>
      prev.map((c) => (c.id === activeCounter.id ? { ...c, history: [] } : c))
    );
  };

  // Update active counter
  const handleUpdateActiveCounter = (updates: Partial<Counter>) => {
    setCounters((prev) =>
      prev.map((c) => (c.id === activeCounter.id ? { ...c, ...updates } : c))
    );
  };

  return (
    <div className="min-h-full flex flex-col bg-slate-950 text-slate-100 select-none pb-8 relative overflow-hidden">
      {/* Background Radial Glow from Immersive UI */}
      <div 
        className="absolute inset-0 opacity-25 pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle at 50% 30%, #1e40af 0%, transparent 70%)' }} 
      />

      {/* Top Header */}
      <Header
        counters={counters}
        activeCounterId={activeCounter.id}
        onSelectCounter={setActiveCounterId}
        onAddCounter={handleAddCounter}
        onReset={handleRequestReset}
        settings={settings}
        onUpdateSettings={(newSet) => setSettings((s) => ({ ...s, ...newSet }))}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Scoring Area */}
      <main className="flex-1 flex flex-col items-center justify-between py-2 relative z-10">
        {/* Title of Active Counter */}
        <div className="text-center pt-3">
          <div className="text-[10px] text-blue-400 uppercase tracking-widest font-bold mb-1">
            Compteur Actuel
          </div>
          <h2 className="text-xl font-black text-white tracking-tight drop-shadow-[0_0_12px_rgba(255,255,255,0.2)]">
            {activeCounter.name}
          </h2>
          <p className="text-xs font-medium text-slate-400 mt-0.5">
            {activeCounter.count} {activeCounter.count > 1 ? 'points marqués' : 'point marqué'}
          </p>
        </div>

        {/* Central Android Score Touch Button */}
        <ScoreButton
          count={activeCounter.count}
          step={activeCounter.step}
          targetGoal={activeCounter.targetGoal}
          color={activeCounter.color}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onStepChange={handleStepChange}
          floatingTexts={floatingTexts}
        />

        {/* Stats Summary Bar */}
        <StatsPanel
          count={activeCounter.count}
          history={activeCounter.history}
          onOpenHistory={() => setIsHistoryOpen(true)}
        />
      </main>

      {/* History Modal */}
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={activeCounter.history}
        onUndoLast={handleUndoLast}
        onClearHistory={handleClearHistory}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={(newSet) => setSettings((s) => ({ ...s, ...newSet }))}
        activeCounter={activeCounter}
        onUpdateCounter={handleUpdateActiveCounter}
      />

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-xs bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl text-center glow-shadow">
            <h3 className="text-base font-bold text-slate-100 mb-2">Réinitialiser le compteur ?</h3>
            <p className="text-xs text-slate-400 mb-5">
              Le score de <span className="font-bold text-slate-200">{activeCounter.name}</span> sera remis à 0.
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-all"
              >
                Annuler
              </button>
              <button
                onClick={executeReset}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/30 transition-all"
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
