import React from 'react';
import { Volume2, VolumeX, Smartphone, RotateCcw, Settings, Plus, Layers, Moon, Sun } from 'lucide-react';
import { Settings as SettingsType, Counter } from '../types';

interface HeaderProps {
  counters: Counter[];
  activeCounterId: string;
  onSelectCounter: (id: string) => void;
  onAddCounter: () => void;
  onReset: () => void;
  settings: SettingsType;
  onUpdateSettings: (newSettings: Partial<SettingsType>) => void;
  onOpenSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  counters,
  activeCounterId,
  onSelectCounter,
  onAddCounter,
  onReset,
  settings,
  onUpdateSettings,
  onOpenSettings,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full backdrop-blur-2xl bg-slate-900/80 border-b border-slate-800 px-4 py-3">
      <div className="max-w-md mx-auto flex items-center justify-between gap-2">
        {/* Logo and App Title */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/25 text-white font-black text-base inner-glow">
            +1
          </div>
          <div>
            <h1 className="text-sm font-black text-white leading-tight tracking-tight">
              Compteur Point
            </h1>
            <p className="text-[10px] font-bold text-blue-400 flex items-center gap-1 uppercase tracking-widest">
              <Smartphone className="w-3 h-3 text-cyan-400" /> Android Immersive
            </p>
          </div>
        </div>

        {/* Counter Tabs / Selector */}
        {counters.length > 1 && (
          <div className="flex items-center gap-1 overflow-x-auto max-w-[140px] no-scrollbar py-1">
            {counters.map((c) => (
              <button
                key={c.id}
                onClick={() => onSelectCounter(c.id)}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                  c.id === activeCounterId
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/50'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}

        {/* Quick Action Icons */}
        <div className="flex items-center gap-1">
          {/* Add Counter */}
          <button
            onClick={onAddCounter}
            title="Nouveau compteur"
            className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 active:scale-95 text-slate-300 flex items-center justify-center transition-all border border-slate-700/60"
          >
            <Plus className="w-4 h-4 text-blue-400" />
          </button>

          {/* Sound Toggle */}
          <button
            onClick={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
            title={settings.soundEnabled ? 'Son activé' : 'Son désactivé'}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all border ${
              settings.soundEnabled
                ? 'bg-blue-950/70 border-blue-600/50 text-blue-400 shadow-sm shadow-blue-500/20'
                : 'bg-slate-800/80 border-slate-700/60 text-slate-500'
            }`}
          >
            {settings.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Reset Button */}
          <button
            onClick={onReset}
            title="Réinitialiser"
            className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-rose-950/50 hover:text-rose-400 active:scale-95 text-slate-300 flex items-center justify-center transition-all border border-slate-700/60"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Settings */}
          <button
            onClick={onOpenSettings}
            title="Paramètres"
            className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 active:scale-95 text-slate-300 flex items-center justify-center transition-all border border-slate-700/60"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
