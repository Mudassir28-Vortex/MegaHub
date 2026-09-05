import React from 'react';
import { MegaHubRibbonLogo } from './MegaHubRibbonLogo';

export const NovaHeroCenter = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center pt-3 pb-7 px-4 select-none relative">
      
      {/* Background Neon Flow Waves matching the reference screenshot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] sm:w-[540px] h-48 pointer-events-none overflow-visible -z-10 opacity-60">
        {/* Ambient Radial Soft Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/30 to-pink-500/20 blur-3xl rounded-full" />
        
        {/* Soft flowing cyan wave SVG */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 200" fill="none">
          <path
            d="M 50 140 Q 180 30 250 100 T 450 60"
            stroke="url(#cyan-flow)"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="opacity-70"
          />
          <path
            d="M 30 70 Q 200 170 300 80 T 470 140"
            stroke="url(#magenta-flow)"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="opacity-70"
          />
          <defs>
            <linearGradient id="cyan-flow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
              <stop offset="50%" stopColor="#00d2ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="magenta-flow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0" />
              <stop offset="50%" stopColor="#ec4899" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 1. Large Centered 3D Ribbon "M" Logo */}
      <div className="relative mb-4 group cursor-pointer">
        <MegaHubRibbonLogo size="hero" glow={true} />
      </div>

      {/* 2. Main Title: MegaHub AI */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2 flex items-center justify-center gap-2">
        <span className="font-sans">MegaHub</span>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 font-sans">
          AI
        </span>
      </h1>

      {/* 3. Tagline: Smart. Fast. Limitless. */}
      <div className="text-sm sm:text-base font-bold tracking-wide flex items-center justify-center gap-2 mb-3">
        <span className="text-cyan-400">Smart.</span>
        <span className="text-purple-400">Fast.</span>
        <span className="text-pink-400">Limitless.</span>
      </div>

      {/* 4. Subtitle */}
      <p className="max-w-xl text-xs sm:text-sm text-slate-300/90 font-normal leading-relaxed text-center px-4">
        Your all-in-one AI workspace for chat, code, write, design, and automate — all in one place.
      </p>

    </div>
  );
};

export default NovaHeroCenter;
