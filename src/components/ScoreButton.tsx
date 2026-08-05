import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Target, Sparkles, Award } from 'lucide-react';
import { FloatingText } from '../types';

interface ScoreButtonProps {
  count: number;
  step: number;
  targetGoal: number | null;
  color: string;
  onIncrement: (stepValue?: number, e?: React.MouseEvent | React.TouchEvent) => void;
  onDecrement: () => void;
  onStepChange: (newStep: number) => void;
  floatingTexts: FloatingText[];
}

const STEP_OPTIONS = [1, 2, 5, 10, 50];

export const ScoreButton: React.FC<ScoreButtonProps> = ({
  count,
  step,
  targetGoal,
  color,
  onIncrement,
  onDecrement,
  onStepChange,
  floatingTexts,
}) => {
  const [isPressing, setIsPressing] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);

  const isGoalReached = targetGoal !== null && count >= targetGoal;
  const progressPercent = targetGoal ? Math.min(100, Math.round((count / targetGoal) * 100)) : null;

  return (
    <div className="flex flex-col items-center justify-center py-4 w-full max-w-md mx-auto px-4 select-none">
      
      {/* Target Goal Banner if set */}
      {targetGoal !== null && (
        <div className="w-full mb-4 bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-xl backdrop-blur-2xl">
          <div className="flex items-center justify-between mb-2 text-xs font-bold uppercase tracking-widest">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Target className="w-4 h-4 text-blue-400" />
              Objectif: <span className="text-white font-black">{targetGoal} pts</span>
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wider ${
              isGoalReached ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.3)]' : 'text-blue-400 bg-blue-500/10'
            }`}>
              {isGoalReached ? '🎉 Atteint !' : `${progressPercent}%`}
            </span>
          </div>
          {/* Progress bar */}
          <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden p-0.5 border border-slate-800">
            <motion.div
              className={`h-full rounded-full transition-all ${
                isGoalReached
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_12px_#10b981]'
                  : 'bg-gradient-to-r from-blue-600 to-cyan-400 shadow-[0_0_10px_#3b82f6]'
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}

      {/* Main Giant Touch Area Container */}
      <div className="relative w-full aspect-square max-w-[280px] sm:max-w-[320px] flex items-center justify-center my-2">
        
        {/* Floating +1 / +Step animated numbers overlay */}
        <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden rounded-full">
          <AnimatePresence>
            {floatingTexts.map((ft) => (
              <motion.div
                key={ft.id}
                initial={{ opacity: 1, y: ft.y, x: ft.x, scale: 0.8 }}
                animate={{ opacity: 0, y: ft.y - 70, scale: 1.4 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: 'out' }}
                className="absolute text-3xl font-black text-cyan-300 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]"
              >
                {ft.text}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Ambient Pulsing Glow ring */}
        <div
          className={`absolute inset-0 rounded-full blur-3xl opacity-35 transition-all duration-300 ${
            isGoalReached ? 'bg-emerald-500 animate-pulse' : 'bg-blue-600'
          }`}
        />

        {/* Giant Circular Touch Button (Immersive UI Style) */}
        <motion.div
          ref={buttonRef}
          whileTap={{ scale: 0.93 }}
          onPointerDown={(e) => {
            setIsPressing(true);
            onIncrement(step, e as unknown as React.MouseEvent);
          }}
          onPointerUp={() => setIsPressing(false)}
          onPointerCancel={() => setIsPressing(false)}
          className={`relative w-full h-full rounded-full flex flex-col items-center justify-center cursor-pointer shadow-2xl transition-all duration-150 border-4 border-slate-700/60 ring-8 ring-blue-900/30 inner-glow touch-none ${
            isGoalReached
              ? 'bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 shadow-emerald-500/30'
              : 'bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 shadow-blue-500/40 glow-shadow'
          }`}
        >
          {/* Subtle Inner Ring */}
          <div className="absolute inset-3 rounded-full border border-white/10 pointer-events-none" />

          {/* Tap hint icon */}
          <span className="text-blue-200/80 text-[11px] uppercase tracking-widest font-extrabold flex items-center gap-1 mb-1 drop-shadow">
            {isGoalReached ? (
              <span className="text-emerald-300 font-bold flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> Bravo !
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-cyan-300" /> APPUYER (TAP)
              </span>
            )}
          </span>

          {/* Score Counter Big Display */}
          <motion.span
            key={count}
            initial={{ scale: 1.12, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className={`text-6xl sm:text-7xl font-black tracking-tighter ${
              isGoalReached
                ? 'text-white drop-shadow-[0_0_20px_rgba(16,185,129,0.7)]'
                : 'text-white drop-shadow-[0_0_18px_rgba(255,255,255,0.4)]'
            }`}
          >
            {count.toLocaleString('fr-FR')}
          </motion.span>

          {/* Step indicator inside button */}
          <div className="mt-2 px-3 py-1 rounded-full bg-slate-950/60 border border-white/15 text-white text-xs font-black flex items-center gap-1 shadow-inner backdrop-blur-sm">
            <Plus className="w-3.5 h-3.5 text-cyan-400" />
            <span>Pas: +{step}</span>
          </div>
        </motion.div>
      </div>

      {/* Step Size Selector & Decrement Row */}
      <div className="w-full mt-5 flex flex-col gap-3">
        {/* Step Selector pills */}
        <div className="flex items-center justify-between bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-2">Pas :</span>
          <div className="flex items-center gap-1">
            {STEP_OPTIONS.map((val) => (
              <button
                key={val}
                onClick={() => onStepChange(val)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                  step === val
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/40 inner-glow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                +{val}
              </button>
            ))}
          </div>
        </div>

        {/* Decrement (-1) Button Row */}
        <div className="flex items-center gap-2">
          <button
            onClick={onDecrement}
            className="flex-1 py-3 px-4 rounded-2xl bg-slate-900/80 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-800/50 text-slate-300 hover:text-rose-300 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
          >
            <Minus className="w-4 h-4 text-rose-400" />
            <span>Diminuer (-{step})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
