import React, { useState } from 'react';
import { X, Lock, Mail, User, Sparkles, ArrowRight, Github } from 'lucide-react';
import { VortexLogo } from './VortexLogo';
import confetti from 'canvas-confetti';

export const AuthModal = ({ isOpen, onClose, mode = 'login', onAuthSuccess }) => {
  const [currentMode, setCurrentMode] = useState(mode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  // Sync mode if changed from props
  React.useEffect(() => {
    setCurrentMode(mode);
  }, [mode]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 }
      });
      if (onAuthSuccess) {
        onAuthSuccess({
          name: name || email.split('@')[0] || 'Vortex Creator',
          email: email || 'creator@vortexmax.ai'
        });
      }
      onClose();
    }, 800);
  };

  const handleGuestLogin = () => {
    if (onAuthSuccess) {
      onAuthSuccess({
        name: 'Vortex Guest',
        email: 'guest@vortexmax.ai'
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-purple-500/30 bg-[#0c101c]/95 shadow-2xl glow-vortex text-slate-100 p-6 sm:p-8">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <VortexLogo size="lg" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-100">
            {currentMode === 'signup' ? 'Create VortexMax Account' : 'Welcome to VortexMax'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {currentMode === 'signup' ? 'Start your journey with unlimited AI creativity' : 'Enter your credentials to access your workspace'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {currentMode === 'signup' && (
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Your Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nova Vortex"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="creator@vortexmax.ai"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 mt-2 rounded-xl bg-gradient-to-r from-purple-600 via-purple-500 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-xs font-semibold shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : (currentMode === 'signup' ? 'Create Free Account' : 'Sign In')}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-4 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800" /></div>
          <span className="relative bg-[#0c101c] px-3 text-[11px] text-slate-500">OR</span>
        </div>

        {/* Social / Guest */}
        <div className="space-y-2">
          <button
            type="button"
            onClick={handleGuestLogin}
            className="w-full py-2 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Continue as Instant Guest
          </button>
        </div>

        {/* Switch mode */}
        <div className="mt-5 text-center text-xs text-slate-400">
          {currentMode === 'signup' ? (
            <>
              Already have an account?{' '}
              <button
                onClick={() => setCurrentMode('login')}
                className="text-cyan-400 hover:underline font-semibold"
              >
                Sign In
              </button>
            </>
          ) : (
            <>
              Don't have an account yet?{' '}
              <button
                onClick={() => setCurrentMode('signup')}
                className="text-cyan-400 hover:underline font-semibold"
              >
                Sign Up Free
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
