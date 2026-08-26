import React from 'react';

export const VortexLogo = ({ size = 'md', className = '', animated = true }) => {
  const sizeMap = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-20 h-20',
    hero: 'w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44'
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  return (
    <div className={`relative inline-flex items-center justify-center ${currentSize} ${className}`}>
      {/* Outer ambient glow */}
      <div 
        className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500 via-purple-600 to-pink-500 blur-md opacity-70 animate-pulse-halo"
      />
      
      {/* Secondary counter-rotating neon ring */}
      <div 
        className={`absolute inset-0 rounded-full border border-cyan-400/40 opacity-80 ${animated ? 'animate-spin-reverse-slow' : ''}`}
        style={{
          boxShadow: 'inset 0 0 15px rgba(168, 85, 247, 0.4), 0 0 15px rgba(6, 182, 212, 0.3)'
        }}
      />

      {/* SVG Swirl Vortex */}
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full relative z-10 drop-shadow-[0_0_12px_rgba(168,85,247,0.8)] ${animated ? 'animate-spin-slow' : ''}`}
      >
        <defs>
          <linearGradient id="vortexGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>
          <linearGradient id="vortexGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="60%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <filter id="vortexGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Vortex Swirl Arm 1 */}
        <path 
          d="M50 8 C25 8, 8 26, 8 50 C8 68, 22 84, 40 88 C32 80, 26 68, 26 52 C26 34, 38 20, 56 18 C64 17, 72 20, 78 24 C72 14, 62 8, 50 8 Z" 
          fill="url(#vortexGrad1)"
          filter="url(#vortexGlow)"
          opacity="0.95"
        />

        {/* Inner Vortex Swirl Arm 2 */}
        <path 
          d="M50 92 C75 92, 92 74, 92 50 C92 32, 78 16, 60 12 C68 20, 74 32, 74 48 C74 66, 62 80, 44 82 C36 83, 28 80, 22 76 C28 86, 38 92, 50 92 Z" 
          fill="url(#vortexGrad2)"
          filter="url(#vortexGlow)"
          opacity="0.95"
        />

        {/* Center Spiral Core */}
        <circle cx="50" cy="50" r="13" fill="#0b0f19" stroke="url(#vortexGrad1)" strokeWidth="2.5" />
        <path 
          d="M50 40 C55.52 40, 60 44.48, 60 50 C60 55.52, 55.52 60, 50 60 C44.48 60, 40 55.52, 40 50" 
          stroke="url(#vortexGrad2)" 
          strokeWidth="3.5" 
          strokeLinecap="round"
        />
        <circle cx="50" cy="50" r="3.5" fill="#38bdf8" className="animate-pulse" />
      </svg>
    </div>
  );
};
