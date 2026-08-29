import React, { useState } from 'react';
import { AI_TOOLS } from '../data/toolsData';
import { 
  MessageSquareText, 
  Film, 
  Sparkles, 
  Globe, 
  Gamepad2, 
  Bot, 
  Code2, 
  ArrowRight, 
  Play, 
  CheckCircle2, 
  Layers,
  Wand2
} from 'lucide-react';

const iconMap = {
  MessageSquareText,
  Film,
  Sparkles,
  Globe,
  Gamepad2,
  Bot,
  Code2
};

export default function AiToolsSection({ onSelectTool, onLaunchStudioWithTool }) {
  const [hoveredToolId, setHoveredToolId] = useState(null);

  return (
    <section id="tools" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono tracking-wider uppercase mb-4">
          <Wand2 className="w-3.5 h-3.5 text-cyan-400" />
          <span>Multimodal Suite</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-syne font-extrabold text-white tracking-tight leading-tight">
          Next-Generation{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">
            AI Creative Tools
          </span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-400 font-jakarta">
          Seven specialized neural engines unified under one intelligent interface. High-fidelity results crafted in seconds.
        </p>
      </div>

      {/* Interactive Tool Cards Grid (7 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {AI_TOOLS.map((tool, index) => {
          const IconComponent = iconMap[tool.icon] || Sparkles;
          const isHovered = hoveredToolId === tool.id;

          return (
            <div
              key={tool.id}
              onMouseEnter={() => setHoveredToolId(tool.id)}
              onMouseLeave={() => setHoveredToolId(null)}
              onClick={() => onSelectTool && onSelectTool(tool)}
              className={`group relative rounded-3xl p-6 sm:p-7 bg-[#0a1026]/75 backdrop-blur-xl border transition-all duration-500 cursor-pointer flex flex-col justify-between overflow-hidden ${
                isHovered
                  ? 'border-cyan-400/50 -translate-y-2 shadow-[0_20px_45px_-10px_rgba(56,189,248,0.25),0_0_30px_rgba(139,92,246,0.15)] bg-[#0e1738]/90'
                  : 'border-white/10 hover:border-white/20 shadow-lg'
              }`}
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Dynamic Light Sweep Beam on Hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at ${isHovered ? '50% 0%' : '50% 100%'}, ${tool.borderGlow}, transparent 70%)`
                }}
              />

              {/* Moving beam ray effect */}
              <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:left-full transition-all duration-1000 pointer-events-none" />

              <div>
                {/* Top Row: Icon + Badge */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${tool.gradient} p-0.5 shadow-lg group-hover:scale-110 transition-transform duration-300 flex items-center justify-center`}
                  >
                    <div className="w-full h-full rounded-2xl bg-[#070c20]/90 backdrop-blur-md flex items-center justify-center">
                      <IconComponent
                        className="w-7 h-7 transition-all duration-300 group-hover:rotate-6"
                        style={{ color: tool.accentColor }}
                      />
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-medium tracking-wide bg-white/5 border border-white/10 text-slate-300 group-hover:border-cyan-400/30 group-hover:text-cyan-300 transition-colors">
                    {tool.badge}
                  </span>
                </div>

                {/* Category & Title */}
                <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-semibold mb-1">
                  {tool.category}
                </div>
                <h3 className="text-xl sm:text-2xl font-syne font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {tool.name}
                </h3>

                {/* Short Description */}
                <p className="mt-2.5 text-sm text-slate-400 font-jakarta leading-relaxed line-clamp-3">
                  {tool.shortDesc}
                </p>

                {/* Key Capabilities Bullet Points */}
                <div className="mt-4 pt-4 border-t border-white/5 space-y-2">
                  {tool.capabilities.slice(0, 2).map((cap, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                      <span className="line-clamp-1">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 group-hover:text-cyan-200">
                  <span>Explore Tool</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onLaunchStudioWithTool) {
                      onLaunchStudioWithTool(tool);
                    }
                  }}
                  className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-200 text-xs font-medium border border-white/10 hover:border-cyan-400/40 transition-all flex items-center gap-1.5"
                >
                  <Play className="w-3 h-3 text-cyan-400" />
                  <span>Launch</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
