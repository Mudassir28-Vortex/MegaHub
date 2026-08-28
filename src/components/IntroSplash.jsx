import React, { useState, useEffect } from 'react';
import { NoorLogo } from './NoorLogo';
import { Sparkles, ArrowRight, BookOpen, Bot, Headphones, Award } from 'lucide-react';

export function IntroSplash({ onEnter }) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#050811] flex flex-col items-center justify-center p-4 text-center overflow-hidden animate-fade-in select-none">
      
      {/* Background Glows & Stars */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-500/20 via-amber-500/15 to-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      
      {/* Islamic Star Lattice Silhouette */}
      <div className="absolute inset-0 bg-islamic-pattern opacity-10 pointer-events-none" />

      <div className="relative z-10 max-w-xl flex flex-col items-center space-y-6 animate-slide-up">
        
        {/* Medallion */}
        <NoorLogo size="xl" showText={false} />

        {/* Brand Title */}
        <div className="space-y-2">
          <h1 className="font-syne font-black text-4xl sm:text-5xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-emerald-300 to-amber-400 drop-shadow">
            NOOR AI
          </h1>
          <p className="font-quran text-2xl text-amber-300 drop-shadow">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <p className="text-sm text-slate-300 font-medium tracking-wide max-w-md mx-auto">
            Your Ultimate Quran Learning Companion — Authenticated Tajweed, World Qaris & Intelligent AI Voice Guide.
          </p>
        </div>

        {/* Feature Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs w-full max-w-md">
          <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex flex-col items-center gap-1">
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span className="text-[11px] font-semibold text-slate-200">Tajweed Mushaf</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex flex-col items-center gap-1">
            <Headphones className="w-4 h-4 text-amber-400" />
            <span className="text-[11px] font-semibold text-slate-200">9 World Qaris</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex flex-col items-center gap-1">
            <Bot className="w-4 h-4 text-purple-400" />
            <span className="text-[11px] font-semibold text-slate-200">AI Quran Coach</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex flex-col items-center gap-1">
            <Award className="w-4 h-4 text-cyan-400" />
            <span className="text-[11px] font-semibold text-slate-200">Voice Checker</span>
          </div>
        </div>

        {/* Enter Button */}
        <button
          onClick={() => {
            setVisible(false);
            if (onEnter) onEnter();
          }}
          className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-500 hover:from-emerald-400 hover:to-amber-400 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-950/60 hover:scale-105 transition-all flex items-center gap-2"
        >
          <span>Begin Quran Journey</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <span className="text-[11px] text-slate-500 font-mono">
          Free & Ad-Free • Dedicated to the Ummah
        </span>

      </div>

    </div>
  );
}
