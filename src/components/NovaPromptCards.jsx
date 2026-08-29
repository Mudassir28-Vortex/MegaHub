import React from 'react';
import { 
  Zap, 
  Gamepad2, 
  Image as ImageIcon, 
  BookOpen, 
  Code2, 
  PlaySquare, 
  Lightbulb,
  Sparkles
} from 'lucide-react';

export const NovaPromptCards = ({ onSelectPrompt }) => {
  const PROMPTS = [
    {
      id: 'p1',
      title: 'Create a YouTube thumbnail for Minecraft',
      category: 'Design & Image',
      icon: Gamepad2,
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
      prompt: 'Create an epic high-contrast YouTube thumbnail for a modern survival Minecraft build with neon lighting and dramatic depth.'
    },
    {
      id: 'p2',
      title: 'Design a futuristic AI dashboard',
      category: 'UI/UX & Design',
      icon: ImageIcon,
      color: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
      prompt: 'Design a modern glassmorphic futuristic AI dashboard in Tailwind CSS and React with dark cyber aesthetics, real-time charts, and telemetry indicators.'
    },
    {
      id: 'p3',
      title: 'Write a story about a time traveler',
      category: 'Creative Writing',
      icon: BookOpen,
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      prompt: 'Write an immersive science fiction short story about a time traveler who accidentally visits Earth in the year 3042 and discovers a sentient ocean planet.'
    },
    {
      id: 'p4',
      title: 'Build a simple website in HTML & CSS',
      category: 'Web Development',
      icon: Code2,
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
      prompt: 'Build a modern responsive landing page for a creative agency with clean semantic HTML, Tailwind CSS, a hero section, and pricing tiers.'
    },
    {
      id: 'p5',
      title: 'Make a short video idea for YouTube',
      category: 'Video Scripting',
      icon: PlaySquare,
      color: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
      prompt: 'Generate 5 viral YouTube Shorts and TikTok video concepts with hooks, pacing, B-roll suggestions, and call-to-actions about AI breakthroughs.'
    },
    {
      id: 'p6',
      title: 'Explain AI in simple words',
      category: 'Education & Concepts',
      icon: Lightbulb,
      color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
      prompt: 'Explain Artificial Intelligence, neural networks, and LLMs in simple, intuitive analogies that anyone without a tech background can easily understand.'
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 my-6 select-none">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-3.5 px-1">
        <Zap className="w-4 h-4 text-blue-400 fill-blue-400" />
        <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
          Try these prompts
        </h2>
      </div>

      {/* 2-Column / 3-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {PROMPTS.map((item) => {
          const IconComp = item.icon;
          return (
            <div
              key={item.id}
              onClick={() => onSelectPrompt && onSelectPrompt(item.prompt, item.title)}
              className="group relative rounded-2xl bg-[#090f28]/60 hover:bg-[#0d163a]/90 backdrop-blur-xl border border-white/[0.07] hover:border-indigo-400/40 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-950/30 cursor-pointer flex items-center gap-3.5"
            >
              {/* Icon Container */}
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0 transition-transform group-hover:scale-105 ${item.color}`}>
                <IconComp className="w-5 h-5" />
              </div>

              {/* Title */}
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-[13px] font-semibold text-slate-200 group-hover:text-white transition-colors leading-snug line-clamp-2">
                  {item.title}
                </p>
                <span className="text-[10px] text-slate-400 font-mono">
                  {item.category}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NovaPromptCards;
