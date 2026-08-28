import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { SURAH_FATIHAH, DAILY_DEEN_REMINDER } from '../data/quranData';
import { QARI_LIST, getAyahAudioUrl, getSurahAudioUrl, getSurahAudioFallbackList } from '../data/qariData';
import { TAJWEED_RULES } from '../data/tajweedData';
import { PRAYER_CITIES, DEFAULT_PRAYER_SCHEDULE } from '../data/prayerData';
import { LANGUAGES, UI_STRINGS } from '../data/translations';
import { SURAH_CATALOG, getSurahByNumber } from '../data/surahList';
import { fetchSurahData } from '../services/quranService';
import { aiVoiceGuide } from '../services/aiVoiceGuideService';
import { getStoredItem, setStoredItem, STORAGE_KEYS } from '../services/storageService';

const NoorContext = createContext();

export function NoorProvider({ children }) {
  // Navigation & View Tab
  const [activeTab, setActiveTab] = useState(() => getStoredItem(STORAGE_KEYS.ACTIVE_TAB, 'quran'));
  const [language, setLanguage] = useState(() => getStoredItem(STORAGE_KEYS.LANGUAGE, 'en'));

  // Reader Mode: 'mushaf' (Digital Tajweed Surah) | '15line' (Madrasah 15-Line Quran) | 'qaida' (31-Page Noorani Qaida)
  const [readerMode, setReaderMode] = useState(() => getStoredItem(STORAGE_KEYS.READER_MODE, '15line'));
  const [active15LinePage, setActive15LinePage] = useState(() => getStoredItem(STORAGE_KEYS.ACTIVE_15LINE_PAGE, 16));
  const [activeQaidaPage, setActiveQaidaPage] = useState(() => getStoredItem(STORAGE_KEYS.ACTIVE_QAIDA_PAGE, 1));
  const [readerTheme, setReaderTheme] = useState(() => getStoredItem(STORAGE_KEYS.READER_THEME, 'midnight'));

  // Reciter Profile Navigation (/reciters/[reciter])
  const [activeReciterProfileId, setActiveReciterProfileId] = useState(null);

  // Reciter Favorites & Recently Played
  const [favoriteQaris, setFavoriteQaris] = useState(() => 
    getStoredItem(STORAGE_KEYS.FAVORITE_QARIS, ['mishary_alafasy', 'abdulbaset_mujawwad', 'mahmoud_husary_murattal', 'mohamed_minshawi_murattal'])
  );
  const [recentlyPlayed, setRecentlyPlayed] = useState(() => 
    getStoredItem(STORAGE_KEYS.RECENTLY_PLAYED, [
      {
        qariId: 'mishary_alafasy',
        qariName: "Mishari Rashid al-`Afasy",
        recitationType: 'Murattal',
        surahNumber: 1,
        surahName: "Al-Fatihah",
        surahArabic: "الفاتحة",
        timestamp: Date.now() - 3600000
      },
      {
        qariId: 'abdulbaset_mujawwad',
        qariName: "AbdulBaset AbdulSamad — Mujawwad",
        recitationType: 'Mujawwad',
        surahNumber: 36,
        surahName: "Ya-Sin",
        surahArabic: "يس",
        timestamp: Date.now() - 86400000
      }
    ])
  );

  // Quran & Reciter State
  const [currentSurah, setCurrentSurah] = useState(1);
  const [currentAyah, setCurrentAyah] = useState(1);
  const [surahData, setSurahData] = useState(SURAH_FATIHAH);
  const [surahLoading, setSurahLoading] = useState(false);

  // Load any Surah (1 to 114) dynamically
  const loadSurah = async (surahNumber, autoPlay = false) => {
    const num = Math.min(114, Math.max(1, Number(surahNumber) || 1));
    setCurrentSurah(num);
    setCurrentAyah(1);
    setSurahLoading(true);

    try {
      const data = await fetchSurahData(num);
      if (data) {
        setSurahData(data);
      }
    } catch (err) {
      console.warn(`Error loading Surah ${num}:`, err);
    } finally {
      setSurahLoading(false);
    }

    if (autoPlay) {
      playSurahWithQari(selectedQari, num);
    }
  };

  // Keep Surah data in sync whenever currentSurah changes
  useEffect(() => {
    let isMounted = true;
    setSurahLoading(true);
    fetchSurahData(currentSurah).then((data) => {
      if (isMounted && data) {
        setSurahData(data);
        setSurahLoading(false);
      }
    }).catch(() => {
      if (isMounted) setSurahLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [currentSurah]);
  
  const [selectedQari, setSelectedQari] = useState(() => {
    const savedId = getStoredItem(STORAGE_KEYS.SELECTED_QARI_ID, 'mishary_alafasy');
    return QARI_LIST.find(q => q.id === savedId) || QARI_LIST[0];
  });

  const [currentPlayingSurah, setCurrentPlayingSurah] = useState(1);
  const [currentPlayingQari, setCurrentPlayingQari] = useState(() => selectedQari);

  const [tajweedEnabled, setTajweedEnabled] = useState(() => getStoredItem(STORAGE_KEYS.TAJWEED_ENABLED, true));
  const [bookmarkList, setBookmarkList] = useState(() => getStoredItem(STORAGE_KEYS.BOOKMARKS, [
    { surah: 1, ayah: 1, name: "Al-Fatihah 1:1", date: "Today" }
  ]));

  // Audio Playback Engine State
  const audioInstanceRef = useRef(null);
  const fallbackUrlsRef = useRef([]);
  const fallbackIndexRef = useRef(0);
  const repeatModeRef = useRef('surah');
  const playNextSurahRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioDuration, setAudioDuration] = useState(180); // in seconds
  const [currentTimeFormatted, setCurrentTimeFormatted] = useState("00:00");
  const [durationFormatted, setDurationFormatted] = useState("03:00");
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [repeatMode, setRepeatMode] = useState('surah'); // 'off' | 'ayah' | 'surah'
  const [playbackSpeed, setPlaybackSpeed] = useState(() => getStoredItem(STORAGE_KEYS.PLAYBACK_SPEED, 1.0));
  const [isAudioPlayerVisible, setIsAudioPlayerVisible] = useState(false);
  const [isAudioPlayerExpanded, setIsAudioPlayerExpanded] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);

  // Keep repeatModeRef in sync
  useEffect(() => {
    repeatModeRef.current = repeatMode;
  }, [repeatMode]);

  // Format seconds to mm:ss
  const formatTime = (secs) => {
    if (!secs || isNaN(secs) || secs < 0) return "00:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Real HTML5 Audio Initialization & Event Listeners
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audioInstanceRef.current = audio;

    const handlePlay = () => {
      setIsPlaying(true);
      setAudioError(false);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleWaiting = () => {
      setAudioLoading(true);
    };

    const handleCanPlay = () => {
      setAudioLoading(false);
      setAudioError(false);
    };

    const handlePlaying = () => {
      setAudioLoading(false);
      setAudioError(false);
      setIsPlaying(true);
    };

    const handleTimeUpdate = () => {
      if (audio.currentTime) {
        const cur = Math.floor(audio.currentTime);
        setAudioProgress(cur);
        setCurrentTimeFormatted(formatTime(cur));
      }
    };

    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration) && isFinite(audio.duration)) {
        const dur = Math.floor(audio.duration);
        setAudioDuration(dur);
        setDurationFormatted(formatTime(dur));
      }
      setAudioLoading(false);
    };

    const handleEnded = () => {
      if (repeatModeRef.current === 'surah' || repeatModeRef.current === 'ayah') {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else if (playNextSurahRef.current) {
        playNextSurahRef.current();
      } else {
        setIsPlaying(false);
        setAudioProgress(0);
        setCurrentTimeFormatted("00:00");
      }
    };

    const handleError = () => {
      // Automatic Multi-CDN Failover to the next mirror
      const list = fallbackUrlsRef.current || [];
      const nextIdx = fallbackIndexRef.current + 1;
      if (nextIdx < list.length) {
        fallbackIndexRef.current = nextIdx;
        const nextUrl = list[nextIdx];
        audio.src = nextUrl;
        audio.load();
        audio.play().catch(() => {
          setAudioLoading(false);
        });
      } else {
        setAudioLoading(false);
        setAudioError(true);
        setIsPlaying(false);
      }
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
    };
  }, []);

  // Update volume & speed on audio instance
  useEffect(() => {
    if (audioInstanceRef.current) {
      audioInstanceRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (audioInstanceRef.current) {
      audioInstanceRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed]);

  // Tajweed Inspector Tooltip / Modal
  const [selectedTajweedRule, setSelectedTajweedRule] = useState(null);
  const [selectedSegment, setSelectedSegment] = useState(null);

  // AI Voice Guide State
  const [isAiVoiceSpeaking, setIsAiVoiceSpeaking] = useState(false);
  const [aiVoiceText, setAiVoiceText] = useState('');

  // Modals & Panels
  const [isAiCoachModalOpen, setIsAiCoachModalOpen] = useState(false);
  const [isRecitationCheckModalOpen, setIsRecitationCheckModalOpen] = useState(false);
  const [isTajweedModalOpen, setIsTajweedModalOpen] = useState(false);
  const [isHifzModalOpen, setIsHifzModalOpen] = useState(false);
  const [isWordByWordModalOpen, setIsWordByWordModalOpen] = useState(false);
  const [isTranslateModalOpen, setIsTranslateModalOpen] = useState(false);
  const [isAskIslamicAiModalOpen, setIsAskIslamicAiModalOpen] = useState(false);
  const [isPrayerTimesModalOpen, setIsPrayerTimesModalOpen] = useState(false);
  const [isQariLibraryModalOpen, setIsQariLibraryModalOpen] = useState(false);
  const [isSurahListDrawerOpen, setIsSurahListDrawerOpen] = useState(false);
  const [isStreakModalOpen, setIsStreakModalOpen] = useState(false);
  const [isProgressModalOpen, setIsProgressModalOpen] = useState(false);
  const [isQuranStoriesModalOpen, setIsQuranStoriesModalOpen] = useState(false);
  const [isKidsZoneModalOpen, setIsKidsZoneModalOpen] = useState(false);

  // Prayer Time State
  const [selectedCity, setSelectedCity] = useState(() => {
    const savedCityId = getStoredItem(STORAGE_KEYS.PRAYER_CITY_ID, 'karachi');
    return PRAYER_CITIES.find(c => c.id === savedCityId) || PRAYER_CITIES[0];
  });
  const [prayerSchedule, setPrayerSchedule] = useState(DEFAULT_PRAYER_SCHEDULE);
  const [prayerReminderEnabled, setPrayerReminderEnabled] = useState(() => getStoredItem(STORAGE_KEYS.PRAYER_REMINDER, true));

  // User Gamification / Streak
  const [streakCount, setStreakCount] = useState(() => getStoredItem(STORAGE_KEYS.STREAK_COUNT, 12));
  const [dailyMinutesRead, setDailyMinutesRead] = useState(() => getStoredItem(STORAGE_KEYS.DAILY_MINUTES, 18));
  const [dailyGoalMinutes] = useState(25);
  const [gems, setGems] = useState(() => getStoredItem(STORAGE_KEYS.GEMS, 340));

  // Persist values on state changes
  useEffect(() => { setStoredItem(STORAGE_KEYS.ACTIVE_TAB, activeTab); }, [activeTab]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.LANGUAGE, language); }, [language]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.READER_MODE, readerMode); }, [readerMode]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.ACTIVE_15LINE_PAGE, active15LinePage); }, [active15LinePage]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.ACTIVE_QAIDA_PAGE, activeQaidaPage); }, [activeQaidaPage]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.READER_THEME, readerTheme); }, [readerTheme]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.SELECTED_QARI_ID, selectedQari?.id); }, [selectedQari]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.FAVORITE_QARIS, favoriteQaris); }, [favoriteQaris]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.RECENTLY_PLAYED, recentlyPlayed); }, [recentlyPlayed]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.TAJWEED_ENABLED, tajweedEnabled); }, [tajweedEnabled]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.BOOKMARKS, bookmarkList); }, [bookmarkList]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.PRAYER_CITY_ID, selectedCity?.id); }, [selectedCity]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.PRAYER_REMINDER, prayerReminderEnabled); }, [prayerReminderEnabled]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.STREAK_COUNT, streakCount); }, [streakCount]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.DAILY_MINUTES, dailyMinutesRead); }, [dailyMinutesRead]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.GEMS, gems); }, [gems]);
  useEffect(() => { setStoredItem(STORAGE_KEYS.PLAYBACK_SPEED, playbackSpeed); }, [playbackSpeed]);

  // Toast System
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Favorite Qari Helpers
  const toggleFavoriteQari = (qariId) => {
    setFavoriteQaris(prev => {
      const exists = prev.includes(qariId);
      const target = QARI_LIST.find(q => q.id === qariId);
      const name = target ? target.shortName || target.name : "Reciter";
      if (exists) {
        showToast(`Removed ${name} from favorites`, 'info');
        return prev.filter(id => id !== qariId);
      } else {
        showToast(`Added ${name} to favorite reciters`, 'success');
        return [...prev, qariId];
      }
    });
  };

  const isQariFavorite = (qariId) => favoriteQaris.includes(qariId);

  // Subscribe to AI Voice Guide events
  useEffect(() => {
    const unsubscribe = aiVoiceGuide.subscribe((state) => {
      setIsAiVoiceSpeaking(state.isSpeaking);
      setAiVoiceText(state.text || '');
    });
    return () => unsubscribe();
  }, []);

  // Update AI Voice language when app language changes
  useEffect(() => {
    aiVoiceGuide.setLanguage(language);
  }, [language]);

  // Play / Pause toggle
  const togglePlayAudio = () => {
    const audio = audioInstanceRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      if (!audio.src || audio.src === window.location.href || audio.src === '') {
        playSurahWithQari(currentPlayingQari || selectedQari, currentPlayingSurah || currentSurah);
      } else {
        audio.play().then(() => {
          setIsPlaying(true);
          setIsAudioPlayerVisible(true);
        }).catch(() => {
          playSurahWithQari(currentPlayingQari || selectedQari, currentPlayingSurah || currentSurah);
        });
      }
      const surahObj = SURAH_CATALOG.find(s => s.number === currentPlayingSurah) || { name: `Surah ${currentPlayingSurah}` };
      showToast(`Playing ${surahObj.name} • ${currentPlayingQari.shortName || currentPlayingQari.name}`, 'info');
    }
  };

  // Play Specific Surah with Specific Qari
  const playSurahWithQari = (qari, surahNum, ayahNum = 1) => {
    const targetQari = qari || selectedQari;
    const targetSurahNum = surahNum || 1;
    const surahObj = SURAH_CATALOG.find(s => s.number === targetSurahNum) || {
      number: targetSurahNum,
      name: `Surah ${targetSurahNum}`,
      arabic: "",
      verses: 20
    };

    setSelectedQari(targetQari);
    setCurrentPlayingQari(targetQari);
    setCurrentPlayingSurah(targetSurahNum);
    setCurrentAyah(ayahNum);
    setAudioProgress(0);
    setCurrentTimeFormatted("00:00");
    setAudioError(false);
    setAudioLoading(true);
    setIsAudioPlayerVisible(true);

    const fallbacks = getSurahAudioFallbackList(targetQari, targetSurahNum);
    fallbackUrlsRef.current = fallbacks;
    fallbackIndexRef.current = 0;

    const audio = audioInstanceRef.current;
    if (audio) {
      audio.pause();
      audio.src = fallbacks[0];
      audio.playbackRate = playbackSpeed;
      audio.volume = isMuted ? 0 : volume;
      audio.load();
      audio.play().then(() => {
        setIsPlaying(true);
        setAudioLoading(false);
      }).catch((e) => {
        console.warn("Audio autoplay pending gesture or connecting:", e.message);
      });
    }

    // Record in Recently Played
    setRecentlyPlayed(prev => {
      const filtered = prev.filter(r => !(r.qariId === targetQari.id && r.surahNumber === targetSurahNum));
      const newItem = {
        qariId: targetQari.id,
        qariName: targetQari.name,
        recitationType: targetQari.recitationType,
        surahNumber: targetSurahNum,
        surahName: surahObj.name,
        surahArabic: surahObj.arabic,
        timestamp: Date.now()
      };
      return [newItem, ...filtered].slice(0, 12);
    });

    showToast(`Reciting ${surahObj.name} (${targetSurahNum}) • ${targetQari.shortName || targetQari.name}`, 'success');
  };

  // Play Next Surah
  const playNextSurah = () => {
    const nextNum = currentPlayingSurah >= 114 ? 1 : currentPlayingSurah + 1;
    playSurahWithQari(currentPlayingQari, nextNum);
  };
  playNextSurahRef.current = playNextSurah;

  // Play Previous Surah
  const playPrevSurah = () => {
    const prevNum = currentPlayingSurah <= 1 ? 114 : currentPlayingSurah - 1;
    playSurahWithQari(currentPlayingQari, prevNum);
  };

  // Seek Audio
  const seekAudio = (newSeconds) => {
    const clamped = Math.max(0, Math.min(newSeconds, audioDuration));
    if (audioInstanceRef.current) {
      audioInstanceRef.current.currentTime = clamped;
    }
    setAudioProgress(clamped);
    setCurrentTimeFormatted(formatTime(clamped));
  };

  // Select Qari
  const selectQari = (qari, autoPlay = true) => {
    if (!qari) return;
    setSelectedQari(qari);
    setCurrentPlayingQari(qari);
    setAudioProgress(0);
    setCurrentAyah(1);

    if (autoPlay || isPlaying) {
      playSurahWithQari(qari, currentPlayingSurah || currentSurah || 1);
    } else {
      showToast(`Selected reciter: ${qari.name}`, 'info');
    }
  };

  // Play Specific Ayah
  const playSpecificAyah = (ayahNum) => {
    setCurrentAyah(ayahNum);
    setIsAudioPlayerVisible(true);
    setAudioLoading(true);
    setAudioError(false);

    const targetQari = currentPlayingQari || selectedQari;
    const ayahUrl = getAyahAudioUrl(targetQari.audioFolder, currentSurah, ayahNum);
    
    fallbackUrlsRef.current = [ayahUrl];
    fallbackIndexRef.current = 0;

    const audio = audioInstanceRef.current;
    if (audio) {
      audio.pause();
      audio.src = ayahUrl;
      audio.playbackRate = playbackSpeed;
      audio.volume = isMuted ? 0 : volume;
      audio.load();
      audio.play().then(() => {
        setIsPlaying(true);
        setAudioLoading(false);
      }).catch((err) => {
        console.warn("Ayah playback notice:", err.message);
        setAudioLoading(false);
      });
    }

    showToast(`Reciting Ayah ${currentSurah}:${ayahNum} • ${targetQari.shortName || targetQari.name}`, 'info');
  };

  // Retry Audio on Error
  const retryAudio = () => {
    setAudioError(false);
    setAudioLoading(true);
    const audio = audioInstanceRef.current;
    if (audio) {
      const list = fallbackUrlsRef.current;
      if (list && list.length > 0) {
        audio.src = list[0];
        audio.load();
        audio.play().then(() => {
          setAudioLoading(false);
          setIsPlaying(true);
          showToast("Reconnected to recitation stream", "success");
        }).catch(() => {
          setAudioLoading(false);
          setAudioError(true);
        });
      } else {
        playSurahWithQari(currentPlayingQari || selectedQari, currentPlayingSurah || currentSurah);
      }
    }
  };

  // Trigger AI Voice Guide Tour
  const triggerAiGuideTour = () => {
    if (isAiVoiceSpeaking) {
      aiVoiceGuide.stop();
      showToast("AI Voice Guide paused", "info");
    } else {
      aiVoiceGuide.startGuideTour(language);
      showToast("AI Voice Guide activated", "success");
    }
  };

  // Toggle Bookmark
  const toggleBookmark = (surahNum, ayahNum) => {
    const exists = bookmarkList.some(b => b.surah === surahNum && b.ayah === ayahNum);
    if (exists) {
      setBookmarkList(prev => prev.filter(b => !(b.surah === surahNum && b.ayah === ayahNum)));
      showToast("Bookmark removed", "info");
    } else {
      const sObj = SURAH_CATALOG.find(s => s.number === surahNum) || { name: `Surah ${surahNum}` };
      setBookmarkList(prev => [...prev, { surah: surahNum, ayah: ayahNum, name: `${sObj.name} ${surahNum}:${ayahNum}`, date: "Today" }]);
      showToast(`Ayah ${surahNum}:${ayahNum} added to Bookmarks`, "success");
    }
  };

  // Current translation helper
  const t = UI_STRINGS[language] || UI_STRINGS.en;

  const value = {
    // Nav & Locale
    activeTab,
    setActiveTab,
    language,
    setLanguage,
    t,
    languages: LANGUAGES,

    // Reciters Page & Profile
    activeReciterProfileId,
    setActiveReciterProfileId,
    favoriteQaris,
    toggleFavoriteQari,
    isQariFavorite,
    recentlyPlayed,

    // Reader Mode (15-Line Quran / Noorani Qaida / Digital Surah)
    readerMode,
    setReaderMode,
    active15LinePage,
    setActive15LinePage,
    activeQaidaPage,
    setActiveQaidaPage,
    readerTheme,
    setReaderTheme,

    // Quran Data & State
    currentSurah,
    setCurrentSurah,
    currentAyah,
    setCurrentAyah,
    surahData,
    setSurahData,
    surahLoading,
    loadSurah,
    surahCatalog: SURAH_CATALOG,
    selectedQari,
    qariList: QARI_LIST,
    selectQari,
    currentPlayingSurah,
    currentPlayingQari,
    tajweedEnabled,
    setTajweedEnabled,
    bookmarkList,
    toggleBookmark,

    // Audio Controls & Persistent Player
    isPlaying,
    setIsPlaying,
    togglePlayAudio,
    playSurahWithQari,
    playNextSurah,
    playPrevSurah,
    seekAudio,
    audioProgress,
    setAudioProgress,
    audioDuration,
    currentTimeFormatted,
    durationFormatted,
    volume,
    setVolume,
    isMuted,
    setIsMuted,
    repeatMode,
    setRepeatMode,
    playbackSpeed,
    setPlaybackSpeed,
    playSpecificAyah,
    isAudioPlayerVisible,
    setIsAudioPlayerVisible,
    isAudioPlayerExpanded,
    setIsAudioPlayerExpanded,
    audioError,
    audioLoading,
    retryAudio,

    // Tajweed Inspector
    selectedTajweedRule,
    setSelectedTajweedRule,
    selectedSegment,
    setSelectedSegment,
    tajweedRules: TAJWEED_RULES,

    // AI Voice Guide
    isAiVoiceSpeaking,
    aiVoiceText,
    triggerAiGuideTour,
    stopAiVoiceGuide: () => aiVoiceGuide.stop(),

    // Modals
    isAiCoachModalOpen,
    setIsAiCoachModalOpen,
    isRecitationCheckModalOpen,
    setIsRecitationCheckModalOpen,
    isTajweedModalOpen,
    setIsTajweedModalOpen,
    isHifzModalOpen,
    setIsHifzModalOpen,
    isWordByWordModalOpen,
    setIsWordByWordModalOpen,
    isTranslateModalOpen,
    setIsTranslateModalOpen,
    isAskIslamicAiModalOpen,
    setIsAskIslamicAiModalOpen,
    isPrayerTimesModalOpen,
    setIsPrayerTimesModalOpen,
    isQariLibraryModalOpen,
    setIsQariLibraryModalOpen,
    isSurahListDrawerOpen,
    setIsSurahListDrawerOpen,
    isStreakModalOpen,
    setIsStreakModalOpen,
    isProgressModalOpen,
    setIsProgressModalOpen,
    isQuranStoriesModalOpen,
    setIsQuranStoriesModalOpen,
    isKidsZoneModalOpen,
    setIsKidsZoneModalOpen,

    // Prayer & Location
    selectedCity,
    setSelectedCity,
    prayerCities: PRAYER_CITIES,
    prayerSchedule,
    prayerReminderEnabled,
    setPrayerReminderEnabled,

    // Streak & Progress
    streakCount,
    setStreakCount,
    dailyMinutesRead,
    dailyGoalMinutes,
    gems,

    // Toast
    toast,
    showToast,
    dailyReminder: DAILY_DEEN_REMINDER
  };

  return (
    <NoorContext.Provider value={value}>
      {children}
    </NoorContext.Provider>
  );
}

export function useNoor() {
  const context = useContext(NoorContext);
  if (!context) {
    throw new Error("useNoor must be used within a NoorProvider");
  }
  return context;
}
