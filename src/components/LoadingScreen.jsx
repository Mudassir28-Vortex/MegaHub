import React, { useEffect, useState } from 'react';
import NovaLogo from './NovaLogo';
import { Sparkles, Orbit } from 'lucide-react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(() => {
              if (onComplete) onComplete();
            }, 600);
          }, 300);
          return 100;
        }
        const jump = Math.floor(Math.random() * 25) + 10;
        return Math.min(100, prev + jump);
      });
    }, 180);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020510] transition-opacity duration-700 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background radial glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-purple-600/10 blur-[100px] pointer-events-none" />

      {/* Central Rotating Rings & Pulsing AI Orb */}
      <div className="relative w-48 h-48 flex items-center justify-center mb-8">
        {/* Outward expanding ring */}
        <div className="absolute inset-0 rounded-full border border-cyan-400/40 animate-ping opacity-25" />

        {/* Gyroscopic dashed rotating ring */}
        <div className="absolute inset-2 rounded-full border border-cyan-400/40 border-dashed animate-orb-spin" />

        {/* Counter-rotating purple ring */}
        <div
          className="absolute inset-6 rounded-full border border-purple-400/40 animate-orb-spin-reverse"
          style={{ transform: 'rotateX(55deg)' }}
        />

        {/* Center Pulsing Luminous Orb */}
        <div className="w-24 h-24 rounded-full orb-glow-core animate-orb-pulse flex items-center justify-center shadow-[0_0_50px_rgba(34,211,238,0.6)]">
          <Orbit className="w-10 h-10 text-cyan-200 animate-spin" style={{ animationDuration: '8s' }} />
        </div>
      </div>

      {/* Animated Nova Hub AI Logo */}
      <div className="flex flex-col items-center animate-fade-in">
        <NovaLogo size="lg" animated={true} />
        
        <p className="mt-3 text-xs font-mono text-cyan-300 tracking-widest uppercase">
          Initializing Neural Matrix...
        </p>

        {/* Smooth High-Tech Progress Bar */}
        <div className="w-56 h-1.5 rounded-full bg-slate-900 border border-white/10 mt-5 overflow-hidden p-[1px]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 transition-all duration-300 shadow-[0_0_10px_#22d3ee]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <span className="mt-2 text-[11px] font-mono text-slate-500">
          {progress}%
        </span>
      </div>
    </div>
  );
}
