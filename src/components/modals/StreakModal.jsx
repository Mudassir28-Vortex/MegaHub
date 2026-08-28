import React from 'react';
import { useNoor } from '../../context/NoorContext';
import { Flame, X, Award, Gem, Shield, Calendar, CheckCircle2 } from 'lucide-react';

export function StreakModal() {
  const { isStreakModalOpen, setIsStreakModalOpen, streakCount, gems } = useNoor();

  if (!isStreakModalOpen) return null;

  const days = [
    { day: "Mon", status: "completed" },
    { day: "Tue", status: "completed" },
    { day: "Wed", status: "completed" },
    { day: "Thu", status: "completed" },
    { day: "Fri", status: "completed" },
    { day: "Sat", status: "completed" },
    { day: "Sun", status: "today" },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-md bg-[#0b101e] border border-amber-500/30 rounded-3xl shadow-2xl shadow-amber-950/80 p-5 animate-slide-up text-center space-y-4">
        
        {/* Close Button */}
        <button
          onClick={() => setIsStreakModalOpen(false)}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Big Flame Medallion */}
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-600 to-orange-500 p-1 flex items-center justify-center shadow-xl shadow-amber-950/50 animate-bounce">
          <Flame className="w-12 h-12 text-amber-100 fill-amber-100" />
        </div>

        <div>
          <h3 className="text-2xl font-black text-slate-100 font-syne tracking-wide">
            {streakCount} Day Quran Streak!
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            "The most beloved of deeds to Allah are those that are most consistent, even if small."
          </p>
        </div>

        {/* 7-Day Visual Progress */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-[#0e162a] border border-white/[0.08]">
          {days.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <span className="text-[10px] text-slate-400 font-medium">{d.day}</span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                d.status === 'completed' 
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md' 
                  : d.status === 'today'
                  ? 'bg-emerald-500/30 border-2 border-emerald-400 text-emerald-300 font-bold animate-pulse'
                  : 'bg-white/[0.04] text-slate-600'
              }`}>
                {d.status === 'completed' ? <CheckCircle2 className="w-4 h-4" /> : '🔥'}
              </div>
            </div>
          ))}
        </div>

        {/* Rewards / Gems */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-3 rounded-2xl bg-[#0e162a] border border-white/[0.06] flex items-center gap-2.5">
            <Gem className="w-5 h-5 text-emerald-400" />
            <div className="text-left">
              <span className="text-[10px] text-slate-400 block">Deen Gems</span>
              <span className="text-emerald-300 font-bold text-sm">{gems} Gems</span>
            </div>
          </div>
          <div className="p-3 rounded-2xl bg-[#0e162a] border border-white/[0.06] flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-purple-400" />
            <div className="text-left">
              <span className="text-[10px] text-slate-400 block">Streak Freeze</span>
              <span className="text-purple-300 font-bold text-sm">2 Protected</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsStreakModalOpen(false)}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs shadow-lg transition-all"
        >
          Keep Reciting Today
        </button>

      </div>
    </div>
  );
}
