import React from 'react';
import { NovaHubRibbonLogo } from './NovaHubRibbonLogo';

export const NovaHeroCenter = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center pt-2 pb-6 px-4 select-none relative">
      
      {/* 1. Large Centered 3D Ribbon "N" Logo */}
      <div className="relative mb-4 group cursor-pointer">
        <NovaHubRibbonLogo size="hero" glow={true} />
      </div>

      {/* 2. Main Title */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2 flex items-center justify-center gap-2">
        <span>NovaHub</span>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500">
          AI
        </span>
      </h1>

      {/* 3. Tagline: Smart. Fast. Limitless. */}
      <div className="text-sm sm:text-base font-semibold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 mb-3">
        Smart. Fast. Limitless.
      </div>

      {/* 4. Subtitle */}
      <p className="max-w-xl text-xs sm:text-sm text-slate-300 font-normal leading-relaxed text-center px-4">
        Your all-in-one AI workspace for chat, code, write, design, and automate — all in one place.
      </p>

    </div>
  );
};

export default NovaHeroCenter;
