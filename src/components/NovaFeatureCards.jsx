import React from 'react';
import { 
  MessageSquare, 
  Image as ImageIcon, 
  Code2, 
  Play, 
  Briefcase, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const NovaFeatureCards = ({ onSelectCard }) => {
  const CARDS = [
    {
      id: 'chat',
      title: 'AI Chat',
      desc: 'Smart conversations with advanced AI models',
      icon: MessageSquare,
      color: 'blue',
      iconBg: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      arrowBorder: 'border-blue-500/30 text-blue-400 group-hover:bg-blue-600 group-hover:text-white',
      glow: 'from-blue-600/15',
      toolType: 'chat'
    },
    {
      id: 'image',
      title: 'Image Studio',
      desc: 'Generate, edit, and enhance images',
      icon: ImageIcon,
      color: 'purple',
      iconBg: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      arrowBorder: 'border-purple-500/30 text-purple-400 group-hover:bg-purple-600 group-hover:text-white',
      glow: 'from-purple-600/15',
      toolType: 'image'
    },
    {
      id: 'code',
      title: 'Code Assistant',
      desc: 'Write, debug, and optimize code faster',
      icon: Code2,
      color: 'amber',
      iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      arrowBorder: 'border-amber-500/30 text-amber-400 group-hover:bg-amber-600 group-hover:text-white',
      glow: 'from-amber-600/15',
      toolType: 'code'
    },
    {
      id: 'video',
      title: 'Video Studio',
      desc: 'Create videos with AI magic in seconds',
      icon: Play,
      color: 'pink',
      iconBg: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
      arrowBorder: 'border-pink-500/30 text-pink-400 group-hover:bg-pink-600 group-hover:text-white',
      glow: 'from-pink-600/15',
      toolType: 'video'
    },
    {
      id: 'tools',
      title: 'AI Tools',
      desc: 'Powerful tools for productivity and automation',
      icon: Briefcase,
      color: 'emerald',
      iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      arrowBorder: 'border-emerald-500/30 text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white',
      glow: 'from-emerald-600/15',
      toolType: 'tools'
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 my-6 select-none">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {CARDS.map((card) => {
          const IconComp = card.icon;
          return (
            <div
              key={card.id}
              onClick={() => onSelectCard && onSelectCard(card)}
              className="group relative rounded-2xl bg-[#090f28]/70 hover:bg-[#0d163a]/90 backdrop-blur-xl border border-white/[0.08] hover:border-white/20 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-950/40 cursor-pointer flex flex-col justify-between min-h-[148px]"
            >
              {/* Subtle Ambient Hover Glow */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${card.glow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

              {/* Top Row: Icon */}
              <div className="flex items-center justify-between relative z-10 mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shadow-inner ${card.iconBg}`}>
                  <IconComp className="w-5 h-5" />
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10 space-y-1">
                <h3 className="text-sm font-bold text-white group-hover:text-indigo-200 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-400 leading-snug line-clamp-2">
                  {card.desc}
                </p>
              </div>

              {/* Bottom Right Arrow Button */}
              <div className="flex justify-end pt-2 relative z-10">
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-200 ${card.arrowBorder}`}>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NovaFeatureCards;
