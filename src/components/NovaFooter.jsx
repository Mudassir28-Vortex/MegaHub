import React from 'react';
import { Github, Twitter, Disc as Discord, Sparkles, Activity } from 'lucide-react';

export const NovaFooter = () => {
  return (
    <footer className="w-full max-w-6xl mx-auto px-4 py-6 mt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 select-none">
      
      {/* Brand copyright & tagline */}
      <div className="flex items-center gap-2">
        <span className="font-medium text-slate-400">
          © 2026 MegaHub AI
        </span>
        <span className="text-slate-400">•</span>
        <span className="text-slate-400">Smart. Fast. Limitless.</span>
      </div>

      {/* Real-time system telemetry & Social icons */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Operational • 12ms</span>
        </div>

        <div className="flex items-center gap-2.5 text-slate-400">
          <a href="#" className="hover:text-white transition-colors" title="Twitter / X">
            <Twitter className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-white transition-colors" title="GitHub">
            <Github className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-white transition-colors" title="Discord Community">
            <Discord className="w-4 h-4" />
          </a>
        </div>
      </div>

    </footer>
  );
};

export default NovaFooter;
