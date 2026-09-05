// Client-side Local Storage persistence utility for Nova Hub AI

const STORAGE_KEYS = {
  CHATS: 'novahub_chats_v1',
  ACTIVE_CHAT_ID: 'novahub_active_chat_id_v1',
  SETTINGS: 'novahub_settings_v1',
  USER_PROFILE: 'novahub_user_profile_v1',
  SAVED_CREATIONS: 'novahub_creations_v1'
};

const DEFAULT_SETTINGS = {
  selectedModel: 'gemini-3.8-flash',
  temperature: 0.7,
  deepThinking: true,
  webSearch: false,
  voiceSpeed: 1.0,
  voiceTone: 'natural-cyan',
  soundEffects: true,
  autoScroll: true,
  theme: 'dark-futuristic',
  systemPrompt: 'You are NovaHub AI, the world\'s most capable, futuristic creative and technical intelligence. You provide precise, beautiful, and deeply structured responses with code, designs, and multimodal assets.'
};

const DEFAULT_USER_PROFILE = {
  name: 'Vortex_YT',
  email: 'thevortexmax9@gmail.com',
  plan: 'NovaHub Pro',
  tokensUsed: '1.24M',
  status: 'Online'
};

const INITIAL_CHATS = [
  {
    id: 'chat_welcome_1',
    title: 'Quantum Telemetry UI in React',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    pinned: true,
    model: 'gemini-3.8-flash',
    messages: [
      {
        id: 'm1',
        role: 'user',
        content: 'Design a sleek cyberpunk telemetry dashboard in React with Tailwind CSS and real-time mock data.',
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
      },
      {
        id: 'm2',
        role: 'assistant',
        model: 'gemini-3.8-flash',
        thought: 'Analyzing user request for a cyberpunk telemetry dashboard in React. Planning high-contrast dark aesthetic with glowing metrics, sub-second latency visualization, and clean TypeScript components.',
        content: `Here is a complete, production-grade **Quantum Telemetry Dashboard** component crafted with React, Lucide icons, and Tailwind glassmorphism:

\`\`\`tsx
import React, { useState, useEffect } from 'react';
import { Activity, Cpu, Shield, Zap, RefreshCw } from 'lucide-react';

export default function TelemetryDashboard() {
  const [metrics, setMetrics] = useState({
    fps: 60,
    latency: '11ms',
    neuralLoad: 94.2,
    qubitsCoherence: 99.98
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        neuralLoad: +(90 + Math.random() * 8).toFixed(1),
        qubitsCoherence: +(99.8 + Math.random() * 0.18).toFixed(2)
      }));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 rounded-3xl bg-[#070e24]/90 border border-cyan-500/30 backdrop-blur-2xl text-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
          <h2 className="text-xl font-bold font-syne text-cyan-300">Nova Neural Node #07</h2>
        </div>
        <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
          60 FPS • Nominal
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
          <div className="flex justify-between items-center text-slate-400 text-xs font-mono mb-2">
            <span>CORE LOAD</span>
            <Cpu className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-white">{metrics.neuralLoad}%</div>
        </div>

        <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
          <div className="flex justify-between items-center text-slate-400 text-xs font-mono mb-2">
            <span>EDGE LATENCY</span>
            <Zap className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400">{metrics.latency}</div>
        </div>

        <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
          <div className="flex justify-between items-center text-slate-400 text-xs font-mono mb-2">
            <span>COHERENCE</span>
            <Shield className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-purple-300">{metrics.qubitsCoherence}%</div>
        </div>

        <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
          <div className="flex justify-between items-center text-slate-400 text-xs font-mono mb-2">
            <span>FRAME PACING</span>
            <Activity className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold text-sky-300">{metrics.fps} FPS</div>
        </div>
      </div>
    </div>
  );
}
\`\`\`

### Architecture Highlights
- **Sub-second React State Polling**: Emulates live WebSocket stream pulses.
- **Glassmorphism Layering**: 24px backdrop blur with 1px translucent cyan borders.
- **Tailwind Grid Structure**: Responsive mobile-to-desktop telemetry layout.`,
        timestamp: new Date(Date.now() - 3600000 * 2 + 2000).toISOString()
      }
    ]
  }
];

export const storageService = {
  getChats: () => {
    try {
      if (typeof window === 'undefined') return INITIAL_CHATS;
      const data = localStorage.getItem(STORAGE_KEYS.CHATS);
      if (!data) return INITIAL_CHATS;
      return JSON.parse(data);
    } catch (e) {
      return INITIAL_CHATS;
    }
  },

  saveChats: (chats) => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(chats));
      }
    } catch (e) {}
  },

  getActiveChatId: () => {
    try {
      if (typeof window === 'undefined') return 'chat_welcome_1';
      const id = localStorage.getItem(STORAGE_KEYS.ACTIVE_CHAT_ID);
      return id ? JSON.parse(id) : 'chat_welcome_1';
    } catch (e) {
      return 'chat_welcome_1';
    }
  },

  saveActiveChatId: (id) => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.ACTIVE_CHAT_ID, JSON.stringify(id));
      }
    } catch (e) {}
  },

  getSettings: () => {
    try {
      if (typeof window === 'undefined') return DEFAULT_SETTINGS;
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (!data) return DEFAULT_SETTINGS;
      const parsed = JSON.parse(data);
      if (parsed.selectedModel === 'gemini-3.7-flash') {
        parsed.selectedModel = 'gemini-3.8-flash';
      }
      return { ...DEFAULT_SETTINGS, ...parsed };
    } catch (e) {
      return DEFAULT_SETTINGS;
    }
  },

  saveSettings: (settings) => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
      }
    } catch (e) {}
  },

  getUserProfile: () => {
    try {
      if (typeof window === 'undefined') return DEFAULT_USER_PROFILE;
      const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      if (!data) return DEFAULT_USER_PROFILE;
      return { ...DEFAULT_USER_PROFILE, ...JSON.parse(data) };
    } catch (e) {
      return DEFAULT_USER_PROFILE;
    }
  },

  saveUserProfile: (profile) => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
      }
    } catch (e) {}
  },

  clearAllData: () => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEYS.CHATS);
        localStorage.removeItem(STORAGE_KEYS.ACTIVE_CHAT_ID);
      }
    } catch (e) {}
  }
};

