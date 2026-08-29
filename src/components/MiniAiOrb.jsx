import React from 'react';

export default function MiniAiOrb({ 
  size = 'md', 
  isResponding = false, 
  isVoiceActive = false, 
  audioLevel = 0.5,
  onClick 
}) {
  const sizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-32 h-32',
    hero: 'w-44 h-44 sm:w-56 sm:h-56'
  };

  const coreSizeMap = {
    xs: 'w-4 h-4',
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-10 h-10',
    xl: 'w-20 h-20',
    hero: 'w-28 h-28 sm:w-36 sm:h-36'
  };

  return (
    <div 
      className={`relative ${sizeMap[size] || sizeMap.md} flex items-center justify-center select-none cursor-pointer group transition-all duration-300`}
      onClick={onClick}
    >
      {/* 1. Voice Mode Sound Waves */}
      {isVoiceActive && (
        <>
          <div 
            className="absolute rounded-full border border-cyan-400/50 animate-ping pointer-events-none"
            style={{ 
              width: `${120 + audioLevel * 60}%`, 
              height: `${120 + audioLevel * 60}%`,
              animationDuration: '1.4s'
            }} 
          />
          <div 
            className="absolute rounded-full border border-purple-500/40 animate-ping pointer-events-none"
            style={{ 
              width: `${140 + audioLevel * 80}%`, 
              height: `${140 + audioLevel * 80}%`,
              animationDuration: '1.8s',
              animationDelay: '0.3s'
            }} 
          />
        </>
      )}

      {/* 2. Outer Ambient Glowing Aura */}
      <div 
        className={`absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 blur-md transition-all duration-500 pointer-events-none ${
          isResponding ? 'opacity-90 scale-125 blur-lg animate-pulse' : 'opacity-40 group-hover:opacity-80'
        }`} 
      />

      {/* 3. Outer Rotating Gyroscope Orbit Ring */}
      <div 
        className={`absolute inset-0 rounded-full border border-cyan-400/40 border-dashed pointer-events-none transition-transform duration-700 ${
          isResponding ? 'animate-spin' : 'group-hover:rotate-180'
        }`}
        style={{ animationDuration: isResponding ? '4s' : '14s' }}
      >
        <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]" />
      </div>

      {/* 4. Middle Elliptical Orbit Ring */}
      {(size === 'lg' || size === 'xl' || size === 'hero') && (
        <div 
          className="absolute inset-1 rounded-full border border-purple-400/30 pointer-events-none"
          style={{
            transform: 'rotateX(60deg) rotateY(25deg)',
            animation: isResponding ? 'spin 6s linear infinite' : 'none'
          }}
        >
          <span className="absolute top-0 right-1/4 w-1.5 h-1.5 rounded-full bg-purple-300 shadow-[0_0_6px_#c084fc]" />
        </div>
      )}

      {/* 5. Core Glowing Sphere */}
      <div 
        className={`relative ${coreSizeMap[size] || coreSizeMap.md} rounded-full orb-glow-core flex items-center justify-center shadow-lg transition-transform duration-300 ${
          isResponding ? 'scale-110' : 'group-hover:scale-105'
        }`}
      >
        {/* Specular Highlight */}
        <div className="absolute top-1 left-1.5 w-1/3 h-1/4 bg-white/50 rounded-full blur-[1px] pointer-events-none" />
        
        {/* Core Center Pulse Dot */}
        <div className={`rounded-full bg-white transition-all duration-300 shadow-[0_0_10px_#ffffff] ${
          size === 'xs' || size === 'sm' ? 'w-1 h-1' : (size === 'md' ? 'w-1.5 h-1.5' : 'w-3 h-3')
        } ${isResponding ? 'animate-ping' : ''}`} />
      </div>
    </div>
  );
}
