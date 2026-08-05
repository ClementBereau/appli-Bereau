import React, { useState } from 'react';
import { X, Volume2, Smartphone, Target, Edit3, ShieldAlert, Check } from 'lucide-react';
import { Settings, Counter } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onUpdateSettings: (newSettings: Partial<Settings>) => void;
  activeCounter: Counter;
  onUpdateCounter: (updates: Partial<Counter>) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  activeCounter,
  onUpdateCounter,
}) => {
  const [name, setName] = useState(activeCounter.name);
  const [manualCount, setManualCount] = useState(activeCounter.count.toString());
  const [targetGoalInput, setTargetGoalInput] = useState(
    activeCounter.targetGoal !== null ? activeCounter.targetGoal.toString() : ''
  );

  if (!isOpen) return null;

  const handleSave = () => {
    const parsedCount = parseInt(manualCount, 10);
    const parsedTarget = targetGoalInput.trim() !== '' ? parseInt(targetGoalInput, 10) : null;

    onUpdateCounter({
      name: name.trim() || 'Mon Compteur',
      count: isNaN(parsedCount) ? activeCounter.count : parsedCount,
      targetGoal: parsedTarget && !isNaN(parsedTarget) && parsedTarget > 0 ? parsedTarget : null,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-t-[32px] sm:rounded-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden glow-shadow">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900">
          <h2 className="text-sm font-black text-white flex items-center gap-2 tracking-tight">
            Paramètres du Compteur
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-xl transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5 no-scrollbar text-xs">
          
          {/* Counter Profile Section */}
          <div className="space-y-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
            <h3 className="font-extrabold text-blue-400 uppercase tracking-widest text-[10px] flex items-center gap-1.5">
              <Edit3 className="w-3.5 h-3.5" /> Personnalisation du Compteur
            </h3>

            {/* Name input */}
            <div>
              <label className="block text-slate-300 font-bold mb-1 text-[11px]">Nom du compteur</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Score Joueur 1, Reps, etc."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white focus:outline-none focus:border-blue-500 font-semibold transition-all"
              />
            </div>

            {/* Manual Score input */}
            <div>
              <label className="block text-slate-300 font-bold mb-1 text-[11px]">Score actuel (Ajustement manuel)</label>
              <input
                type="number"
                value={manualCount}
                onChange={(e) => setManualCount(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white focus:outline-none focus:border-blue-500 font-mono font-bold transition-all"
              />
            </div>

            {/* Target Goal input */}
            <div>
              <label className="block text-slate-300 font-bold mb-1 text-[11px] flex items-center justify-between">
                <span>Objectif de points (Optionnel)</span>
                {targetGoalInput && (
                  <button
                    onClick={() => setTargetGoalInput('')}
                    className="text-blue-400 text-[10px] hover:underline uppercase tracking-wider font-bold"
                  >
                    Effacer
                  </button>
                )}
              </label>
              <input
                type="number"
                value={targetGoalInput}
                onChange={(e) => setTargetGoalInput(e.target.value)}
                placeholder="Ex: 50, 100, 500"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white focus:outline-none focus:border-blue-500 font-mono transition-all"
              />
            </div>
          </div>

          {/* Sensory & Feedback Settings */}
          <div className="space-y-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
            <h3 className="font-extrabold text-blue-400 uppercase tracking-widest text-[10px] flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5" /> Interactions & Sensations
            </h3>

            {/* Sound Toggle */}
            <div className="flex items-center justify-between py-1">
              <div className="flex items-center gap-2.5">
                <Volume2 className="w-4 h-4 text-blue-400" />
                <div>
                  <div className="font-bold text-slate-200">Effets Sonores</div>
                  <div className="text-[10px] text-slate-400">Clic audio à chaque pression</div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={(e) => onUpdateSettings({ soundEnabled: e.target.checked })}
                className="w-5 h-5 accent-blue-600 rounded cursor-pointer"
              />
            </div>

            {/* Vibration Toggle */}
            <div className="flex items-center justify-between py-1 border-t border-slate-800/60 pt-2.5">
              <div className="flex items-center gap-2.5">
                <Smartphone className="w-4 h-4 text-cyan-400" />
                <div>
                  <div className="font-bold text-slate-200">Vibrations Haptiques</div>
                  <div className="text-[10px] text-slate-400">Vibration tactile Android</div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.vibrationEnabled}
                onChange={(e) => onUpdateSettings({ vibrationEnabled: e.target.checked })}
                className="w-5 h-5 accent-blue-600 rounded cursor-pointer"
              />
            </div>

            {/* Confirm Reset Toggle */}
            <div className="flex items-center justify-between py-1 border-t border-slate-800/60 pt-2.5">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="font-bold text-slate-200">Confirmer la réinitialisation</div>
                  <div className="text-[10px] text-slate-400">Demander confirmation avant de tout effacer</div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.confirmReset}
                onChange={(e) => onUpdateSettings({ confirmReset: e.target.checked })}
                className="w-5 h-5 accent-blue-600 rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900 flex items-center justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold transition-all"
          >
            Annuler
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold flex items-center gap-1.5 shadow-lg shadow-blue-600/30 inner-glow transition-all"
          >
            <Check className="w-4 h-4" /> Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
};
