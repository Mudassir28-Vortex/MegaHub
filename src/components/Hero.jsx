import React from 'react';
import AiOrb from './AiOrb';
import PromptBox from './PromptBox';
import { Sparkles, Zap, Shield, ArrowRight, Play, Terminal, Layers } from 'lucide-react';

export default function Hero({ onSubmitPrompt, onExploreTool, onInteractOrb }) {
  return (
    <section className="relative min-h-[92vh] pt-28 sm:pt-36 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Background radial gradient spotlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] sm:h-[600px] bg-gradient-to-b from-cyan-500/10 via-indigo-600/10 to-transparent blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Top Floating Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-xl border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-mono tracking-wide shadow-[0_0_20px_rgba(6,182,212,0.15)] mb-6 sm:mb-8 animate-fade-in">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
          </span>
          <span className="font-semibold">Nova Hub AI 4.8 Core</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300 hidden xs:inline">Next-Gen Autonomous Intelligence</span>
        </div>

        {/* Main Heading with Smooth Fade + Upward Motion */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-syne font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl animate-slide-up">
          Create Anything{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 drop-shadow-[0_0_35px_rgba(56,189,248,0.4)]">
            With AI
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 sm:mt-6 text-base sm:text-xl md:text-2xl font-jakarta text-slate-300 max-w-3xl leading-relaxed font-normal animate-slide-up" style={{ animationDelay: '0.15s' }}>
          One intelligent hub for your ideas, creations, code, images, videos and AI agents.
        </p>

        {/* Center: Futuristic Glowing AI Orb Section */}
        <div className="my-8 sm:my-12 relative w-full flex items-center justify-center animate-fade-in" style={{ animationDelay: '0.25s' }}>
          <AiOrb onInteract={onInteractOrb} />
        </div>

        {/* Large Futuristic Animated AI Prompt Box */}
        <div className="w-full animate-slide-up" style={{ animationDelay: '0.35s' }}>
          <PromptBox onSubmitPrompt={onSubmitPrompt} />
        </div>

        {/* Trust & Capability Metrics Strip */}
        <div className="mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm font-mono text-slate-400 border-t border-white/10 pt-8 w-full max-w-4xl">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span>Sub-Second Latency</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>7 Multimodal Engines</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Autonomous Swarm Architecture</span>
          </div>
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-blue-400" />
            <span>Production-Grade Output</span>
          </div>
        </div>
      </div>
    </section>
  );
}
