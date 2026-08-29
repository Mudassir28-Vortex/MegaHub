import React from 'react';
import { BENCHMARK_METRICS } from '../data/toolsData';
import { Zap, ShieldCheck, Activity, Cpu } from 'lucide-react';

export default function StatsSection() {
  const icons = [Zap, ShieldCheck, Activity, Cpu];

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Container with glowing border */}
      <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-[#070e24]/90 via-[#0a1435]/90 to-[#070e24]/90 backdrop-blur-2xl border border-cyan-500/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {BENCHMARK_METRICS.map((metric, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div
                key={i}
                className={`flex flex-col items-center text-center ${i > 0 ? 'pt-6 sm:pt-0 sm:pl-6' : ''}`}
              >
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-4 text-cyan-400">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-syne font-extrabold text-white tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-sky-400">
                  {metric.value}
                </div>
                <h4 className="text-sm font-syne font-bold text-slate-200 mt-2">
                  {metric.label}
                </h4>
                <p className="text-xs text-slate-400 font-jakarta mt-1">
                  {metric.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
