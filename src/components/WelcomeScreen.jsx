import React from 'react';
import { Sparkles, Code2, Cpu, FileText, Lightbulb, Zap, ArrowRight, MessageSquare, Image as ImageIcon, Search, AudioLines } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { VortexLogo } from './VortexLogo';

const PROMPT_CARDS = [
  {
    icon: Code2,
    color: 'from-cyan-500 to-blue-500',
    title: 'Code Architecture',
    subtitle: 'Write an async Python processing pipeline with logger & error handling',
    prompt: 'Write a modern async Python script with structured logging and error handling for data pipeline processing.'
  },
  {
    icon: ImageIcon,
    color: 'from-purple-500 to-indigo-500',
    title: 'Visual Diffusion',
    subtitle: 'Describe a cosmic neon vortex portal hovering over crystalline mountain peaks',
    prompt: 'Generate an elaborate concept and visual prompt for a cosmic neon vortex portal in deep space.'
  },
  {
    icon: Search,
    color: 'from-amber-500 to-orange-500',
    title: 'Deep Research Synthesis',
    subtitle: 'Analyze the state of quantum machine learning and neural architectures in 2026',
    prompt: 'Provide a structured deep dive research brief on quantum machine learning and cryogenic computing in 2026.'
  },
  {
    icon: AudioLines,
    color: 'from-pink-500 to-rose-500',
    title: 'Creative Scriptwriting',
    subtitle: 'Draft a futuristic sci-fi movie opening monologue for a cosmic neural navigator',
    prompt: 'Write an atmospheric sci-fi monologue for a neural navigator traversing an uncharted cosmic vortex.'
  }
];

export const WelcomeScreen = ({ onOpenTool }) => {
  const { sendMessage } = useChat();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-14 flex flex-col items-center justify-center min-h-[70vh] text-center">
      {/* Brand Icon Glow */}
      <div className="relative mb-5 group cursor-pointer">
        <VortexLogo size="xl" />
      </div>

      {/* Main Greeting */}
      <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-2">
        <span className="bg-gradient-to-r from-white via-purple-200 to-cyan-300 bg-clip-text text-transparent">
          Welcome to VortexMax AI
        </span>
      </h1>
      <p className="text-slate-400 text-xs md:text-sm max-w-lg mb-8 leading-relaxed">
        Your unified workspace for intelligent conversations, code generation, neural voice synthesis, and visual diffusion.
      </p>

      {/* Starter Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-3xl">
        {PROMPT_CARDS.map((card, idx) => {
          const IconComponent = card.icon;
          return (
            <button
              key={idx}
              onClick={() => sendMessage(card.prompt)}
              className="group text-left p-4 rounded-2xl bg-dark-card/60 hover:bg-dark-card border border-dark-border/80 hover:border-purple-500/50 transition-all duration-200 hover:shadow-xl hover:shadow-purple-500/10 flex flex-col justify-between cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-xl bg-gradient-to-br ${card.color} text-white shadow-md`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {card.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

