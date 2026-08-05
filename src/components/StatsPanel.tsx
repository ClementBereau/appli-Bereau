import React from 'react';
import { Activity, Clock, Zap, History, ChevronRight } from 'lucide-react';
import { HistoryEntry } from '../types';

interface StatsPanelProps {
  count: number;
  history: HistoryEntry[];
  onOpenHistory: () => void;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ count, history, onOpenHistory }) => {
  // Calculate taps per minute (CPM) over last 60 seconds
  const now = Date.now();
  const recentTaps = history.filter((h) => now - h.timestamp < 60000);
  const tapsPerMin = recentTaps.length;

  const lastTap = history.length > 0 ? history[0] : null;
  const lastTapTimeStr = lastTap
    ? new Date(lastTap.timestamp).toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    : 'Aucun clic';

  return (
    <div className="w-full max-w-md mx-auto px-4 my-2">
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-xl backdrop-blur-2xl">
        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Taps / Minute Speedometer */}
          <div className="bg-slate-950/80 rounded-2xl p-3 border border-slate-800/80 flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Vitesse (1 min)</div>
              <div className="text-base font-black text-white">{tapsPerMin} <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">clics/m</span></div>
            </div>
          </div>

          {/* Last Tap Timestamp */}
          <div className="bg-slate-950/80 rounded-2xl p-3 border border-slate-800/80 flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Dernier Clic</div>
              <div className="text-xs font-extrabold text-white truncate">{lastTapTimeStr}</div>
            </div>
          </div>
        </div>

        {/* History drawer launcher button */}
        <button
          onClick={onOpenHistory}
          className="w-full py-2.5 px-3.5 rounded-2xl bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 text-slate-300 font-bold text-xs flex items-center justify-between transition-all"
        >
          <span className="flex items-center gap-2">
            <History className="w-4 h-4 text-blue-400" />
            <span>Historique des clics ({history.length})</span>
          </span>
          <ChevronRight className="w-4 h-4 text-slate-500" />
        </button>
      </div>
    </div>
  );
};
