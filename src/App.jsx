import React, { useState } from 'react';
import { NoorProvider, useNoor } from './context/NoorContext';
import { NoorTopNav } from './components/NoorTopNav';
import { LeftSidebar } from './components/LeftSidebar';
import { QuranReaderCenter } from './components/QuranReaderCenter';
import { RightSidebar } from './components/RightSidebar';
import { BottomNavBar } from './components/BottomNavBar';
import { IntroSplash } from './components/IntroSplash';
import { Toast } from './components/Toast';
import { ErrorBoundary } from './components/ErrorBoundary';

// Dedicated Main Page Views
import { HomePageView } from './components/pages/HomePageView';
import { ReciterPageView } from './components/pages/RecitersPageView';
import { TajweedPageView } from './components/pages/TajweedPageView';
import { HifzPageView } from './components/pages/HifzPageView';
import { LearnPageView } from './components/pages/LearnPageView';
import { DeenPageView } from './components/pages/DeenPageView';
import { AiCoachPageView } from './components/pages/AiCoachPageView';
import { SettingsPageView } from './components/pages/SettingsPageView';

// Audio Player
import { GlobalAudioPlayer } from './components/audio/GlobalAudioPlayer';

// Modals
import { TajweedRulePopup } from './components/modals/TajweedRulePopup';
import { AiCoachModal } from './components/modals/AiCoachModal';
import { RecitationCheckModal } from './components/modals/RecitationCheckModal';
import { TajweedAcademyModal } from './components/modals/TajweedAcademyModal';
import { HifzAssistantModal } from './components/modals/HifzAssistantModal';
import { WordByWordModal } from './components/modals/WordByWordModal';
import { PrayerTimesModal } from './components/modals/PrayerTimesModal';
import { QariLibraryModal } from './components/modals/QariLibraryModal';
import { SurahDrawerModal } from './components/modals/SurahDrawerModal';
import { StreakModal } from './components/modals/StreakModal';
import { ProgressModal } from './components/modals/ProgressModal';
import { TranslateModal } from './components/modals/TranslateModal';
import { QuranStoriesModal } from './components/modals/QuranStoriesModal';
import { KidsZoneModal } from './components/modals/KidsZoneModal';

function NoorMainContent() {
  const { activeTab, language } = useNoor();
  const isRtl = language === 'ar' || language === 'ur';

  // Render the requested active page view
  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return <HomePageView />;
      case 'reciters':
        return <ReciterPageView />;
      case 'tajweed':
        return <TajweedPageView />;
      case 'hifz':
        return <HifzPageView />;
      case 'learn':
        return <LearnPageView />;
      case 'deen':
        return <DeenPageView />;
      case 'aiCoach':
        return <AiCoachPageView />;
      case 'settings':
        return <SettingsPageView />;
      case 'quran':
      default:
        return <QuranReaderCenter />;
    }
  };

  return (
    <main 
      className={`flex-1 w-full max-w-[1750px] mx-auto p-3 sm:p-4 lg:p-5 flex flex-col xl:flex-row gap-4 relative z-10 ${
        isRtl ? 'font-arabic' : ''
      }`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Left Column: Next Prayer, Qari Library, AI Voice Guide (Visible on Quran & Home, collapsible on others) */}
      <LeftSidebar />

      {/* Center Focus: Dynamically renders Home, Quran (15-Line / Qaida / Mushaf), Tajweed, Hifz, Learn, Deen, AI Coach, Settings */}
      <section className="flex-1 min-w-0 flex flex-col gap-4">
        <ErrorBoundary>
          {renderActiveView()}
        </ErrorBoundary>
      </section>

      {/* Right Column: AI Coach (BETA), Smart Tools Grid, Daily Deen Reminder */}
      <RightSidebar />
    </main>
  );
}

function NoorAppLayout() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="min-h-screen bg-[#070b16] text-slate-100 flex flex-col justify-between selection:bg-emerald-500/30 selection:text-emerald-200 relative overflow-x-hidden font-outfit">
      
      {/* Background Islamic Ambient Lattice & Subtle Stars */}
      <div className="fixed inset-0 bg-islamic-pattern opacity-[0.04] pointer-events-none z-0" />
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* First-Load Intro Splash */}
      {showSplash && <IntroSplash onEnter={() => setShowSplash(false)} />}

      {/* Top Header Navigation */}
      <NoorTopNav />

      {/* Dynamic Main Studio Routing Layout */}
      <NoorMainContent />

      {/* Bottom Global Status Bar */}
      <BottomNavBar />

      {/* Global Persistent Bottom Audio Player */}
      <GlobalAudioPlayer />

      {/* Modals & Dialogs */}
      <TajweedRulePopup />
      <AiCoachModal />
      <RecitationCheckModal />
      <TajweedAcademyModal />
      <HifzAssistantModal />
      <WordByWordModal />
      <PrayerTimesModal />
      <QariLibraryModal />
      <SurahDrawerModal />
      <StreakModal />
      <ProgressModal />
      <TranslateModal />
      <QuranStoriesModal />
      <KidsZoneModal />

      {/* Floating System Toast */}
      <Toast />

    </div>
  );
}

export default function App() {
  return (
    <NoorProvider>
      <NoorAppLayout />
    </NoorProvider>
  );
}

