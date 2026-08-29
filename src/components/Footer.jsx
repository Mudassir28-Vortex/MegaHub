import React, { useState } from 'react';
import NovaLogo from './NovaLogo';
import { Sparkles, ArrowRight, Github, Twitter, Disc as Discord, Shield, Check, Heart } from 'lucide-react';

export default function Footer({ onNavigate, onLaunchStudio }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#020510] pt-16 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <NovaLogo size="lg" />
            <p className="text-sm text-slate-400 font-jakarta max-w-sm leading-relaxed">
              Nova Hub AI is the unified futuristic generative platform empowering developers, designers, and creators to build games, websites, video, code, and autonomous agents in seconds.
            </p>

            {/* Operational Telemetry Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Nova Clusters Operational</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">Latency: 12ms</span>
            </div>
          </div>

          {/* Col 3: Engines & Tools */}
          <div>
            <h4 className="font-syne font-bold text-white text-sm uppercase tracking-wider mb-4">
              AI Engines
            </h4>
            <ul className="space-y-2.5 text-sm font-sans text-slate-400">
              <li><button onClick={() => onNavigate && onNavigate('tools')} className="hover:text-cyan-300 transition-colors">AI Chat & Reasoning</button></li>
              <li><button onClick={() => onNavigate && onNavigate('tools')} className="hover:text-cyan-300 transition-colors">4K Cinema Video</button></li>
              <li><button onClick={() => onNavigate && onNavigate('tools')} className="hover:text-cyan-300 transition-colors">Ultra-HD Image Studio</button></li>
              <li><button onClick={() => onNavigate && onNavigate('tools')} className="hover:text-cyan-300 transition-colors">Full-Stack Website Builder</button></li>
              <li><button onClick={() => onNavigate && onNavigate('tools')} className="hover:text-cyan-300 transition-colors">3D Game Builder</button></li>
              <li><button onClick={() => onNavigate && onNavigate('tools')} className="hover:text-cyan-300 transition-colors">Autonomous Agent Swarms</button></li>
              <li><button onClick={() => onNavigate && onNavigate('tools')} className="hover:text-cyan-300 transition-colors">Polyglot Code Generator</button></li>
            </ul>
          </div>

          {/* Col 4: Platform */}
          <div>
            <h4 className="font-syne font-bold text-white text-sm uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm font-sans text-slate-400">
              <li><button onClick={() => onNavigate && onNavigate('showcase')} className="hover:text-cyan-300 transition-colors">Showcase Gallery</button></li>
              <li><button onClick={() => onNavigate && onNavigate('pricing')} className="hover:text-cyan-300 transition-colors">Pricing & Plans</button></li>
              <li><button onClick={onLaunchStudio} className="hover:text-cyan-300 transition-colors">Launch Studio</button></li>
              <li><span className="text-slate-500 cursor-not-allowed">API Documentation</span></li>
              <li><span className="text-slate-500 cursor-not-allowed">Enterprise GPU Cluster</span></li>
            </ul>
          </div>

          {/* Col 5: Newsletter */}
          <div>
            <h4 className="font-syne font-bold text-white text-sm uppercase tracking-wider mb-4">
              Stay in the Orbit
            </h4>
            <p className="text-xs text-slate-400 font-jakarta mb-3">
              Subscribe for new model releases, research papers, and platform updates.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@matrix.io"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl nova-btn-primary font-syne font-bold text-xs text-white flex items-center justify-center gap-1.5 shadow-md"
              >
                {subscribed ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Subscribed!</span>
                  </>
                ) : (
                  <>
                    <span>Join Nova Newsletter</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © 2026 <span className="text-slate-300 font-semibold">Nova Hub AI</span>. All rights reserved. Built for the next era of intelligence.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-300 cursor-pointer">Security Audits</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
