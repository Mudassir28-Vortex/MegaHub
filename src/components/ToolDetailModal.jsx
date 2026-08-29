import React from 'react';
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  Play, 
  ArrowRight, 
  Cpu, 
  Zap, 
  ShieldCheck,
  MessageSquareText, 
  Film, 
  Globe, 
  Gamepad2, 
  Bot, 
  Code2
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

export default function ToolDetailModal({ tool, isOpen, onClose, onLaunchStudio }) {
  if (!isOpen || !tool) return null;

  const IconComponent = iconMap[tool.icon] || Sparkles;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-3xl rounded-3xl bg-[#070e24] border border-cyan-500/30 p-6 sm:p-8 shadow-[0_0_80px_rgba(34,211,238,0.25)] overflow-hidden">
        
        {/* Glow ambient */}
        <div 
          className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-[100px] pointer-events-none"
          style={{ background: tool.borderGlow }}
        />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-start gap-4 sm:gap-5 mb-6">
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tool.gradient} p-0.5 shrink-0 shadow-lg flex items-center justify-center`}>
            <div className="w-full h-full rounded-2xl bg-[#070c20] flex items-center justify-center">
              <IconComponent className="w-8 h-8" style={{ color: tool.accentColor }} />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                {tool.category}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                {tool.badge}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-syne font-extrabold text-white">
              {tool.name}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-slate-300 font-jakarta leading-relaxed mb-6">
          {tool.shortDesc}
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#040817] border border-white/10 mb-6 text-xs font-mono">
          {Object.entries(tool.stats || {}).map(([key, val]) => (
            <div key={key}>
              <span className="text-slate-500 uppercase tracking-wider block text-[10px]">{key}</span>
              <span className="text-cyan-300 font-bold text-sm">{val}</span>
            </div>
          ))}
        </div>

        {/* Capabilities List */}
        <div className="mb-6 space-y-2.5">
          <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
            Engine Capabilities
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {tool.capabilities?.map((cap, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-slate-200 bg-white/5 p-2.5 rounded-xl border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Prompt Box */}
        <div className="p-4 rounded-2xl bg-[#050b1f] border border-cyan-500/20 mb-6">
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block mb-1">
            Example Prompt
          </span>
          <p className="text-xs text-slate-300 font-sans italic">
            "{tool.samplePrompt}"
          </p>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-sm font-medium"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              if (onLaunchStudio) onLaunchStudio(tool);
            }}
            className="px-6 py-2.5 rounded-xl nova-btn-primary font-syne font-bold text-sm text-white flex items-center gap-2 shadow-lg cursor-pointer"
          >
            <Play className="w-4 h-4 text-cyan-200" />
            <span>Launch in Studio</span>
          </button>
        </div>
      </div>
    </div>
  );
}
