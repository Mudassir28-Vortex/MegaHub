import React from 'react';
import { 
  Sparkles, 
  Code2, 
  Film, 
  Image as ImageIcon, 
  Globe, 
  Gamepad2, 
  Bot, 
  ArrowUpRight,
  Zap,
  HelpCircle
} from 'lucide-react';
import MiniAiOrb from './MiniAiOrb';

const SUGGESTIONS = [
  {
    id: 'image',
    title: 'Create an image',
    desc: 'Render photorealistic 8K concept art & sci-fi assets',
    prompt: 'Render a macro photography of an iridescent crystal mechanical dragon with sapphire fiber optics',
    icon: ImageIcon,
    badge: 'Latent Gen-4',
    gradient: 'from-amber-400 to-orange-500',
    borderHover: 'hover:border-amber-400/50 hover:shadow-amber-500/10'
  },
  {
    id: 'video',
    title: 'Create a video',
    desc: 'Produce 4K 60fps cinematic trailers & dynamic motion',
    prompt: 'Generate a 4K cinematic trailer of a cyber city with neon rain and flying vehicles in 2088',
    icon: Film,
    badge: 'Cinema Motion',
    gradient: 'from-pink-500 to-rose-500',
    borderHover: 'hover:border-pink-400/50 hover:shadow-pink-500/10'
  },
  {
    id: 'website',
    title: 'Build a website',
    desc: 'Generate interactive SaaS landing pages with React & Tailwind',
    prompt: 'Create a modern AI SaaS landing page with dark theme, glassmorphism, and responsive components',
    icon: Globe,
    badge: 'Full-Stack UI',
    gradient: 'from-cyan-400 to-blue-500',
    borderHover: 'hover:border-cyan-400/50 hover:shadow-cyan-500/10'
  },
  {
    id: 'game',
    title: 'Build a game',
    desc: 'Synthesize playable 3D WebGL space shooters & physics',
    prompt: 'Build a 3D neon space dodging arcade game with Three.js and collision physics',
    icon: Gamepad2,
    badge: '3D WebGL',
    gradient: 'from-violet-400 to-purple-500',
    borderHover: 'hover:border-purple-400/50 hover:shadow-purple-500/10'
  },
  {
    id: 'code',
    title: 'Write code',
    desc: 'Architect async pipelines, algorithms & microservices',
    prompt: 'Write a high-performance distributed async pipeline in Python with typing and structured logging',
    icon: Code2,
    badge: '40+ Syntaxes',
    gradient: 'from-sky-400 to-indigo-500',
    borderHover: 'hover:border-sky-400/50 hover:shadow-sky-500/10'
  },
  {
    id: 'agent',
    title: 'Deploy AI agents',
    desc: 'Coordinate multi-agent swarms for autonomous research',
    prompt: 'Deploy an autonomous 4-agent swarm to research and synthesize quantum neural networks',
    icon: Bot,
    badge: 'Swarm v4',
    gradient: 'from-indigo-400 to-purple-500',
    borderHover: 'hover:border-indigo-400/50 hover:shadow-indigo-500/10'
  }
];

export const WelcomeScreen = ({ onSelectPrompt, onVoiceOpen }) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6 md:py-10 flex flex-col items-center justify-center text-center select-none">
      {/* Central Interactive AI Orb */}
      <div className="relative mb-5 flex items-center justify-center">
        <MiniAiOrb size="xl" isResponding={false} />
      </div>

      {/* Futuristic Main Greeting */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-syne tracking-tight mb-2 text-white">
        What can I help you{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">
          create?
        </span>
      </h1>

      <p className="text-slate-400 text-sm sm:text-base max-w-lg mb-8 leading-relaxed">
        Nova Hub AI unifies conversational reasoning, full-stack code synthesis, 4K video, 3D WebGL games, and autonomous agent swarms.
      </p>

      {/* Suggestion Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full max-w-3xl">
        {SUGGESTIONS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onSelectPrompt(item.prompt)}
              className={`group text-left p-4 rounded-2xl bg-[#081028]/80 hover:bg-[#0c183d] border border-white/8 ${item.borderHover} transition-all duration-200 hover:shadow-xl flex flex-col justify-between cursor-pointer min-h-[110px]`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-md`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-mono uppercase text-slate-400 px-1.5 py-0.5 rounded bg-white/5 border border-white/5">
                    {item.badge}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </div>

              <div>
                <h3 className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Quick Chips */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs text-slate-500 font-mono">Quick Ask:</span>
        <button
          onClick={() => onSelectPrompt('Explain the difference between quantum bits and classical transistors in simple terms')}
          className="px-3 py-1 rounded-full bg-white/5 hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-400/40 text-xs text-slate-300 hover:text-cyan-200 transition-colors cursor-pointer"
        >
          ⚛️ Quantum vs Classical
        </button>
        <button
          onClick={() => onSelectPrompt('Write a clean TypeScript hook for debounced window resizing with zero lag')}
          className="px-3 py-1 rounded-full bg-white/5 hover:bg-purple-500/15 border border-white/10 hover:border-purple-400/40 text-xs text-slate-300 hover:text-purple-200 transition-colors cursor-pointer"
        >
          ⚡ React Resize Hook
        </button>
        {onVoiceOpen && (
          <button
            onClick={onVoiceOpen}
            className="px-3 py-1 rounded-full bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-xs text-cyan-300 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Zap className="w-3 h-3 text-cyan-400" />
            <span>Launch Live Voice</span>
          </button>
        )}
      </div>
    </div>
  );
};


