import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  Play, 
  Pause, 
  RotateCcw, 
  Download, 
  Share2, 
  Copy, 
  Check, 
  Code, 
  Film, 
  Image as ImageIcon, 
  Globe, 
  Gamepad2, 
  Bot, 
  Sliders, 
  Layers, 
  Zap,
  ArrowRight,
  Maximize2
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function InteractiveStudioModal({ isOpen, onClose, initialPrompt = '', initialTool = 'website' }) {
  const [activeTool, setActiveTool] = useState(initialTool);
  const [prompt, setPrompt] = useState(initialPrompt || 'Create a futuristic cyberpunk dashboard with real-time telemetry and neon glassmorphism');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(100);
  const [currentStepText, setCurrentStepText] = useState('Synthesis Complete');
  const [copied, setCopied] = useState(false);
  const [activeCodeTab, setActiveCodeTab] = useState('App.tsx');

  // Game state for interactive game builder mode
  const [gameState, setGameState] = useState({ score: 140, isPlaying: false, playerX: 50 });

  useEffect(() => {
    if (initialTool) setActiveTool(initialTool);
    if (initialPrompt) setPrompt(initialPrompt);
  }, [initialTool, initialPrompt]);

  if (!isOpen) return null;

  const handleGenerate = () => {
    setIsGenerating(true);
    setGenerationProgress(10);
    setCurrentStepText('Analyzing prompt & latent token embeddings...');

    setTimeout(() => {
      setGenerationProgress(45);
      setCurrentStepText('Synthesizing neural assets & compiling AST shaders...');
    }, 800);

    setTimeout(() => {
      setGenerationProgress(80);
      setCurrentStepText('Rendering high-density viewport & verifying performance...');
    }, 1600);

    setTimeout(() => {
      setGenerationProgress(100);
      setCurrentStepText('Synthesis Complete');
      setIsGenerating(false);
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Safe confetti catch
      }
    }, 2400);
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(sampleCodes[activeCodeTab] || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sampleCodes = {
    'App.tsx': `import React, { useState } from 'react';
import { Sparkles, Activity, Shield, Cpu } from 'lucide-react';

export default function FuturisticDashboard() {
  const [telemetry, setTelemetry] = useState({ cpu: 94.2, latency: '12ms', power: '1.21 GW' });

  return (
    <div className="min-h-screen bg-[#030712] text-white p-8 font-sans">
      <header className="flex justify-between items-center border-b border-cyan-500/20 pb-4">
        <h1 className="text-2xl font-bold text-cyan-400">Nova Telemetry Cluster</h1>
        <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 rounded-full text-xs font-mono">
          Online • 60 FPS
        </span>
      </header>
      <main className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="p-6 rounded-2xl bg-[#0a122e] border border-cyan-500/30">
          <Cpu className="w-8 h-8 text-cyan-400 mb-2" />
          <h3 className="text-slate-400 text-sm font-mono">Neural Engine Load</h3>
          <p className="text-3xl font-bold text-white mt-1">{telemetry.cpu}%</p>
        </div>
      </main>
    </div>
  );
}`,
    'styles.css': `@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n.nova-glow {\n  box-shadow: 0 0 35px rgba(34, 211, 238, 0.4);\n}`,
    'server.ts': `import express from 'express';\n\nconst app = express();\napp.get('/api/telemetry', (req, res) => {\n  res.json({ status: 'nominal', timestamp: Date.now() });\n});\n\napp.listen(3000, () => console.log('Cluster running on port 3000'));`
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-6xl h-[92vh] max-h-[850px] rounded-3xl bg-[#060c20] border border-cyan-500/30 shadow-[0_0_80px_rgba(34,211,238,0.25)] flex flex-col overflow-hidden">
        
        {/* Top Header Bar */}
        <div className="px-6 py-4 bg-[#08102a] border-b border-white/10 flex items-center justify-between flex-wrap gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1px] flex items-center justify-center">
              <div className="w-full h-full rounded-xl bg-[#040817] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-cyan-300" />
              </div>
            </div>
            <div>
              <h3 className="font-syne font-bold text-white text-base sm:text-lg flex items-center gap-2">
                <span>Nova Hub AI Studio</span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  Live Viewport
                </span>
              </h3>
            </div>
          </div>

          {/* Tool Switcher Pills */}
          <div className="hidden md:flex items-center gap-1 p-1 bg-black/40 rounded-2xl border border-white/5 text-xs font-mono">
            {[
              { id: 'website', label: 'Website Builder', icon: Globe },
              { id: 'video', label: 'AI Video', icon: Film },
              { id: 'image', label: 'AI Image', icon: ImageIcon },
              { id: 'game', label: '3D Game', icon: Gamepad2 },
              { id: 'code', label: 'Code Gen', icon: Code },
              { id: 'agent', label: 'AI Agents', icon: Bot }
            ].map((tool) => {
              const Icon = tool.icon;
              const isActive = activeTool === tool.id;
              return (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                  className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/30 to-purple-500/30 text-cyan-300 border border-cyan-400/40 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tool.label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Studio Body: Left Parameter/Prompt Pane + Right Viewport */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          
          {/* Left Controls & Prompt Sidebar (4 cols) */}
          <div className="lg:col-span-4 p-5 sm:p-6 bg-[#070e24] border-r border-white/10 flex flex-col justify-between overflow-y-auto space-y-4">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">
                  Active Creative Prompt
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={4}
                  className="w-full bg-[#040817] border border-cyan-500/20 rounded-2xl p-3.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 resize-none font-sans"
                  placeholder="Describe what you want Nova Hub to create in detail..."
                />
              </div>

              {/* Engine Parameters */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                  <span>Inference Model</span>
                  <span className="text-cyan-300">Nova Ultra 4.8 Core</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                  <span>Resolution / Quality</span>
                  <span className="text-cyan-300">4K Ultra HD • 60 FPS</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                  <span>Guidance Scale</span>
                  <span className="text-cyan-300">7.8 (Optimized)</span>
                </div>
              </div>

              {/* Generation Progress Bar */}
              {isGenerating && (
                <div className="p-3.5 rounded-2xl bg-[#040817] border border-cyan-500/30 space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-cyan-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                      {currentStepText}
                    </span>
                    <span className="text-slate-400">{generationProgress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all duration-300"
                      style={{ width: `${generationProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Generate Trigger */}
            <div className="pt-4 border-t border-white/10">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full py-3.5 rounded-2xl font-syne font-bold text-sm text-white nova-btn-primary flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(34,211,238,0.35)] disabled:opacity-50 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-cyan-200" />
                <span>{isGenerating ? 'Synthesizing...' : 'Regenerate Creation'}</span>
              </button>
            </div>
          </div>

          {/* Right Live Viewport (8 cols) */}
          <div className="lg:col-span-8 bg-[#040817] p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
            
            {/* Viewport Top Controls */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-slate-200 font-semibold uppercase">{activeTool} Viewport</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyCode}
                  className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 flex items-center gap-1.5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Export'}</span>
                </button>
                <button className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300">
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Viewport Content by Active Tool */}
            <div className="flex-1 rounded-2xl bg-[#070e24] border border-white/10 overflow-hidden relative flex flex-col">
              
              {/* 1. Website Builder Mode */}
              {activeTool === 'website' && (
                <div className="w-full h-full p-4 sm:p-6 flex flex-col justify-between bg-gradient-to-b from-[#0a122e] to-[#040817] overflow-y-auto">
                  <div className="border-b border-white/10 pb-4 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                      <div className="w-3 h-3 rounded-full bg-green-400/80" />
                      <span className="text-xs text-slate-400 font-mono ml-2">https://app.novahub.ai/preview</span>
                    </div>
                    <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                      React 19 + Tailwind
                    </span>
                  </div>

                  <div className="my-6 space-y-4">
                    <div className="p-5 rounded-2xl bg-[#0f1b40] border border-cyan-400/30">
                      <h4 className="text-lg font-syne font-bold text-white">Quantum Telemetry Dashboard</h4>
                      <p className="text-xs text-slate-400 font-jakarta mt-1">
                        Real-time AI telemetry feed with sub-second websocket streaming and dark glassmorphism.
                      </p>
                      <div className="grid grid-cols-3 gap-3 mt-4">
                        <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                          <span className="text-[10px] font-mono text-slate-500">THROUGHPUT</span>
                          <p className="text-cyan-400 font-mono font-bold text-sm">4.8k ops/s</p>
                        </div>
                        <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                          <span className="text-[10px] font-mono text-slate-500">ACCURACY</span>
                          <p className="text-purple-400 font-mono font-bold text-sm">99.8%</p>
                        </div>
                        <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                          <span className="text-[10px] font-mono text-slate-500">LATENCY</span>
                          <p className="text-emerald-400 font-mono font-bold text-sm">11ms</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs font-mono text-slate-400 border-t border-white/10 pt-3">
                    <span>Generated in 1.4s</span>
                    <span className="text-cyan-300">Ready for 1-Click Cloud Deploy</span>
                  </div>
                </div>
              )}

              {/* 2. Video Generator Mode */}
              {activeTool === 'video' && (
                <div className="w-full h-full relative flex items-center justify-center bg-black overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&q=80"
                    alt="AI Video Preview"
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40" />

                  {/* Play Button Overlay */}
                  <div className="absolute w-16 h-16 rounded-full bg-cyan-500/20 backdrop-blur-md border border-cyan-400/50 flex items-center justify-center shadow-[0_0_30px_#22d3ee] cursor-pointer hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 text-cyan-200 ml-1" />
                  </div>

                  {/* Video Metadata Bar */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-xs font-mono text-white">
                    <span className="bg-black/60 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                      4K Ultra HD • 60 FPS • 00:15
                    </span>
                    <span className="text-cyan-300">Nova Cinematic Diffusion v4</span>
                  </div>
                </div>
              )}

              {/* 3. Image Generator Mode */}
              {activeTool === 'image' && (
                <div className="w-full h-full relative flex items-center justify-center bg-black overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80"
                    alt="AI Image Preview"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/80 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-syne font-bold text-white">Iridescent Cyber Dragon</p>
                      <p className="text-[11px] font-mono text-slate-400">8192 x 8192px • 16-Bit HDR</p>
                    </div>
                    <button className="px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono">
                      Upscale 8K
                    </button>
                  </div>
                </div>
              )}

              {/* 4. Game Builder Mode (Interactive Arcade Canvas) */}
              {activeTool === 'game' && (
                <div className="w-full h-full bg-[#020512] flex flex-col justify-between p-4 sm:p-6 relative overflow-hidden">
                  <div className="flex justify-between items-center text-xs font-mono text-slate-300 z-10">
                    <span className="text-cyan-300 font-bold">GAME ENGINE: WebGL 3D CANVAS</span>
                    <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      Score: {gameState.score}
                    </span>
                  </div>

                  {/* Interactive space playground */}
                  <div className="my-auto flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-20 h-20 rounded-3xl bg-cyan-500/20 border border-cyan-400 flex items-center justify-center shadow-[0_0_30px_#22d3ee] animate-bounce">
                      <Gamepad2 className="w-10 h-10 text-cyan-300" />
                    </div>
                    <div>
                      <h4 className="text-xl font-syne font-bold text-white">Nova Star Voyager 3D</h4>
                      <p className="text-xs text-slate-400 font-jakarta mt-1">
                        Compiled Three.js physics & shader pipeline running at 60 FPS.
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setGameState(prev => ({ ...prev, score: prev.score + 50 }))}
                        className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/40 text-xs font-mono font-bold"
                      >
                        Fire Plasma Lasers
                      </button>
                      <button
                        onClick={() => setGameState(prev => ({ ...prev, score: 0 }))}
                        className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 text-xs font-mono"
                      >
                        Reset Engine
                      </button>
                    </div>
                  </div>

                  <div className="text-[11px] font-mono text-slate-500 text-center border-t border-white/5 pt-2">
                    Controls: Arrow keys / WASD to fly • Spacebar to pulse
                  </div>
                </div>
              )}

              {/* 5. Code Generator Mode */}
              {activeTool === 'code' && (
                <div className="w-full h-full flex flex-col bg-[#040817]">
                  {/* Code Tabs */}
                  <div className="flex items-center gap-1 px-4 pt-3 border-b border-white/10 bg-[#070e24] text-xs font-mono">
                    {['App.tsx', 'styles.css', 'server.ts'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveCodeTab(tab)}
                        className={`px-4 py-2 rounded-t-xl border-t border-x transition-all ${
                          activeCodeTab === tab
                            ? 'bg-[#040817] text-cyan-300 border-white/10 border-b-transparent'
                            : 'text-slate-400 border-transparent hover:text-slate-200'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* Code View */}
                  <pre className="flex-1 p-4 sm:p-5 overflow-auto text-xs font-mono text-cyan-200/90 leading-relaxed scrollbar-thin">
                    <code>{sampleCodes[activeCodeTab]}</code>
                  </pre>
                </div>
              )}

              {/* 6. AI Agent Mode */}
              {activeTool === 'agent' && (
                <div className="w-full h-full p-5 bg-[#050b1f] flex flex-col justify-between font-mono text-xs overflow-y-auto space-y-3">
                  <div className="flex justify-between items-center border-b border-white/10 pb-3">
                    <span className="text-purple-400 font-bold">Autonomous Swarm Execution Status: SUCCESS</span>
                    <span className="text-emerald-400 font-mono">100% Verified</span>
                  </div>
                  <div className="space-y-2 text-slate-300">
                    <p className="text-slate-500">&gt; Initializing Swarm DAG with 4 Nodes...</p>
                    <p className="text-cyan-300">&gt; [Researcher]: Ingested 12,400 tokens of documentation.</p>
                    <p className="text-purple-300">&gt; [Architect]: Synthesized system blueprints and AST schema.</p>
                    <p className="text-emerald-300">&gt; [Verifier]: Sandboxed execution passed all 48 test suites.</p>
                    <p className="text-white font-bold">&gt; Deployment ready: https://nova-agent-swarm.edge/prod</p>
                  </div>
                  <div className="p-3 rounded-xl bg-black/50 border border-purple-500/30 flex justify-between items-center text-[11px]">
                    <span className="text-slate-400">Total Compute Time: 1.28s</span>
                    <span className="text-cyan-300">Swarm Memory: 0.8GB</span>
                  </div>
                </div>
              )}
            </div>

            {/* Viewport Bottom Action Bar */}
            <div className="mt-4 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Nova Hub AI Neural Studio v4.8</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300"
                >
                  Close
                </button>
                <button
                  onClick={handleGenerate}
                  className="px-4 py-2 rounded-xl nova-btn-primary text-white font-bold"
                >
                  Regenerate
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
