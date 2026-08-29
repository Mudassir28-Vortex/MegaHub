import React, { useState } from 'react';
import { PRICING_PLANS } from '../data/toolsData';
import { Sparkles, Check, ArrowRight, Zap } from 'lucide-react';

export default function PricingSection({ onSelectPlan }) {
  const [billingCycle, setBillingCycle] = useState('monthly');

  return (
    <section id="pricing" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono tracking-wider uppercase mb-3">
          <Zap className="w-3.5 h-3.5 text-cyan-400" />
          <span>Flexible Plans</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-syne font-extrabold text-white tracking-tight">
          Supercharge Your Workflow with{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
            Nova Pro
          </span>
        </h2>
        <p className="mt-4 text-slate-400 font-jakarta text-base sm:text-lg">
          Start for free, scale with dedicated GPU inference nodes and unlimited creation pipelines.
        </p>

        {/* Monthly / Annual Toggle */}
        <div className="mt-8 inline-flex items-center p-1.5 rounded-2xl bg-[#091129] border border-white/10 text-xs font-mono">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-2 rounded-xl transition-all ${
              billingCycle === 'monthly'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              billingCycle === 'annual'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>Annual Billing</span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
              Save 25%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {PRICING_PLANS.map((plan) => {
          const isPro = plan.popular;
          const displayPrice = billingCycle === 'annual' && plan.price !== '$0'
            ? `$${Math.round(parseInt(plan.price.replace('$', '')) * 0.75)}`
            : plan.price;

          return (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-500 ${
                isPro
                  ? 'bg-gradient-to-b from-[#0c183a] via-[#09122c] to-[#060c20] border-2 border-cyan-400 shadow-[0_0_50px_rgba(34,211,238,0.25)] scale-[1.02]'
                  : 'bg-[#091129]/80 border border-white/10 hover:border-white/20'
              }`}
            >
              {isPro && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-syne font-bold text-xs shadow-lg uppercase tracking-wider">
                  {plan.badge}
                </div>
              )}

              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-syne font-bold text-white">{plan.name}</h3>
                </div>

                <p className="text-xs text-slate-400 font-jakarta min-h-[36px]">
                  {plan.description}
                </p>

                <div className="my-6 pb-6 border-b border-white/10">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-syne font-extrabold text-white">
                      {displayPrice}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      /{plan.period}
                    </span>
                  </div>
                </div>

                {/* Features list */}
                <div className="space-y-3.5">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                    What's included:
                  </span>
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-200">
                      <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <button
                  onClick={() => onSelectPlan && onSelectPlan(plan)}
                  className={`w-full py-3.5 rounded-2xl font-syne font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isPro
                      ? 'nova-btn-primary text-white shadow-[0_0_25px_rgba(34,211,238,0.35)]'
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                  }`}
                >
                  <span>{plan.buttonText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
