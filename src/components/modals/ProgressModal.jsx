import React from 'react';
import { useNoor } from '../../context/NoorContext';
import { BarChart2, X, Clock, Award, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react';

export function ProgressModal() {
  const { isProgressModalOpen, setIsProgressModalOpen, dailyMinutesRead, dailyGoalMinutes } = useNoor();

  if (!isProgressModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#0b101e] border border-emerald-500/30 rounded-3xl shadow-2xl shadow-emerald-950/80 p-5 animate-slide-up space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <BarChart2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100 font-syne">My Learning Analytics</h3>
              <span className="text-[11px] text-slate-400">Weekly Progress & Tajweed Mastery</span>
            </div>
          </div>

          <button
            onClick={() => setIsProgressModalOpen(false)}
            className="p-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Daily Goal Gauge */}
        <div className="p-4 rounded-2xl bg-[#0e162a] border border-emerald-500/30 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-300">Daily Recitation Goal</span>
            <span className="font-mono text-emerald-400 font-bold">{dailyMinutesRead} / {dailyGoalMinutes} mins</span>
          </div>

          <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
              style={{ width: `${(dailyMinutesRead / dailyGoalMinutes) * 100}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-400 block text-right">7 mins remaining to complete daily goal!</span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="p-3 rounded-2xl bg-[#0e162a] border border-white/[0.06]">
            <span className="text-lg font-bold text-amber-300 font-syne block">14</span>
            <span className="text-[10px] text-slate-400">Surahs Mastered</span>
          </div>
          <div className="p-3 rounded-2xl bg-[#0e162a] border border-white/[0.06]">
            <span className="text-lg font-bold text-emerald-300 font-syne block">88%</span>
            <span className="text-[10px] text-slate-400">Tajweed Accuracy</span>
          </div>
          <div className="p-3 rounded-2xl bg-[#0e162a] border border-white/[0.06]">
            <span className="text-lg font-bold text-purple-300 font-syne block">3.4 hrs</span>
            <span className="text-[10px] text-slate-400">Time This Week</span>
          </div>
        </div>

        {/* Tajweed Rules Mastery Breakdown */}
        <div className="p-3.5 rounded-2xl bg-[#0e162a] border border-white/[0.06] space-y-2 text-xs">
          <span className="font-bold text-slate-200 block text-[11px] uppercase tracking-wider">
            Tajweed Rules Accuracy:
          </span>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Ghunnah (Nasalization)</span>
              <span className="text-emerald-400 font-mono font-bold">96%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Qalqalah (Echo Bounce)</span>
              <span className="text-emerald-400 font-mono font-bold">92%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Madd (Elongation Counts)</span>
              <span className="text-amber-400 font-mono font-bold">84%</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsProgressModalOpen(false)}
          className="w-full py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-slate-200 font-semibold text-xs transition-colors"
        >
          Close
        </button>

      </div>
    </div>
  );
}
