import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  Cpu, 
  ShieldCheck, 
  Globe, 
  Code2, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  ArrowRight,
  Terminal,
  Zap,
  Sparkles
} from 'lucide-react';

export default function AgentSwarmVisualizer() {
  const [isRunning, setIsRunning] = useState(true);
  const [activeStep, setActiveStep] = useState(0);
  const [executionLogs, setExecutionLogs] = useState([
    { time: '00:01.04', agent: 'Coordinator', text: 'Objective initialized: "Build & Deploy WebGL Metaverse Portal"', status: 'success' },
    { time: '00:01.42', agent: 'Researcher', text: 'Scraped 14 Three.js shader repos & optimized vertex buffers', status: 'success' },
    { time: '00:02.18', agent: 'Code Architect', text: 'Generated 1,420 lines of TypeScript with React-Three-Fiber', status: 'success' },
    { time: '00:02.85', agent: 'Security QA', text: 'Ran 48 unit tests. 0 memory leaks. 100% pass rate', status: 'success' },
  ]);

  const agents = [
    {
      id: 'coordinator',
      name: 'Lead Coordinator',
      role: 'Hierarchical DAG Planner',
      icon: Cpu,
      color: '#38bdf8',
      bgGradient: 'from-cyan-500/20 to-blue-500/20',
      status: activeStep === 0 ? 'Active Planning' : 'Coordinated',
      active: activeStep === 0
    },
    {
      id: 'researcher',
      name: 'Live Web Researcher',
      role: 'Browser Automation & RAG',
      icon: Globe,
      color: '#818cf8',
      bgGradient: 'from-blue-500/20 to-indigo-500/20',
      status: activeStep === 1 ? 'Gathering Data' : 'Cached 2.4MB',
      active: activeStep === 1
    },
    {
      id: 'coder',
      name: 'Polyglot Coder',
      role: 'Full-Stack Code Synthesis',
      icon: Code2,
      color: '#c084fc',
      bgGradient: 'from-indigo-500/20 to-purple-500/20',
      status: activeStep === 2 ? 'Synthesizing AST' : 'Zero Errors',
      active: activeStep === 2
    },
    {
      id: 'qa',
      name: 'Autonomous Verifier',
      role: 'Sandbox & Security Audit',
      icon: ShieldCheck,
      color: '#34d399',
      bgGradient: 'from-emerald-500/20 to-teal-500/20',
      status: activeStep === 3 ? 'Running Tests' : 'Verified Safe',
      active: activeStep === 3
    }
  ];

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <section id="agents" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Glow Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono tracking-wider uppercase mb-3">
          <Bot className="w-3.5 h-3.5 text-purple-400" />
          <span>Swarm Architecture</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-syne font-extrabold text-white tracking-tight leading-tight">
          Autonomous AI{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-cyan-300">
            Agent Swarms
          </span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-400 font-jakarta">
          Deploy interconnected specialist agents that collaborate in real-time to solve complex multi-stage objectives with zero human friction.
        </p>
      </div>

      {/* Main Interactive Swarm Hub */}
      <div className="rounded-3xl bg-[#070e24]/90 backdrop-blur-2xl border border-purple-500/25 p-6 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(168,85,247,0.15)]">
        {/* Controls Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-purple-400 shadow-[0_0_10px_#c084fc] animate-ping" />
            <div>
              <h4 className="text-white font-syne font-bold text-base sm:text-lg">Swarm Cluster #7-Orion</h4>
              <p className="text-xs text-slate-400 font-mono">Consensus Protocol: RAFT-Neural • 4 Nodes Active</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-slate-300 flex items-center gap-2 transition-colors"
            >
              {isRunning ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
              <span>{isRunning ? 'Pause Simulation' : 'Resume Simulation'}</span>
            </button>
          </div>
        </div>

        {/* 4 Connected Agent Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 relative">
          {agents.map((agent, index) => {
            const Icon = agent.icon;
            const isActive = agent.active;

            return (
              <div
                key={agent.id}
                className={`relative rounded-2xl p-5 sm:p-6 border transition-all duration-500 flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#0f1b40] border-cyan-400/70 shadow-[0_0_30px_rgba(34,211,238,0.3)] scale-[1.03]'
                    : 'bg-[#0a122c]/70 border-white/10 hover:border-white/20'
                }`}
              >
                {/* Active pulsating beacon */}
                {isActive && (
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    <span className="text-[10px] font-mono text-cyan-300 font-bold uppercase">Processing</span>
                  </div>
                )}

                <div>
                  <div
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4"
                    style={{ borderColor: isActive ? agent.color : undefined }}
                  >
                    <Icon className="w-6 h-6" style={{ color: agent.color }} />
                  </div>

                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                    Node 0{index + 1}
                  </span>
                  <h4 className="text-base sm:text-lg font-syne font-bold text-white mt-1">
                    {agent.name}
                  </h4>
                  <p className="text-xs text-slate-400 font-jakarta mt-1">
                    {agent.role}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500">Status</span>
                  <span
                    className="font-medium"
                    style={{ color: isActive ? '#38bdf8' : '#94a3b8' }}
                  >
                    {agent.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Terminal Telemetry Output */}
        <div className="mt-8 rounded-2xl bg-[#040817] border border-white/10 p-4 sm:p-5 font-mono text-xs text-slate-300 overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3 text-slate-400">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>Real-Time Agent Execution Pipeline</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-emerald-400">
              <Zap className="w-3 h-3" />
              <span>Throughput: 14.8k ops/sec</span>
            </div>
          </div>

          <div className="space-y-2">
            {executionLogs.map((log, i) => (
              <div key={i} className="flex items-start gap-2.5 leading-relaxed">
                <span className="text-slate-500 shrink-0">[{log.time}]</span>
                <span className="text-cyan-400 font-bold shrink-0">[{log.agent}]:</span>
                <span className="text-slate-200">{log.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
