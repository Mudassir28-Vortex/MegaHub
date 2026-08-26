import React from 'react';
import { Sparkles, Code2, Cpu, FileText, Lightbulb, Zap, ArrowRight } from 'lucide-react';
import { useChat } from '../context/ChatContext';

const PROMPT_CARDS = [
  {
    icon: Code2,
    color: 'from-cyan-500 to-blue-500',
    title: 'Code Pipeline',
    subtitle: 'Write an async Python processing pipeline with logger & error handling',
    prompt: 'Write a modern async Python script with structured logging and error handling for data pipeline processing.'
  },
  {
    icon: Cpu,
    color: 'from-purple-500 to-indigo-500',
    title: 'Architecture Blueprint',
    subtitle: 'Design microservice architecture table & data flow overview',
    prompt: 'Create a microservice system architecture table and data flow pipeline for low-latency streaming.'
  },
  {
    icon: Lightbulb,
    color: 'from-amber-500 to-orange-500',
    title: 'Explain Concepts',
    subtitle: 'Explain quantum computing using an intuitive light switch analogy',
    prompt: 'Explain quantum computing simply with an analogy comparing qubits to light switches.'
  },
  {
    icon: FileText,
    color: 'from-emerald-500 to-teal-500',
    title: 'Technical Specs',
    subtitle: 'Draft a clean product technical specification document format',
    prompt: 'Draft a technical specification document template with key performance indicators and security standards.'
  }
];

export const WelcomeScreen = () => {
  const { sendMessage } = useChat();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-16 flex flex-col items-center justify-center min-h-[70vh] text-center">
      {/* Brand Icon Glow */}
      <div className="relative mb-6 group">
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 opacity-60 blur-xl group-hover:opacity-100 transition duration-500"></div>
        <div className="relative w-20 h-20 rounded-2xl bg-dark-card border border-slate-700/60 flex items-center justify-center shadow-2xl">
          <Sparkles className="w-10 h-10 text-cyan-400 animate-pulse" />
        </div>
      </div>

      {/* Main Greeting */}
      <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
        <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          How can I help you today?
        </span>
      </h1>
      <p className="text-slate-400 text-sm md:text-base max-w-lg mb-10 leading-relaxed">
        MegaHub AI combines high-speed intelligence, live code execution previews, and clean workspace tools.
      </p>

      {/* Starter Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-3xl">
        {PROMPT_CARDS.map((card, idx) => {
          const IconComponent = card.icon;
          return (
            <button
              key={idx}
              onClick={() => sendMessage(card.prompt)}
              className="group text-left p-4 rounded-xl bg-dark-card/60 hover:bg-dark-card border border-dark-border/80 hover:border-cyan-500/40 transition-all duration-200 hover:shadow-xl hover:shadow-cyan-500/5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${card.color} text-white shadow-md`}>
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
