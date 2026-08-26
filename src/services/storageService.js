const STORAGE_KEYS = {
  CHATS: 'megahub_ai_chats_v1',
  ACTIVE_CHAT: 'megahub_ai_active_chat_v1',
  SETTINGS: 'megahub_ai_settings_v1',
  USER_PROFILE: 'megahub_ai_user_profile_v1',
};

const DEFAULT_SETTINGS = {
  selectedModel: 'megahub-ultra-1.5',
  temperature: 0.7,
  maxTokens: 4096,
  systemPrompt: 'You are MegaHub AI, an advanced, highly intelligent coding and productivity assistant created by MegaHub.',
  streamResponses: true,
  soundEffects: true,
  theme: 'dark',
};

const DEFAULT_USER_PROFILE = {
  name: 'MegaHub User',
  email: 'user@megahub.ai',
  avatar: '',
  plan: 'Pro Plan',
};

export const storageService = {
  // Chats
  getChats: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CHATS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error loading chats from storage', e);
      return [];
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
      return localStorage.getItem(STORAGE_KEYS.ACTIVE_CHAT) || null;
    } catch (e) {
      return null;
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
