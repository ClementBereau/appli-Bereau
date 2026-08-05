import React from 'react';
import { X, Trash2, RotateCcw, Download, History as HistoryIcon } from 'lucide-react';
import { HistoryEntry } from '../types';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryEntry[];
  onUndoLast: () => void;
  onClearHistory: () => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  isOpen,
  onClose,
  history,
  onUndoLast,
  onClearHistory,
}) => {
  if (!isOpen) return null;

  const exportAsCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'Horodatage,Variation,Nouveau Score\n' +
      history
        .map(
          (h) =>
            `"${new Date(h.timestamp).toLocaleString('fr-FR')}",${h.delta},${h.newScore}`
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `historique_points_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-t-[32px] sm:rounded-3xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden glow-shadow">
        
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <HistoryIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-black text-white tracking-tight">Historique des clics</h2>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{history.length} entrées enregistrées</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-xl transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action toolbar */}
        <div className="px-4 py-2.5 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between gap-2">
          <button
            onClick={onUndoLast}
            disabled={history.length === 0}
            className="px-3 py-1.5 rounded-xl bg-blue-600/20 text-blue-300 border border-blue-500/30 text-xs font-bold flex items-center gap-1.5 hover:bg-blue-600/30 disabled:opacity-40 disabled:pointer-events-none transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Annuler le dernier</span>
          </button>

          <div className="flex items-center gap-1">
            <button
              onClick={exportAsCSV}
              disabled={history.length === 0}
              title="Exporter en CSV"
              className="p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold flex items-center gap-1 border border-slate-700/50 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onClearHistory}
              disabled={history.length === 0}
              title="Effacer l'historique"
              className="p-2 rounded-xl bg-rose-950/30 text-rose-400 border border-rose-800/40 hover:bg-rose-900/40 disabled:opacity-40 text-xs font-semibold flex items-center gap-1 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* History List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 no-scrollbar">
          {history.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs font-medium">
              Aucune action enregistrée pour l'instant.
              <br />
              Cliquez sur le bouton pour marquer des points !
            </div>
          ) : (
            history.map((entry) => {
              const timeStr = new Date(entry.timestamp).toLocaleTimeString('fr-FR', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              });
              const isPositive = entry.delta > 0;

              return (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-3 rounded-2xl bg-slate-950/60 border border-slate-800/80 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2.5 py-1 rounded-xl font-bold font-mono text-xs ${
                        isPositive
                          ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30 shadow-[0_0_8px_rgba(59,130,246,0.2)]'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}
                    >
                      {isPositive ? `+${entry.delta}` : entry.delta}
                    </span>
                    <span className="text-slate-400 font-mono text-[11px]">{timeStr}</span>
                  </div>
                  <div className="font-extrabold text-slate-200">
                    Total: <span className="text-blue-400 font-mono">{entry.newScore}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
