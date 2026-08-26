import React from 'react';
import { X, Sparkles, MessageSquare, Image, Code2, AudioLines, Search, Cpu, ShieldCheck, Zap, Layers, RefreshCw } from 'lucide-react';

export const FeaturesModal = ({ isOpen, onClose, onSelectFeature }) => {
  if (!isOpen) return null;

  const features = [
    {
      icon: MessageSquare,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/15 border-cyan-500/30',
      title: 'Contextual AI Chat',
      desc: 'Seamless conversation flow with multi-turn memory, editable prompts, model switching, and real-time streaming tokens.',
      actionKey: 'chat'
    },
    {
      icon: Image,
      color: 'text-purple-400',
      bg: 'bg-purple-500/15 border-purple-500/30',
      title: 'Vortex Image Diffuser',
      desc: '8K prompt-to-image synthesis with artistic presets, aspect ratios, style filters, and instant workspace integration.',
      actionKey: 'image'
    },
    {
      icon: Code2,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/15 border-emerald-500/30',
      title: 'CodePilot Studio',
      desc: 'Full-spectrum developer assistant with syntax highlighting, one-click copy, automated refactoring, and language detection.',
      actionKey: 'code'
    },
    {
      icon: AudioLines,
      color: 'text-pink-400',
      bg: 'bg-pink-500/15 border-pink-500/30',
      title: 'Neural Voice Synthesis',
      desc: 'Lifelike voice generation powered by Web Speech API, with customizable pitch, speed, multiple characters, and waveform visualization.',
      actionKey: 'voice'
    },
    {
      icon: Search,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/15 border-indigo-500/30',
      title: 'Smart Web Grounding',
      desc: 'Real-time search synthesis connecting your questions with verified web sources, key bullet takeaways, and citations.',
      actionKey: 'search'
    },
    {
      icon: ShieldCheck,
      color: 'text-amber-400',
      bg: 'bg-amber-500/15 border-amber-500/30',
      title: 'Encrypted Local Persistence',
      desc: 'All conversation histories, custom models, and tokens stay securely cached in your local browser vault without data leaks.',
      actionKey: 'workspace'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col rounded-3xl border border-purple-500/30 bg-[#0c101c]/95 shadow-2xl glow-vortex text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800/80 bg-gradient-to-r from-purple-950/40 via-slate-900/60 to-cyan-950/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                VortexMax Platform Features
              </h2>
              <p className="text-xs text-slate-400">Everything you need to imagine, build, create, and research in one place</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  onClick={() => {
                    if (onSelectFeature) onSelectFeature(item.actionKey);
                    onClose();
                  }}
                  className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-purple-500/40 hover:bg-slate-900/80 transition-all cursor-pointer group flex items-start gap-4"
                >
                  <div className={`p-3 rounded-xl border shrink-0 ${item.bg} ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                    <span className="inline-block mt-3 text-[11px] font-medium text-purple-400 group-hover:text-cyan-300 transition-colors">
                      Launch Feature &rarr;
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
