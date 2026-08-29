import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, ArrowRight, Wand2, Mic, Paperclip, Code, Film, Image as ImageIcon, Globe, Gamepad2, Bot, Layers } from 'lucide-react';
import { PROMPT_SUGGESTIONS } from '../data/toolsData';

export default function PromptBox({ onSubmitPrompt, initialValue = '' }) {
  const [prompt, setPrompt] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isTypingAnimation, setIsTypingAnimation] = useState(true);
  const inputRef = useRef(null);

  const placeholders = [
    'What do you want to create?',
    'A cinematic 4K video of cyberpunk Tokyo in 2088...',
    'A 3D space dodging physics game in WebGL...',
    'A production-ready SaaS dashboard in React & Tailwind...',
    'An autonomous multi-agent swarm for market analysis...',
    'A hyper-realistic iridescent crystal dragon render...'
  ];

  // Cycle placeholder smoothly every 4 seconds
  useEffect(() => {
    if (isFocused || prompt.length > 0) return;
    const timer = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isFocused, prompt]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    const finalPrompt = prompt.trim() || placeholders[placeholderIndex];
    if (onSubmitPrompt) {
      onSubmitPrompt(finalPrompt, activeCategory);
    }
  };

  const handleSelectSuggestion = (sug) => {
    setPrompt(sug.text);
    setActiveCategory(sug.type);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto relative z-20">
      {/* Outer Glowing Gradient Border Container */}
      <div
        className={`relative p-[2px] rounded-2xl md:rounded-3xl transition-all duration-500 ${
          isFocused
            ? 'bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 shadow-[0_0_50px_rgba(34,211,238,0.35),0_0_80px_rgba(139,92,246,0.3)] scale-[1.01]'
            : 'bg-gradient-to-r from-cyan-500/40 via-purple-500/30 to-blue-500/40 shadow-[0_0_35px_rgba(56,189,248,0.15)] hover:border-cyan-400/60'
        }`}
      >
        {/* Animated perimeter ray beam */}
        <div className="absolute inset-0 rounded-2xl md:rounded-3xl overflow-hidden pointer-events-none">
          <div className="absolute -inset-[100%] bg-[conic-gradient(from_90deg_at_50%_50%,#00000000_50%,#22d3ee_75%,#818cf8_85%,#c084fc_100%)] opacity-40 animate-spin" style={{ animationDuration: '8s' }} />
        </div>

        {/* Inner Glassmorphism Panel */}
        <div className="relative rounded-2xl md:rounded-3xl bg-[#070e24]/90 backdrop-blur-2xl p-4 sm:p-5 md:p-6 border border-white/10">
          {/* Top Quick Mode Selector Chips */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-3 mb-2 scrollbar-none text-xs">
            <span className="text-slate-400 text-[11px] font-mono uppercase tracking-wider pl-1 hidden sm:inline">
              Mode:
            </span>
            {[
              { id: 'all', label: 'Universal AI', icon: Wand2, color: 'text-cyan-400' },
              { id: 'video', label: 'AI Video', icon: Film, color: 'text-pink-400' },
              { id: 'image', label: 'AI Image', icon: ImageIcon, color: 'text-amber-400' },
              { id: 'website', label: 'Website', icon: Globe, color: 'text-emerald-400' },
              { id: 'game', label: '3D Game', icon: Gamepad2, color: 'text-purple-400' },
              { id: 'agent', label: 'AI Agents', icon: Bot, color: 'text-indigo-400' },
              { id: 'code', label: 'Code Gen', icon: Code, color: 'text-blue-400' }
            ].map((mode) => {
              const Icon = mode.icon;
              const isActive = activeCategory === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveCategory(mode.id)}
                  className={`px-3 py-1.5 rounded-full font-medium flex items-center gap-1.5 whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-white border border-cyan-400/50 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                      : 'bg-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/10 border border-white/5'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? mode.color : 'text-slate-400'}`} />
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </div>

          {/* Form & Textarea */}
          <form onSubmit={handleSubmit} className="relative">
            <div className="relative min-h-[70px] sm:min-h-[85px] flex flex-col justify-between">
              <textarea
                ref={inputRef}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                rows={2}
                placeholder={placeholders[placeholderIndex]}
                className="w-full bg-transparent text-white placeholder-slate-500 focus:placeholder-slate-600 text-base sm:text-lg md:text-xl font-sans resize-none outline-none pr-4 scrollbar-none leading-relaxed transition-all"
              />

              {/* Bottom Action Bar */}
              <div className="flex items-center justify-between pt-3 border-t border-white/10 mt-2 gap-2 flex-wrap sm:flex-nowrap">
                {/* Secondary tools */}
                <div className="flex items-center gap-1.5 text-slate-400">
                  <button
                    type="button"
                    title="Voice prompt"
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 hover:text-cyan-300 border border-white/5 transition-colors"
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Attach reference image or dataset"
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 hover:text-cyan-300 border border-white/5 transition-colors"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-mono text-slate-500 pl-2 hidden md:inline">
                    Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300">Enter ↵</kbd> to generate
                  </span>
                </div>

                {/* Large Glowing Create Button */}
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 rounded-xl sm:rounded-2xl font-syne font-bold text-base text-white nova-btn-primary flex items-center justify-center gap-2.5 shadow-[0_0_30px_rgba(34,211,238,0.4)] group cursor-pointer"
                >
                  <Sparkles className="w-5 h-5 text-cyan-200 group-hover:rotate-45 transition-transform duration-300" />
                  <span>Create</span>
                  <ArrowRight className="w-4 h-4 text-cyan-100 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Floating Prompt Suggestion Pills */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-mono text-slate-400 mr-1 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-cyan-400" />
          Try asking:
        </span>
        {PROMPT_SUGGESTIONS.slice(0, 4).map((sug, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSelectSuggestion(sug)}
            className="px-3 py-1 rounded-full text-xs text-slate-300 bg-slate-900/70 hover:bg-slate-800/90 border border-white/10 hover:border-cyan-400/40 hover:text-cyan-200 transition-all duration-200 flex items-center gap-1.5 shadow-sm"
          >
            <span>{sug.icon}</span>
            <span className="truncate max-w-[220px] sm:max-w-xs">{sug.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
