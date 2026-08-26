import React, { useState } from 'react';
import { X, BookOpen, Terminal, Code2, Key, HelpCircle, Layers, ArrowRight } from 'lucide-react';
import { CodeBlock } from './CodeBlock';

export const DocsModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('quickstart');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col rounded-3xl border border-purple-500/30 bg-[#0c101c]/95 shadow-2xl glow-vortex text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800/80 bg-gradient-to-r from-purple-950/40 via-slate-900/60 to-cyan-950/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                VortexMax Documentation & Guides
              </h2>
              <p className="text-xs text-slate-400">Quickstart, API SDK references, shortcuts, and best practices</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation tabs & Content */}
        <div className="flex flex-col sm:flex-row flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-full sm:w-56 p-4 border-b sm:border-b-0 sm:border-r border-slate-800 bg-slate-950/40 space-y-1">
            {[
              { id: 'quickstart', label: '🚀 Quickstart Guide' },
              { id: 'api', label: '🔌 API & Streaming SDK' },
              { id: 'shortcuts', label: '⌨️ Keyboard Shortcuts' },
              { id: 'models', label: '🧠 AI Model Architectures' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-purple-500/20 text-cyan-300 border border-purple-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab View */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {activeTab === 'quickstart' && (
              <div className="space-y-4 text-xs text-slate-300">
                <h3 className="text-base font-bold text-slate-100">Getting Started with VortexMax AI</h3>
                <p>VortexMax AI is an integrated workspace bringing chat, code generation, neural voiceover synthesis, image diffusion, and web grounding under a single unified environment.</p>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <h4 className="font-semibold text-cyan-400">1. Instant Prompting</h4>
                  <p>Type your message or prompt directly in the bottom input bar. Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-[10px] text-cyan-300">Enter</kbd> to dispatch.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <h4 className="font-semibold text-purple-400">2. Switching Creative Studios</h4>
                  <p>Use the floating cards on the VortexMax Home view or click the AI Tools button in the chat header to launch the Image Diffuser, Voice Synthesizer, or Code Studio.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <h4 className="font-semibold text-pink-400">3. Customizing Models & Personas</h4>
                  <p>Open the Settings menu from the sidebar or header to adjust temperature, model checkpoints (Gemini 2.5 Flash, Vortex Pro 4), and system personas.</p>
                </div>
              </div>
            )}

            {activeTab === 'api' && (
              <div className="space-y-4 text-xs text-slate-300">
                <h3 className="text-base font-bold text-slate-100">Vortex Client SDK (Node & Python)</h3>
                <p>Connect your existing backend pipelines to VortexMax AI endpoints via the official client:</p>
                
                <CodeBlock
                  language="javascript"
                  value={`import { VortexAI } from '@vortexmax/sdk';

const vortex = new VortexAI({
  apiKey: process.env.VORTEX_API_KEY
});

const response = await vortex.chat.completions.create({
  model: 'vortex-4-ultra',
  messages: [{ role: 'user', content: 'Design a high-concurrency event bus in Rust' }],
  stream: true
});

for await (const chunk of response) {
  process.stdout.write(chunk.choices[0]?.delta?.content || '');
}`}
                />
              </div>
            )}

            {activeTab === 'shortcuts' && (
              <div className="space-y-3 text-xs text-slate-300">
                <h3 className="text-base font-bold text-slate-100">Global Keyboard Shortcuts</h3>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { key: 'Ctrl + N / Cmd + N', desc: 'Create a new conversation session' },
                    { key: 'Enter', desc: 'Send prompt message' },
                    { key: 'Shift + Enter', desc: 'Insert new line in input' },
                    { key: 'Escape', desc: 'Close any active modal or menu' }
                  ].map((s, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                      <span className="text-slate-300">{s.desc}</span>
                      <kbd className="px-2 py-1 rounded-lg bg-slate-800 border border-slate-700 font-mono text-[11px] text-cyan-300">{s.key}</kbd>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'models' && (
              <div className="space-y-4 text-xs text-slate-300">
                <h3 className="text-base font-bold text-slate-100">Available Neural Models</h3>
                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="font-bold text-cyan-400">Vortex-4 Pro (Recommended)</span>
                    <p className="text-slate-400 mt-1">Balanced multimodal flagship model for coding, creative writing, and deep research with sub-100ms first token latency.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="font-bold text-purple-400">Gemini 2.5 Flash</span>
                    <p className="text-slate-400 mt-1">High-throughput reasoning model ideal for quick queries and real-time interactive tasks.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="font-bold text-pink-400">Vortex Diffuser 4.0</span>
                    <p className="text-slate-400 mt-1">Latent diffusion transformer for generating 8K visual assets from textual descriptions.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
