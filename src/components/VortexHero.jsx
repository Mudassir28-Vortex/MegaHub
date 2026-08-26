import React, { useState } from 'react';
import { 
  MessageSquare, 
  Image as ImageIcon, 
  Code2, 
  AudioLines, 
  Search, 
  Sparkles, 
  Grid, 
  ArrowRight, 
  Zap, 
  Users, 
  ShieldCheck, 
  Bot,
  ExternalLink,
  ChevronRight,
  Layers
} from 'lucide-react';
import { VortexLogo } from './VortexLogo';
import { VortexBackgroundCanvas } from './VortexBackgroundCanvas';
import { AiImageStudioModal } from './AiImageStudioModal';
import { AiVoiceStudioModal } from './AiVoiceStudioModal';
import { AiCodeStudioModal } from './AiCodeStudioModal';
import { AiSearchModal } from './AiSearchModal';
import { PricingModal } from './PricingModal';
import { FeaturesModal } from './FeaturesModal';
import { DocsModal } from './DocsModal';
import { ContactModal } from './ContactModal';
import { AuthModal } from './AuthModal';
import confetti from 'canvas-confetti';

export const VortexHero = ({ onLaunchWorkspace, onSendPromptToWorkspace }) => {
  const [activeNav, setActiveNav] = useState('Home');
  const [activeModal, setActiveModal] = useState(null); // 'image', 'voice', 'code', 'search', 'pricing', 'features', 'docs', 'contact', 'login', 'signup'
  const [user, setUser] = useState(null);

  const navItems = [
    { name: 'Home', action: () => setActiveNav('Home') },
    { name: 'Features', action: () => setActiveModal('features') },
    { name: 'AI Tools', action: () => setActiveModal('features') },
    { name: 'Pricing', action: () => setActiveModal('pricing') },
    { name: 'Docs', action: () => setActiveModal('docs') },
    { name: 'Contact', action: () => setActiveModal('contact') },
  ];

  const handleStartCreating = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#06b6d4', '#a855f7', '#ec4899', '#38bdf8']
    });
    onLaunchWorkspace();
  };

  const handleSendToChat = (text) => {
    onSendPromptToWorkspace(text);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col justify-between bg-[#04060c] text-slate-100 font-sans select-none">
      {/* Dynamic Swirling Vortex Canvas & Cosmic Horizon Background */}
      <VortexBackgroundCanvas />

      {/* Top Navbar */}
      <header className="relative z-30 w-full px-4 sm:px-8 py-4 flex items-center justify-between backdrop-blur-md bg-[#070a14]/40 border-b border-purple-500/15">
        {/* Left: Brand Logo & Title */}
        <div 
          onClick={() => setActiveNav('Home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <VortexLogo size="md" />
          <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
            VortexMax <span className="text-purple-400">AI</span>
          </span>
        </div>

        {/* Center: Nav Pills */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-slate-900/60 border border-purple-500/20 backdrop-blur-xl shadow-inner">
          {navItems.map((item) => {
            const isActive = activeNav === item.name;
            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveNav(item.name);
                  item.action();
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600/80 to-indigo-600/80 text-white shadow-md shadow-purple-600/20 border border-purple-400/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-purple-300 font-medium hidden sm:inline">{user.name}</span>
              <button
                onClick={onLaunchWorkspace}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-xs font-semibold shadow-lg shadow-purple-500/25 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                Workspace <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => setActiveModal('login')}
                className="px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer"
              >
                Login
              </button>
              <button
                onClick={() => setActiveModal('signup')}
                className="px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-purple-600/30 border border-purple-400/30 transition-all cursor-pointer"
              >
                Sign Up
              </button>
            </>
          )}

          {/* Quick toggle to launch workspace */}
          <button
            onClick={onLaunchWorkspace}
            title="Open AI Chat & Workspace"
            className="p-2 rounded-full bg-slate-900/80 hover:bg-purple-900/40 border border-purple-500/30 text-cyan-300 hover:text-cyan-200 transition-colors shadow-sm cursor-pointer ml-1"
          >
            <Bot className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Center Hero Area */}
      <main className="relative z-20 flex-1 flex items-center justify-between px-4 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto w-full">
        
        {/* Left Side Floating Feature Badges */}
        <div className="hidden lg:flex flex-col gap-4 w-60 z-20 animate-fade-in">
          {/* Card 1: AI Chat */}
          <div
            onClick={onLaunchWorkspace}
            className="vortex-card p-3.5 rounded-2xl cursor-pointer group flex items-center gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-105 group-hover:bg-cyan-500/25 transition-all shadow-sm">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 group-hover:text-cyan-300 transition-colors flex items-center gap-1">
                AI Chat
              </div>
              <div className="text-[11px] text-slate-400">Smart conversations</div>
            </div>
          </div>

          {/* Card 2: AI Image */}
          <div
            onClick={() => setActiveModal('image')}
            className="vortex-card p-3.5 rounded-2xl cursor-pointer group flex items-center gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-105 group-hover:bg-purple-500/25 transition-all shadow-sm">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 group-hover:text-purple-300 transition-colors flex items-center gap-1">
                AI Image
              </div>
              <div className="text-[11px] text-slate-400">Generate anything</div>
            </div>
          </div>

          {/* Card 3: AI Code */}
          <div
            onClick={() => setActiveModal('code')}
            className="vortex-card p-3.5 rounded-2xl cursor-pointer group flex items-center gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:scale-105 group-hover:bg-indigo-500/25 transition-all shadow-sm">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 group-hover:text-indigo-300 transition-colors flex items-center gap-1">
                AI Code
              </div>
              <div className="text-[11px] text-slate-400">Code with AI</div>
            </div>
          </div>
        </div>

        {/* Centerpiece Hero Text & Vortex Core */}
        <div className="flex-1 flex flex-col items-center text-center px-4 z-20">
          
          {/* Swirling Vortex Centerpiece with compact 3D floating animation */}
          <div 
            className="mb-3 sm:mb-4 relative flex items-center justify-center cursor-pointer group vortex-hero-logo-3d" 
            onClick={handleStartCreating}
          >
            <VortexLogo size="xl" />
            <div className="absolute inset-0 rounded-full border border-cyan-400/25 animate-pulse-halo" />
          </div>

          {/* Main Title: VortexMax AI in Ultra-Stylish Modern 3D Rainbow (compact & crisp) */}
          <h1 
            id="vortex-hero-main-title"
            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-2.5 stylish-rainbow-3d-text cursor-pointer select-none py-1.5 px-3 uppercase tracking-wider"
          >
            VORTEXMAX AI
          </h1>

          {/* Subtitle in stylish high-contrast gradient style */}
          <p className="text-xs sm:text-sm md:text-base font-semibold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-cyan-200 to-purple-200 mb-2">
            Your AI. Your Creativity. Your Vortex.
          </p>

          {/* Short stylish prompt teaser */}
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto mb-5 leading-relaxed">
            One powerful AI workspace for chatting, creating, coding, imagining and exploring.
          </p>

          {/* CTA Start Creating Button */}
          <div className="flex flex-col items-center gap-3">
            <button
              onClick={handleStartCreating}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-sm sm:text-base font-bold shadow-xl shadow-purple-600/35 border border-purple-400/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer glow-purple"
            >
              Start Creating <ArrowRight className="w-4 h-4" />
            </button>

            {/* Micro Powered By Badge */}
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400/90 font-medium">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>Powered by Advanced AI Models</span>
            </div>
          </div>

          {/* Mobile Grid for quick tool access */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-6 lg:hidden w-full max-w-md">
            {[
              { label: 'Chat', icon: MessageSquare, action: onLaunchWorkspace, color: 'text-cyan-400' },
              { label: 'Image', icon: ImageIcon, action: () => setActiveModal('image'), color: 'text-purple-400' },
              { label: 'Code', icon: Code2, action: () => setActiveModal('code'), color: 'text-indigo-400' },
              { label: 'Tools', icon: Grid, action: () => setActiveModal('features'), color: 'text-teal-400' },
              { label: 'Voice', icon: AudioLines, action: () => setActiveModal('voice'), color: 'text-pink-400' },
              { label: 'Search', icon: Search, action: () => setActiveModal('search'), color: 'text-blue-400' }
            ].map((btn, idx) => {
              const Icon = btn.icon;
              return (
                <button
                  key={idx}
                  onClick={btn.action}
                  className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col items-center gap-1 text-[11px] text-slate-300 hover:text-white"
                >
                  <Icon className={`w-4 h-4 ${btn.color}`} />
                  <span>{btn.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side Floating Feature Badges */}
        <div className="hidden lg:flex flex-col gap-4 w-60 z-20 animate-fade-in">
          {/* Card 4: AI Tools */}
          <div
            onClick={() => setActiveModal('features')}
            className="vortex-card p-3.5 rounded-2xl cursor-pointer group flex items-center gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-teal-400 group-hover:scale-105 group-hover:bg-teal-500/25 transition-all shadow-sm">
              <Grid className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 group-hover:text-teal-300 transition-colors flex items-center gap-1">
                AI Tools
              </div>
              <div className="text-[11px] text-slate-400">All in one place</div>
            </div>
          </div>

          {/* Card 5: AI Voice */}
          <div
            onClick={() => setActiveModal('voice')}
            className="vortex-card p-3.5 rounded-2xl cursor-pointer group flex items-center gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-pink-500/15 border border-pink-500/30 flex items-center justify-center text-pink-400 group-hover:scale-105 group-hover:bg-pink-500/25 transition-all shadow-sm">
              <AudioLines className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 group-hover:text-pink-300 transition-colors flex items-center gap-1">
                AI Voice
              </div>
              <div className="text-[11px] text-slate-400">Realistic voice</div>
            </div>
          </div>

          {/* Card 6: AI Search */}
          <div
            onClick={() => setActiveModal('search')}
            className="vortex-card p-3.5 rounded-2xl cursor-pointer group flex items-center gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-105 group-hover:bg-blue-500/25 transition-all shadow-sm">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 group-hover:text-blue-300 transition-colors flex items-center gap-1">
                AI Search
              </div>
              <div className="text-[11px] text-slate-400">Smart results</div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Stats Dock Bar */}
      <footer className="relative z-30 w-full px-4 sm:px-8 py-3.5 backdrop-blur-xl bg-[#070a14]/60 border-t border-purple-500/15">
        <div className="max-w-4xl mx-auto flex items-center justify-around text-center gap-2 sm:gap-6">
          {/* Stat 1 */}
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-cyan-500/15 text-cyan-400 border border-cyan-500/20">
              <Users className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-xs sm:text-sm font-extrabold text-slate-100 font-mono">10M+</div>
              <div className="text-[10px] text-slate-400">Users</div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-6 w-px bg-slate-800" />

          {/* Stat 2 */}
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-purple-500/15 text-purple-400 border border-purple-500/20">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-xs sm:text-sm font-extrabold text-slate-100 font-mono">500M+</div>
              <div className="text-[10px] text-slate-400">Conversations</div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-6 w-px bg-slate-800" />

          {/* Stat 3 */}
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-xs sm:text-sm font-extrabold text-slate-100 font-mono">99.9%</div>
              <div className="text-[10px] text-slate-400">Uptime</div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-6 w-px bg-slate-800" />

          {/* Stat 4 */}
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-pink-500/15 text-pink-400 border border-pink-500/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-xs sm:text-sm font-extrabold text-slate-100 font-mono">50+</div>
              <div className="text-[10px] text-slate-400">AI Tools</div>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AiImageStudioModal
        isOpen={activeModal === 'image'}
        onClose={() => setActiveModal(null)}
        onSendToChat={handleSendToChat}
      />

      <AiVoiceStudioModal
        isOpen={activeModal === 'voice'}
        onClose={() => setActiveModal(null)}
      />

      <AiCodeStudioModal
        isOpen={activeModal === 'code'}
        onClose={() => setActiveModal(null)}
        onSendToChat={handleSendToChat}
      />

      <AiSearchModal
        isOpen={activeModal === 'search'}
        onClose={() => setActiveModal(null)}
        onSendToChat={handleSendToChat}
      />

      <PricingModal
        isOpen={activeModal === 'pricing'}
        onClose={() => setActiveModal(null)}
      />

      <FeaturesModal
        isOpen={activeModal === 'features'}
        onClose={() => setActiveModal(null)}
        onSelectFeature={(featureKey) => {
          if (featureKey === 'chat' || featureKey === 'workspace') onLaunchWorkspace();
          else setActiveModal(featureKey);
        }}
      />

      <DocsModal
        isOpen={activeModal === 'docs'}
        onClose={() => setActiveModal(null)}
      />

      <ContactModal
        isOpen={activeModal === 'contact'}
        onClose={() => setActiveModal(null)}
      />

      <AuthModal
        isOpen={activeModal === 'login' || activeModal === 'signup'}
        mode={activeModal === 'signup' ? 'signup' : 'login'}
        onClose={() => setActiveModal(null)}
        onAuthSuccess={(authData) => setUser(authData)}
      />
    </div>
  );
};
