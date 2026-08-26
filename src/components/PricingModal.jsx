import React, { useState } from 'react';
import { X, Check, Zap, Sparkles, Shield, Crown, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

const TIERS = [
  {
    name: 'Starter Vortex',
    price: '$0',
    period: 'forever free',
    desc: 'Perfect for exploring conversational AI and lightweight code generation.',
    highlighted: false,
    badge: null,
    features: [
      'Access to Vortex 3.5 Flash Model',
      'Unlimited standard conversations',
      'Code syntax highlighting & export',
      'Up to 10 AI Image generations / day',
      'Community Discord support'
    ],
    cta: 'Current Plan',
    disabled: true
  },
  {
    name: 'Pro Creator',
    price: '$19',
    period: 'per month',
    desc: 'For power creators, developers, and designers needing unrestricted velocity.',
    highlighted: true,
    badge: 'MOST POPULAR',
    features: [
      'Unlimited VortexMax Ultra & Pro models',
      '8K Multimodal Image Studio (unlimited)',
      'Neural Voice Synthesizer with 20+ voices',
      'Full CodePilot with real-time auto-debug',
      '128k context window memory retention',
      'Priority inference speeds & zero queues',
      'Custom workspace themes & system prompts'
    ],
    cta: 'Upgrade to Pro',
    disabled: false
  },
  {
    name: 'Vortex Enterprise',
    price: '$79',
    period: 'per seat / month',
    desc: 'Enterprise-grade orchestration, dedicated private nodes, and team collaboration.',
    highlighted: false,
    badge: 'TEAM / ENTERPRISE',
    features: [
      'Everything in Pro Creator',
      'Dedicated private GPU inference node',
      'Team shared conversation spaces & prompts',
      'Custom fine-tuned domain models',
      'Enterprise SSO (SAML, Okta, Azure AD)',
      '99.99% uptime SLA with 24/7 dedicated lead'
    ],
    cta: 'Contact Sales',
    disabled: false
  }
];

export const PricingModal = ({ isOpen, onClose }) => {
  const [isAnnual, setIsAnnual] = useState(true);
  const [subscribedTier, setSubscribedTier] = useState(null);

  if (!isOpen) return null;

  const handleSubscribe = (tierName) => {
    setSubscribedTier(tierName);
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#a855f7', '#06b6d4', '#ec4899', '#38bdf8']
    });
    setTimeout(() => {
      alert(`🎉 Welcome to ${tierName}! Your VortexMax AI capabilities have been unlocked.`);
      setSubscribedTier(null);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col rounded-3xl border border-purple-500/30 bg-[#0c101c]/95 shadow-2xl glow-vortex text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800/80 bg-gradient-to-r from-purple-950/40 via-slate-900/60 to-cyan-950/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                Flexible VortexMax AI Plans
              </h2>
              <p className="text-xs text-slate-400">Unlock maximum intelligence, multi-modal synthesis, and limitless imagination</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Annual Toggle */}
          <div className="flex items-center justify-center gap-3">
            <span className={`text-xs font-medium ${!isAnnual ? 'text-slate-200' : 'text-slate-400'}`}>Monthly</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-12 h-6 rounded-full bg-slate-800 p-1 border border-purple-500/40 relative transition-colors"
            >
              <div className={`w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-transform ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
            <span className={`text-xs font-medium flex items-center gap-1.5 ${isAnnual ? 'text-slate-200' : 'text-slate-400'}`}>
              Annual Billing
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                SAVE 20%
              </span>
            </span>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TIERS.map((tier) => {
              const displayPrice = isAnnual && tier.price !== '$0'
                ? `$${Math.round(parseInt(tier.price.replace('$', '')) * 0.8)}`
                : tier.price;

              return (
                <div
                  key={tier.name}
                  className={`relative rounded-2xl p-6 flex flex-col justify-between border transition-all ${
                    tier.highlighted
                      ? 'border-purple-500 bg-gradient-to-b from-purple-950/30 via-slate-900/80 to-slate-950 shadow-xl shadow-purple-500/10'
                      : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                  }`}
                >
                  {tier.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-[10px] font-bold tracking-wider uppercase shadow-md">
                      {tier.badge}
                    </div>
                  )}

                  <div>
                    <h3 className="text-base font-bold text-slate-100">{tier.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 min-h-[32px]">{tier.desc}</p>

                    <div className="my-5 flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-slate-100 font-mono">{displayPrice}</span>
                      <span className="text-xs text-slate-400">/{tier.period}</span>
                    </div>

                    <ul className="space-y-2.5 my-6 text-xs text-slate-300">
                      {tier.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => !tier.disabled && handleSubscribe(tier.name)}
                    disabled={tier.disabled || subscribedTier === tier.name}
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      tier.highlighted
                        ? 'bg-gradient-to-r from-purple-600 via-purple-500 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white shadow-lg shadow-purple-500/25'
                        : tier.disabled
                        ? 'bg-slate-800/60 text-slate-500 cursor-not-allowed'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                    }`}
                  >
                    {subscribedTier === tier.name ? 'Activating...' : tier.cta}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
