import React, { useState } from 'react';
import { X, Check, Zap, Sparkles, Shield, Crown, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const TIERS = [
  {
    name: 'Nova Starter',
    price: '$0',
    period: 'forever free',
    desc: 'Perfect for fast queries, everyday code writing, and exploring multimodal models.',
    highlighted: false,
    badge: null,
    features: [
      'Access to Nova-1 & GPT-4o Mini',
      'Unlimited standard conversations',
      'Code syntax highlighting & live sandbox export',
      'Up to 15 AI Image generations / day',
      'Standard community support'
    ],
    cta: 'Current Plan',
    disabled: true
  },
  {
    name: 'NovaHub Pro',
    price: '$20',
    period: 'per month',
    desc: 'For builders, researchers, creators & developers who require peak intelligence.',
    highlighted: true,
    badge: 'MOST POPULAR',
    features: [
      'Unlimited access to Nova-1 Ultra, GPT-4o & Claude 3.7',
      '2M Token Context Memory with Gemini 2.5 Pro',
      '8K Ultra-HD Image Studio & Video Diffusion Studio',
      'Real-Time Full-Duplex Neural Voice Mode',
      'Autonomous Multi-Agent Swarm Orchestrator',
      'Priority GPU inference speed & zero wait time',
      'Full export to ZIP, GitHub & HTML'
    ],
    cta: 'Upgrade to NovaHub Pro',
    disabled: false
  },
  {
    name: 'Enterprise Ultra',
    price: '$89',
    period: 'per seat / month',
    desc: 'Dedicated enterprise infrastructure, custom fine-tuned weights, and team vaults.',
    highlighted: false,
    badge: 'ENTERPRISE',
    features: [
      'Everything in NovaHub Pro',
      'Dedicated private GPU cluster with custom SLA',
      'Team workspace & shared prompt repository',
      'Custom fine-tuned domain models & fine-tuning API',
      'SOC2 Type II & Enterprise SAML / SSO',
      '24/7 dedicated solutions engineering team'
    ],
    cta: 'Contact Enterprise',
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
      particleCount: 80,
      spread: 75,
      origin: { y: 0.5 },
      colors: ['#3b82f6', '#8b5cf6', '#ec4899', '#38bdf8']
    });
    setTimeout(() => {
      setSubscribedTier(null);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col rounded-3xl border border-indigo-500/30 bg-[#090f28]/95 shadow-2xl text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.08] bg-gradient-to-r from-blue-950/40 via-indigo-950/60 to-purple-950/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                Upgrade to NovaHub AI Pro
              </h2>
              <p className="text-xs text-slate-400">Unlock more power, premium models, unlimited studios & priority inference</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors"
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
              className="w-12 h-6 rounded-full bg-slate-800 p-1 border border-indigo-500/40 relative transition-colors cursor-pointer"
            >
              <div className={`w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-transform ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`} />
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
                      ? 'border-indigo-500/80 bg-gradient-to-b from-indigo-950/40 via-[#0a102e] to-[#060a1e] shadow-xl shadow-indigo-500/20'
                      : 'border-white/[0.08] bg-[#070c22]/60 hover:border-white/20'
                  }`}
                >
                  {tier.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-[10px] font-bold tracking-wider uppercase shadow-md">
                      {tier.badge}
                    </div>
                  )}

                  <div>
                    <h3 className="text-base font-bold text-slate-100">{tier.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 min-h-[32px]">{tier.desc}</p>

                    <div className="my-5 flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-white font-mono">{displayPrice}</span>
                      <span className="text-xs text-slate-400">/{tier.period}</span>
                    </div>

                    <ul className="space-y-2.5 my-6 text-xs text-slate-300">
                      {tier.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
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
                        ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-600/30'
                        : tier.disabled
                        ? 'bg-white/[0.05] text-slate-500 cursor-not-allowed'
                        : 'bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 hover:text-white border border-white/[0.08]'
                    }`}
                  >
                    {subscribedTier === tier.name ? 'Activating Pro...' : tier.cta}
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

export default PricingModal;
