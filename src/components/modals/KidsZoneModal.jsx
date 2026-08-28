import React from 'react';
import { useNoor } from '../../context/NoorContext';
import { Smile, X, Star, Sparkles, Trophy, Award } from 'lucide-react';

export function KidsZoneModal() {
  const { isKidsZoneModalOpen, setIsKidsZoneModalOpen, showToast } = useNoor();

  if (!isKidsZoneModalOpen) return null;

  const activities = [
    { title: "Arabic Alphabet Match", emoji: "🔤", level: "Beginner", points: "+50 Gems" },
    { title: "Surah Al-Ikhlas Sing-Along", emoji: "🌟", level: "Kids Juz Amma", points: "+75 Gems" },
    { title: "Find the Tajweed Letter", emoji: "🎨", level: "Interactive Game", points: "+100 Gems" },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#0b101e] border border-amber-500/30 rounded-3xl shadow-2xl shadow-amber-950/80 p-5 animate-slide-up space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center text-xl">
              👦
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100 font-syne">NOOR Kids Quran Academy</h3>
              <span className="text-[11px] text-slate-400">Playful & Engaging Quran Learning for Children</span>
            </div>
          </div>

          <button
            onClick={() => setIsKidsZoneModalOpen(false)}
            className="p-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Activities Grid */}
        <div className="space-y-2.5">
          {activities.map((act, idx) => (
            <div
              key={idx}
              onClick={() => showToast(`Starting ${act.title}!`, "success")}
              className="p-4 rounded-2xl bg-[#0e162a] border border-white/[0.06] hover:border-amber-400/50 cursor-pointer transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{act.emoji}</span>
                <div>
                  <h4 className="text-xs font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
                    {act.title}
                  </h4>
                  <span className="text-[10px] text-slate-400">{act.level}</span>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-xl bg-amber-500/20 text-amber-300 font-bold text-xs border border-amber-500/30">
                {act.points}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={() => setIsKidsZoneModalOpen(false)}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold text-xs"
        >
          Start Fun Learning
        </button>

      </div>
    </div>
  );
}
