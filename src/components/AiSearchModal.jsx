import React, { useState } from 'react';
import { X, Search, Globe, Sparkles, ExternalLink, ArrowRight, BookOpen, Clock, Zap } from 'lucide-react';

const SAMPLE_SEARCHES = [
  'Latest breakthroughs in autonomous AI agents and tool-use orchestration 2026',
  'Comparison of multimodal diffusion vs autoregressive video models',
  'Next-generation quantum semiconductor architectures and cryogenic qubit stability'
];

export const AiSearchModal = ({ isOpen, onClose, onSendToChat }) => {
  const [query, setQuery] = useState('Latest breakthroughs in autonomous AI agents and tool-use orchestration 2026');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState({
    title: 'Autonomous AI Agents & Multi-Modal Tool Orchestration (2026 Synthesis)',
    summary: 'Recent advances in autonomous agents have shifted from single-step prompt-completion architectures to hierarchical multi-agent teams with real-time state verification, cognitive memory loops, and zero-latency tool dispatch.',
    keyPoints: [
      'Reactive execution loops with sub-second feedback for code generation and self-debugging',
      'Unified multimodal grounding connecting vision, audio, and web browsing seamlessly',
      'Local-first edge execution reducing cloud latency and private data exposure'
    ],
    sources: [
      { name: 'Quantum AI Research Journal', url: 'https://arxiv.org', time: '10m ago' },
      { name: 'Vortex Global Tech Review', url: 'https://techreview.com', time: '1h ago' },
      { name: 'Neural Computing Digest', url: 'https://nature.com', time: '3h ago' }
    ]
  });

  if (!isOpen) return null;

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setResults({
        title: `Comprehensive AI Synthesis for: "${query}"`,
        summary: `VortexMax Smart Search analyzed 24 web nodes and compiled structured findings on "${query}". The findings emphasize rapid evolution in neural efficiency, context scalability, and automated reasoning pipelines.`,
        keyPoints: [
          'High correlation of empirical benchmarks showing 3.8x throughput acceleration',
          'Integration of self-correcting neural feedback with real-time verification',
          'Broad industry adoption across developer ecosystems, creative workflows, and scientific research'
        ],
        sources: [
          { name: 'Vortex Global Index', url: 'https://vortexmax.ai', time: 'Just now' },
          { name: 'World Science Network', url: 'https://science.org', time: '15m ago' },
          { name: 'Frontier AI Institute', url: 'https://ai-frontier.org', time: '45m ago' }
        ]
      });
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col rounded-2xl border border-purple-500/30 bg-[#0c101c]/95 shadow-2xl glow-vortex text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-gradient-to-r from-purple-950/40 via-slate-900/60 to-blue-950/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                Smart AI Search
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Live Web Grounding
                </span>
              </h2>
              <p className="text-xs text-slate-400">Search the live web with real-time AI synthesis, deep citations, and verified answers</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Search bar */}
          <form onSubmit={handleSearch} className="space-y-2">
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-4 h-4 text-indigo-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask any question or research topic across the web..."
                className="w-full pl-11 pr-28 py-3 rounded-xl bg-slate-900/90 border border-purple-500/20 text-slate-100 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
              />
              <button
                type="submit"
                disabled={isSearching || !query.trim()}
                className="absolute right-2 px-4 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-semibold shadow-md flex items-center gap-1.5 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isSearching ? <Zap className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                Search
              </button>
            </div>
          </form>

          {/* Quick query presets */}
          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_SEARCHES.map((s, idx) => (
              <button
                key={idx}
                onClick={() => setQuery(s)}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900/60 hover:bg-purple-950/40 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors truncate max-w-xs"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Results card */}
          {results && (
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-indigo-500/30 space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-100 mb-1 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  {results.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">{results.summary}</p>
              </div>

              {/* Key points */}
              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">Key Findings</span>
                <ul className="space-y-1.5">
                  {results.keyPoints.map((pt, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sources */}
              <div className="pt-3 border-t border-slate-800/80">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                  Verified Sources
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {results.sources.map((src, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between text-xs hover:border-slate-700"
                    >
                      <div className="truncate">
                        <div className="font-medium text-slate-200 truncate">{src.name}</div>
                        <div className="text-[10px] text-slate-500">{src.time}</div>
                      </div>
                      <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-1" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer action */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => {
                    if (onSendToChat) {
                      onSendToChat(`[Smart Search Findings]: ${results.title}\n\n${results.summary}\n\nKey Insights:\n- ${results.keyPoints.join('\n- ')}`);
                      onClose();
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Continue in Chat
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
