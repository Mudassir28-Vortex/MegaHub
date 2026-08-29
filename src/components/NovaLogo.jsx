import React from 'react';

export function NovaLogo({ size = 'md', animated = true, showText = true }) {
  const sizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  return (
    <div className="inline-flex items-center gap-2.5 group select-none cursor-pointer">
      <div className={`relative ${sizeClasses[size]} flex items-center justify-center`}>
        {/* Glow backdrop */}
        <div className={`absolute inset-0 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500 ${animated ? 'animate-pulse' : ''}`} />
        
        {/* Outer futuristic frame */}
        <div className="relative w-full h-full rounded-xl bg-gradient-to-b from-slate-900 via-[#070e24] to-[#040817] p-[1.5px] border border-cyan-500/40 shadow-inner flex items-center justify-center overflow-hidden">
          {/* Inner ambient light */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.35),transparent_70%)]" />
          
          {/* Rotating Nova geometric core */}
          <svg
            className={`w-[60%] h-[60%] text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-transform duration-700 group-hover:rotate-90 ${animated ? 'group-hover:scale-110' : ''}`}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 2L14.7 9.3L22 12L14.7 14.7L12 22L9.3 14.7L2 12L9.3 9.3L12 2Z"
              fill="url(#nova-logo-grad)"
              stroke="#67e8f9"
              strokeWidth="0.8"
            />
            <circle cx="12" cy="12" r="2.5" fill="#ffffff" />
            <defs>
              <linearGradient id="nova-logo-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#38bdf8" />
                <stop offset="0.5" stopColor="#818cf8" />
                <stop offset="1" stopColor="#c084fc" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Orbiting micro satellite */}
        {animated && (
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee] animate-ping opacity-75" />
        )}
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span className={`font-syne font-extrabold tracking-tight text-white ${textSizes[size]}`}>
              Nova<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">Hub</span>
            </span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              AI
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export const NovaHubLogo = NovaLogo;
export default NovaLogo;

