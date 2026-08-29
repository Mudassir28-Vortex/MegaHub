import React, { useState, useEffect } from 'react';
import NovaLogo from './NovaLogo';
import { Sparkles, Menu, X, ArrowUpRight, Cpu, Layers, MessageSquare, Wand2, ShieldCheck, ChevronRight } from 'lucide-react';

export default function Navbar({ activeSection, onNavigate, onLaunchStudio }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'chat', label: 'AI Chat' },
    { id: 'create', label: 'Create' },
    { id: 'tools', label: 'Tools' },
    { id: 'agents', label: 'Agents' },
    { id: 'showcase', label: 'Showcase' },
    { id: 'pricing', label: 'Pricing' }
  ];

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3 bg-[#030712]/80 backdrop-blur-2xl border-b border-white/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]'
          : 'py-5 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <div onClick={() => handleNavClick('home')}>
          <NovaLogo size="md" />
        </div>

        {/* Center: Desktop Navigation Items with Glowing Pill Indicator */}
        <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-inner">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/25 via-indigo-500/25 to-purple-500/25 border border-cyan-400/40 shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all" />
                )}
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action: Studio Launch CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          {/* Quick System Badge (Desktop) */}
          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Nova v4.8 Engine</span>
          </div>

          {/* Launch Studio Button */}
          <button
            type="button"
            onClick={onLaunchStudio}
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl font-syne font-bold text-sm text-white nova-btn-primary shadow-[0_0_20px_rgba(56,189,248,0.3)] group cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-cyan-200 group-hover:rotate-12 transition-transform duration-300" />
            <span>Launch Studio</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-cyan-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-xl bg-slate-900/80 border border-white/10 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-4 top-20 p-5 rounded-3xl bg-[#070e24]/95 backdrop-blur-2xl border border-cyan-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.9)] animate-fade-in z-50">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl text-left font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-400/30'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                </button>
              );
            })}

            <div className="pt-3 border-t border-white/10 mt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLaunchStudio();
                }}
                className="w-full py-3.5 rounded-2xl font-syne font-bold text-sm text-white nova-btn-primary flex items-center justify-center gap-2 shadow-lg"
              >
                <Sparkles className="w-4 h-4 text-cyan-200" />
                <span>Launch Nova Studio</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
