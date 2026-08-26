const STORAGE_KEYS = {
  CHATS: 'vortexmax_ai_chats_v2',
  ACTIVE_CHAT: 'vortexmax_ai_active_chat_v2',
  SETTINGS: 'vortexmax_ai_settings_v2',
  USER_PROFILE: 'vortexmax_ai_user_profile_v2',
};

const DEFAULT_SETTINGS = {
  selectedModel: 'vortex-max-4.0',
  temperature: 0.7,
  maxTokens: 4096,
  systemPrompt: 'You are VortexMax AI, the world-class multimodal creative intelligence workspace.',
  streamResponses: true,
  soundEffects: true,
  theme: 'dark',
};

const DEFAULT_USER_PROFILE = {
  name: 'Vortex User',
  email: 'user@vortexmax.ai',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  plan: 'Pro Plan',
};

const SEED_CHATS = [
  {
    id: 'chat_scifi_city',
    title: 'Sci-fi city image',
    createdAt: new Date().toISOString(),
    pinned: false,
    model: 'VortexMax AI',
    messages: [
      {
        id: 'msg_ai_welcome',
        role: 'assistant',
        content: "Hello! I'm VortexMax AI. How can I help you today?",
        timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      },
      {
        id: 'msg_user_prompt',
        role: 'user',
        content: 'Create a realistic futuristic city at night, with flying cars and neon lights.',
        timestamp: new Date(Date.now() - 1000 * 60 * 3).toISOString(),
      },
      {
        id: 'msg_ai_city_image',
        role: 'assistant',
        content: 'Here is the realistic futuristic cyberpunk city at night with flying vehicles and luminous neon architecture rendered with atmospheric volumetrics and cinematic illumination:',
        imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
        timestamp: new Date(Date.now() - 1000 * 60 * 1).toISOString(),
      }
    ]
  },
  {
    id: 'chat_quantum',
    title: 'Explain quantum computing',
    createdAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    pinned: false,
    model: 'VortexMax AI',
    messages: [
      {
        id: 'msg_q_1',
        role: 'user',
        content: 'Explain quantum computing in simple terms with a real world analogy.',
        timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
      },
      {
        id: 'msg_q_2',
        role: 'assistant',
        content: 'Imagine a classical computer as a light switch that can only be either **OFF (0)** or **ON (1)**.\n\nA **quantum computer** uses qubits, which act like a spinning coin. While spinning, it is in a *superposition* of both heads and tails simultaneously, allowing it to evaluate billions of paths simultaneously.',
        timestamp: new Date(Date.now() - 1000 * 60 * 1).toISOString(),
      }
    ]
  },
  {
    id: 'chat_python',
    title: 'Write a python script',
    createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    pinned: false,
    model: 'VortexMax AI',
    messages: [
      {
        id: 'msg_p_1',
        role: 'user',
        content: 'Write a python script to monitor API health and latency with async requests.',
        timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
      }
    ]
  },
  {
    id: 'chat_story',
    title: 'Creative story about AI',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    pinned: false,
    model: 'VortexMax AI',
    messages: [
      {
        id: 'msg_s_1',
        role: 'user',
        content: 'Write an evocative science fiction opening paragraph about the discovery of a cosmic vortex signal.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
      }
    ]
  },
  {
    id: 'chat_biz_2024',
    title: 'Business ideas 2024',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    pinned: false,
    model: 'VortexMax AI',
    messages: [
      {
        id: 'msg_b_1',
        role: 'user',
        content: 'Give me 5 high-leverage AI-native SaaS business opportunities.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      }
    ]
  },
  {
    id: 'chat_ai_work',
    title: 'How does AI work?',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 25).toISOString(),
    pinned: false,
    model: 'VortexMax AI',
    messages: [
      {
        id: 'msg_w_1',
        role: 'user',
        content: 'Explain transformer neural networks and self-attention mechanisms simply.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 25).toISOString(),
      }
    ]
  },
  {
    id: 'chat_best_tools',
    title: 'Best AI tools',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    pinned: false,
    model: 'VortexMax AI',
    messages: [
      {
        id: 'msg_t_1',
        role: 'user',
        content: 'What are the top AI tools for software engineers in 2025?',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
      }
    ]
  }
];

export const storageService = {
  // Chats
  getChats: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CHATS);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      return SEED_CHATS;
    } catch (e) {
      console.error('Error loading chats from storage', e);
      return SEED_CHATS;
    }
  },

  saveChats: (chats) => {
    try {
      localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(chats));
    } catch (e) {
      console.error('Error saving chats to storage', e);
    }
  },

  getActiveChatId: () => {
    try {
      return localStorage.getItem(STORAGE_KEYS.ACTIVE_CHAT) || 'chat_scifi_city';
    } catch (e) {
      return 'chat_scifi_city';
    }
  },

  saveActiveChatId: (id) => {
    try {
      if (id) {
        localStorage.setItem(STORAGE_KEYS.ACTIVE_CHAT, id);
      } else {
        localStorage.removeItem(STORAGE_KEYS.ACTIVE_CHAT);
      }
    } catch (e) {
      console.error('Error saving active chat id', e);
    }
  },

  // Settings
  getSettings: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch (e) {
      return DEFAULT_SETTINGS;
    }
  },

  saveSettings: (settings) => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Error saving settings', e);
    }
  },

  // User Profile
  getUserProfile: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      return data ? { ...DEFAULT_USER_PROFILE, ...JSON.parse(data) } : DEFAULT_USER_PROFILE;
    } catch (e) {
      return DEFAULT_USER_PROFILE;
    }
  },

  saveUserProfile: (profile) => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.error('Error saving user profile', e);
    }
  },

  clearAllData: () => {
    localStorage.removeItem(STORAGE_KEYS.CHATS);
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_CHAT);
  }
};
