import React from 'react';

export function NoorLogo({ size = "md", showText = true }) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14",
    xl: "w-20 h-20",
  };

  return (
    <div className="flex items-center gap-3 select-none group cursor-pointer">
      {/* Medallion with Emerald & Gold Glow */}
      <div className={`relative ${sizeClasses[size]} flex items-center justify-center`}>
        {/* Outer subtle glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-500/30 to-amber-400/30 blur-md group-hover:scale-110 transition-transform duration-500" />
        
        {/* Medallion Border */}
        <div className="relative w-full h-full rounded-2xl bg-gradient-to-b from-[#142338] to-[#0a1220] p-[1.5px] border border-amber-400/40 shadow-lg shadow-emerald-950/50 flex items-center justify-center">
          {/* Inner Islamic Pattern / Crescent & Book Symbol */}
          <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-4/5 h-4/5"
          >
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6ee7b7" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>

            {/* Glowing Noor rays */}
            <circle cx="20" cy="20" r="14" stroke="url(#goldGrad)" strokeWidth="0.75" strokeDasharray="2 3" opacity="0.6" />
            
            {/* Elegant Crescent */}
            <path
              d="M21 8C14.3726 8 9 13.3726 9 20C9 26.6274 14.3726 32 21 32C24.4285 32 27.5135 30.5606 29.697 28.243C22.5 28.5 16.5 22.8 17 15.5C17.2 12.6 18.7 10 21 8Z"
              fill="url(#emeraldGrad)"
              opacity="0.9"
            />
            
            {/* Open Quran Book */}
            <path
              d="M14 24C16.5 22.5 19 23 20 23.5C21 23 23.5 22.5 26 24V17C23.5 15.5 21 16 20 16.5C19 16 16.5 15.5 14 17V24Z"
              fill="url(#goldGrad)"
            />
            <path
              d="M20 16.5V25"
              stroke="#0a1220"
              strokeWidth="1"
              strokeLinecap="round"
            />
            
            {/* Star of Noor */}
            <path
              d="M26 11L26.6 12.4L28 13L26.6 13.6L26 15L25.4 13.6L24 13L25.4 12.4L26 11Z"
              fill="#fef08a"
            />
          </svg>
        </div>
      </div>

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="font-syne font-black text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-emerald-300 to-amber-400">
              NOOR AI
            </span>
            <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-md">
              PRO
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-medium tracking-wide -mt-0.5 hidden sm:block">
            Your Ultimate Quran Learning Companion
          </span>
        </div>
      )}
    </div>
  );
}
