import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Cpu, 
  Zap, 
  Copy, 
  Check, 
  RotateCcw, 
  Terminal, 
  Globe, 
  Code2,
  ChevronDown
} from 'lucide-react';

export default function AiChatSection() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hello! I am **Nova Intelligence 4.8**, your unified AI assistant. I can write full-stack code, architect autonomous agent swarms, synthesize 4K cinematic scenes, or solve complex logic problems. What would you like to explore today?`
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedModel, setSelectedModel] = useState('Nova Ultra 4.8 (Fast Reasoning)');
  const [copiedIndex, setCopiedIndex] = useState(null);
  const messagesEndRef = useRef(null);

  const samplePrompts = [
    'How does Nova Hub coordinate autonomous multi-agent swarms?',
    'Write a high-performance WebGL vertex shader for an animated glowing black hole.',
    'Explain the algorithmic architecture behind 60fps generative video diffusion.',
    'Compare monolithic AI models with distributed task-specialized swarms.'
  ];

  const handleSend = (textToSend) => {
    const query = textToSend || inputMessage.trim();
    if (!query || isGenerating) return;

    const userMsg = { role: 'user', content: query };
    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsGenerating(true);

    // Simulate sophisticated streaming AI reasoning
    setTimeout(() => {
      let responseText = '';
      if (query.toLowerCase().includes('agent') || query.toLowerCase().includes('swarm')) {
        responseText = `### 🧠 Nova Autonomous Multi-Agent Coordination\n\nNova Hub AI utilizes a **hierarchical DAG-orchestration engine** to manage multi-agent swarms:\n\n1. **Lead Coordinator Agent**: Deconstructs high-level objectives into parallel task graphs.\n2. **Specialized Workers**: Directs isolated containers for research, code synthesis, image generation, and validation.\n3. **Consensus & Verification**: Cross-validates outputs with automated AST linting and sandboxed test suites before merging.\n\n\`\`\`typescript\ninterface SwarmNode {\n  id: string;\n  role: 'architect' | 'synthesizer' | 'verifier';\n  state: 'idle' | 'executing' | 'consensus';\n  latencyMs: number;\n}\n\`\`\`\n\n*Would you like to deploy an agent workflow in the studio?*`;
      } else if (query.toLowerCase().includes('shader') || query.toLowerCase().includes('webgl') || query.toLowerCase().includes('code')) {
        responseText = `### 🌌 Nova GLSL High-Performance Shader\n\nHere is an optimized fragment shader with procedural gravitational lensing:\n\n\`\`\`glsl\nprecision highp float;\nuniform vec2 u_resolution;\nuniform float u_time;\n\nvoid main() {\n    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);\n    float dist = length(uv);\n    float distortion = 0.2 / (dist + 0.15);\n    vec2 distortedUV = uv * (1.0 - distortion * 0.4);\n    \n    // Procedural accretion disk glow\n    vec3 color = vec3(0.1, 0.6, 1.0) * (0.05 / abs(dist - 0.35));\n    color += vec3(0.8, 0.2, 0.9) * sin(atan(distortedUV.y, distortedUV.x) * 4.0 + u_time * 2.0);\n    gl_FragColor = vec4(color, 1.0);\n}\n\`\`\`\n\n*Compiled and verified for 60+ FPS execution in WebGL2!*`;
      } else {
        responseText = `### ⚡ Nova Intelligence Synthesis\n\nNova Hub AI operates on a **hybrid mixture-of-experts (MoE)** architecture delivering sub-15ms first-token latency with 2M token context window.\n\n* **Multimodal Core**: Native cross-attention between token embeddings, audio waveforms, and pixel tensors.\n* **Autonomous Tooling**: Dynamic sandboxed code execution, browser automation, and API invocation.\n* **Zero Latency Edge**: Hosted across globally distributed GPU clusters.\n\nHow can Nova assist you with your next creation?`;
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: responseText }]);
      setIsGenerating(false);
    }, 900);
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard?.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating]);

  return (
    <section id="chat" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono tracking-wider uppercase mb-3">
          <Bot className="w-3.5 h-3.5 text-indigo-400" />
          <span>Interactive Playground</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-syne font-extrabold text-white tracking-tight">
          Experience{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-400">
            Nova AI Chat
          </span>
        </h2>
        <p className="mt-3 text-slate-400 font-jakarta text-base sm:text-lg">
          Test real-time conversational reasoning, polyglot coding, and autonomous workflow design.
        </p>
      </div>

      {/* Main Terminal Chat Interface */}
      <div className="rounded-3xl bg-[#070e24]/90 backdrop-blur-2xl border border-cyan-500/25 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(34,211,238,0.1)] overflow-hidden">
        {/* Chat Header Bar */}
        <div className="px-5 py-3.5 bg-[#0a1433]/80 border-b border-white/10 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-pulse" />
            <div className="flex items-center gap-2">
              <span className="font-syne font-bold text-white text-sm">Nova Chat Console</span>
              <span className="text-[11px] font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/30">
                v4.8 Flash
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            {/* Model Selector */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-slate-300">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>{selectedModel}</span>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 text-emerald-400">
              <Zap className="w-3.5 h-3.5" />
              <span>180 Tokens/sec</span>
            </div>
          </div>
        </div>

        {/* Message Stream */}
        <div className="p-4 sm:p-6 min-h-[340px] max-h-[460px] overflow-y-auto space-y-4 font-sans text-sm scrollbar-thin">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1px] shrink-0 shadow-md">
                  <div className="w-full h-full rounded-xl bg-[#070c20] flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-cyan-300" />
                  </div>
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-r from-cyan-600/30 to-blue-600/30 border border-cyan-400/40 text-slate-100 shadow-md'
                    : 'bg-[#0c1636]/90 border border-white/10 text-slate-200 shadow-lg'
                }`}
              >
                <div className="whitespace-pre-wrap font-sans text-sm space-y-2">
                  {msg.content}
                </div>

                {msg.role === 'assistant' && (
                  <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-end gap-2 text-[11px] font-mono text-slate-400">
                    <button
                      onClick={() => handleCopy(msg.content, idx)}
                      className="hover:text-cyan-300 flex items-center gap-1 transition-colors"
                    >
                      {copiedIndex === idx ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isGenerating && (
            <div className="flex gap-3 items-center text-xs font-mono text-cyan-300">
              <div className="w-8 h-8 rounded-xl bg-[#070c20] border border-cyan-500/40 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
              </div>
              <div className="flex items-center gap-1.5">
                <span>Nova reasoning</span>
                <span className="animate-bounce">.</span>
                <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>.</span>
                <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>.</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Preset Prompt Suggestions */}
        <div className="px-4 sm:px-6 py-2.5 bg-[#09122e]/60 border-t border-white/5 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-[11px] font-mono text-slate-400 whitespace-nowrap">Suggested:</span>
          {samplePrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSend(prompt)}
              className="px-3 py-1 rounded-full text-xs text-slate-300 bg-white/5 hover:bg-cyan-500/20 hover:text-cyan-200 border border-white/10 hover:border-cyan-400/30 whitespace-nowrap transition-all"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-[#0a1433]/90 border-t border-white/10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask Nova Hub anything (code, research, generative prompts)..."
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 focus:bg-white/10 transition-all font-sans"
            />
            <button
              type="submit"
              disabled={isGenerating || !inputMessage.trim()}
              className="px-5 py-3 rounded-2xl nova-btn-primary font-syne font-bold text-sm text-white flex items-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Send</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
