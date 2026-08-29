import React, { useState, useEffect } from 'react';
import { Sparkles, Zap, Cpu, Orbit } from 'lucide-react';

export default function AiOrb({ onInteract }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20;
      const y = (e.clientY / innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div
      className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[440px] md:h-[440px] mx-auto flex items-center justify-center select-none cursor-pointer group"
      onClick={onInteract}
      style={{
        transform: `perspective(1000px) rotateY(${mousePos.x * 0.8}deg) rotateX(${-mousePos.y * 0.8}deg)`,
        transition: 'transform 0.2s cubic-bezier(0.2, 0, 0.2, 1)'
      }}
    >
      {/* 1. Outward Expanding Light Waves / Energy Rings */}
      <div className="absolute inset-0 rounded-full border border-cyan-400/30 animate-ring-expand pointer-events-none" />
      <div className="absolute inset-0 rounded-full border border-purple-500/25 animate-ring-expand-delayed pointer-events-none" />
      <div className="absolute inset-4 rounded-full border border-indigo-400/20 animate-ring-expand pointer-events-none" style={{ animationDelay: '1s' }} />

      {/* 2. Deep Atmospheric Glow Layers */}
      <div className="absolute w-[120%] h-[120%] rounded-full bg-cyan-500/15 blur-3xl group-hover:bg-cyan-500/25 transition-all duration-700 pointer-events-none" />
      <div className="absolute w-[100%] h-[100%] rounded-full bg-purple-600/20 blur-2xl group-hover:bg-purple-600/30 transition-all duration-700 pointer-events-none" />
      <div className="absolute w-[80%] h-[80%] rounded-full bg-blue-600/25 blur-xl pointer-events-none" />

      {/* 3. Outer Gyroscopic Orbit Ring (Cyan) */}
      <div className="absolute inset-2 sm:inset-4 rounded-full border border-cyan-400/30 border-dashed animate-orb-spin pointer-events-none">
        {/* Ring Satellite Nodes */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee] flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
      </div>

      {/* 4. Middle Elliptical Orbit Ring (Purple / Indigo) */}
      <div
        className="absolute inset-8 sm:inset-12 rounded-full border border-purple-400/40 animate-orb-spin-reverse pointer-events-none"
        style={{
          transform: 'rotateX(65deg) rotateY(20deg)',
          boxShadow: '0 0 25px rgba(168, 85, 247, 0.2)'
        }}
      >
        <div className="absolute top-0 left-1/4 w-3 h-3 rounded-full bg-purple-300 shadow-[0_0_14px_#c084fc]" />
        <div className="absolute bottom-0 right-1/4 w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_8px_#f472b6]" />
      </div>

      {/* 5. Inner Diagonal Orbit Ring (Blue / Emerald) */}
      <div
        className="absolute inset-14 sm:inset-16 rounded-full border border-blue-400/35 animate-orb-spin pointer-events-none"
        style={{
          transform: 'rotateX(30deg) rotateY(60deg)',
          animationDuration: '16s'
        }}
      >
        <div className="absolute right-0 top-1/2 w-2.5 h-2.5 rounded-full bg-blue-300 shadow-[0_0_10px_#60a5fa]" />
      </div>

      {/* 6. Core Glowing AI Orb Sphere */}
      <div className="relative w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-full orb-glow-core animate-orb-pulse flex items-center justify-center shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-105">
        {/* Plasma Wave Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/40 via-purple-600/40 to-transparent mix-blend-overlay animate-orb-spin opacity-80" />
        
        {/* Hexagonal / Neural Grid Texture */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:12px_12px] opacity-40" />

        {/* Specular Highlight Gloss */}
        <div className="absolute top-3 left-6 w-16 h-10 sm:w-20 sm:h-12 bg-white/40 rounded-full blur-[6px] transform -rotate-45 pointer-events-none" />

        {/* Center Futuristic Core Icon */}
        <div className="relative z-10 flex flex-col items-center justify-center text-white text-center">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-black/30 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-lg group-hover:border-cyan-300 transition-colors duration-300">
            <Orbit className="w-6 h-6 sm:w-7 sm:h-7 text-cyan-200 animate-spin" style={{ animationDuration: '10s' }} />
          </div>
          <span className="mt-1.5 text-[11px] font-mono tracking-widest uppercase text-cyan-200 font-bold drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
            NOVA CORE
          </span>
        </div>
      </div>

      {/* 7. Floating Micro Satellite Badges */}
      <div className="absolute -top-2 -left-4 sm:top-2 sm:left-0 px-3 py-1 rounded-full bg-slate-900/85 backdrop-blur-md border border-cyan-500/30 text-cyan-300 text-xs font-mono font-medium flex items-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.2)] animate-float-slow">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
        <span>Quantum v4.8</span>
      </div>

      <div className="absolute -bottom-2 -right-4 sm:bottom-4 sm:right-2 px-3 py-1 rounded-full bg-slate-900/85 backdrop-blur-md border border-purple-500/30 text-purple-300 text-xs font-mono font-medium flex items-center gap-1.5 shadow-[0_0_15px_rgba(168,85,247,0.2)] animate-float-delayed">
        <Cpu className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
        <span>2M Context Hub</span>
      </div>

      <div className="absolute top-1/2 -right-6 sm:-right-8 -translate-y-1/2 px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md border border-indigo-500/30 text-indigo-300 text-[11px] font-mono font-medium flex items-center gap-1 shadow-[0_0_15px_rgba(99,102,241,0.2)] hidden sm:flex animate-float-slow">
        <Zap className="w-3 h-3 text-indigo-400" />
        <span>60 FPS Gen</span>
      </div>
    </div>
  );
}
