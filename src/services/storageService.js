// Client-side Local Storage persistence utility for NOOR AI

const STORAGE_KEYS = {
  ACTIVE_TAB: 'noor_active_tab',
  LANGUAGE: 'noor_language',
  READER_MODE: 'noor_reader_mode',
  ACTIVE_15LINE_PAGE: 'noor_15line_page',
  ACTIVE_QAIDA_PAGE: 'noor_qaida_page',
  READER_THEME: 'noor_reader_theme',
  SELECTED_QARI_ID: 'noor_selected_qari_id',
  FAVORITE_QARIS: 'noor_favorite_qaris',
  RECENTLY_PLAYED: 'noor_recently_played_recitations',
  TAJWEED_ENABLED: 'noor_tajweed_enabled',
  BOOKMARKS: 'noor_bookmarks',
  PRAYER_CITY_ID: 'noor_prayer_city_id',
  PRAYER_REMINDER: 'noor_prayer_reminder',
  STREAK_COUNT: 'noor_streak_count',
  DAILY_MINUTES: 'noor_daily_minutes',
  GEMS: 'noor_gems',
  PLAYBACK_SPEED: 'noor_playback_speed'
};

export const getStoredItem = (key, defaultValue) => {
  try {
    if (typeof window === 'undefined') return defaultValue;
    const stored = localStorage.getItem(key);
    if (stored === null) return defaultValue;
    return JSON.parse(stored);
  } catch (e) {
    return defaultValue;
  }
};

export const setStoredItem = (key, value) => {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (e) {
    // Fail silently in storage-restricted environments
  }
};

export { STORAGE_KEYS };
