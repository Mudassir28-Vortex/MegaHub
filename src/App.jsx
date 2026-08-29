import React, { useState, useEffect } from 'react';
import { NovaHubDashboard } from './components/NovaHubDashboard';
import InteractiveStudioModal from './components/InteractiveStudioModal';
import { AiImageStudioModal } from './components/AiImageStudioModal';
import { AiCodeStudioModal } from './components/AiCodeStudioModal';
import { AiWriteStudioModal } from './components/AiWriteStudioModal';
import ToolDetailModal from './components/ToolDetailModal';
import VoiceModeModal from './components/VoiceModeModal';
import { PricingModal } from './components/PricingModal';
import { AiSearchModal } from './components/AiSearchModal';
import { SettingsModal } from './components/SettingsModal';
import { Toast } from './components/Toast';
import { ChatProvider, useChat } from './context/ChatContext';

function NovaAppContent() {
  // Modal states
  const [isStudioOpen, setIsStudioOpen] = useState(false);
  const [studioInitialPrompt, setStudioInitialPrompt] = useState('');
  const [studioInitialTool, setStudioInitialTool] = useState('website');

  const [isImageStudioOpen, setIsImageStudioOpen] = useState(false);
  const [isCodeStudioOpen, setIsCodeStudioOpen] = useState(false);
  const [isWriteStudioOpen, setIsWriteStudioOpen] = useState(false);

  const [selectedToolDetail, setSelectedToolDetail] = useState(null);
  const [isToolDetailOpen, setIsToolDetailOpen] = useState(false);

  const [isVoiceModeOpen, setIsVoiceModeOpen] = useState(false);
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const {
    sendMessage,
    setSettingsOpen,
    createNewChat
  } = useChat();

  // Custom Global Event Listeners (e.g. from CodeBlock 'Run in Studio' or quick voice)
  useEffect(() => {
    const handleOpenStudioEvent = (e) => {
      const { code, language } = e.detail || {};
      if (code) {
        setStudioInitialPrompt(`Inspect & preview ${language || 'code'}:\n${code}`);
        setStudioInitialTool(language === 'html' || language === 'jsx' || language === 'tsx' ? 'website' : 'code');
      }
      setIsStudioOpen(true);
    };

    const handleOpenVoiceEvent = () => {
      setIsVoiceModeOpen(true);
    };

    window.addEventListener('nova-open-studio', handleOpenStudioEvent);
    window.addEventListener('nova-open-voice', handleOpenVoiceEvent);

    return () => {
      window.removeEventListener('nova-open-studio', handleOpenStudioEvent);
      window.removeEventListener('nova-open-voice', handleOpenVoiceEvent);
    };
  }, []);

  const handleOpenStudioWithTool = (toolId, prompt = '') => {
    if (toolId === 'image') {
      setIsImageStudioOpen(true);
      return;
    }
    if (toolId === 'code') {
      setIsCodeStudioOpen(true);
      return;
    }
    if (toolId === 'write') {
      setIsWriteStudioOpen(true);
      return;
    }

    setStudioInitialTool(toolId || 'website');
    setStudioInitialPrompt(prompt || '');
    setIsStudioOpen(true);
  };

  const handleVoiceTranscript = (transcriptText) => {
    if (transcriptText) {
      sendMessage(transcriptText);
      setIsVoiceModeOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#040816] text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 relative overflow-hidden">
      
      {/* Global Toast Notification System */}
      <Toast />

      {/* Primary NovaHub AI Unified Dashboard */}
      <NovaHubDashboard
        onOpenStudio={handleOpenStudioWithTool}
        onOpenImageStudio={() => setIsImageStudioOpen(true)}
        onOpenCodeStudio={() => setIsCodeStudioOpen(true)}
        onOpenWriteStudio={() => setIsWriteStudioOpen(true)}
        onOpenVoice={() => setIsVoiceModeOpen(true)}
        onOpenUpgrade={() => setIsPricingOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenNotifications={() => {
          sendMessage('What are the latest updates, model benchmark records, and releases in NovaHub AI for 2026?');
        }}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      {/* Dedicated Image Studio Modal */}
      <AiImageStudioModal
        isOpen={isImageStudioOpen}
        onClose={() => setIsImageStudioOpen(false)}
        onSendToChat={(prompt) => sendMessage(prompt)}
      />

      {/* Dedicated Code Assistant Modal */}
      <AiCodeStudioModal
        isOpen={isCodeStudioOpen}
        onClose={() => setIsCodeStudioOpen(false)}
        onSendToChat={(code) => sendMessage(code)}
      />

      {/* Dedicated Write & Edit Studio Modal */}
      <AiWriteStudioModal
        isOpen={isWriteStudioOpen}
        onClose={() => setIsWriteStudioOpen(false)}
        onSendToChat={(text) => sendMessage(text)}
      />

      {/* Interactive Creation & Multi-Modal Studio Modal */}
      <InteractiveStudioModal
        isOpen={isStudioOpen}
        onClose={() => setIsStudioOpen(false)}
        initialPrompt={studioInitialPrompt}
        initialTool={studioInitialTool}
      />

      {/* Tool Deep Dive Inspection Modal */}
      <ToolDetailModal
        isOpen={isToolDetailOpen}
        tool={selectedToolDetail}
        onClose={() => setIsToolDetailOpen(false)}
        onLaunchStudio={(tool) => handleOpenStudioWithTool(tool.id.replace('ai-', ''), tool.samplePrompt)}
      />

      {/* Real-time Voice Mode with Audio Waveform */}
      <VoiceModeModal
        isOpen={isVoiceModeOpen}
        onClose={() => setIsVoiceModeOpen(false)}
        onTranscriptSubmit={handleVoiceTranscript}
      />

      {/* Upgrade to Pro & Pricing Modal */}
      <PricingModal
        isOpen={isPricingOpen}
        onClose={() => setIsPricingOpen(false)}
      />

      {/* Smart Live Web AI Search Modal */}
      <AiSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSendToChat={(searchResult) => sendMessage(searchResult)}
      />

      {/* Global Settings & Preferences Modal */}
      <SettingsModal />

    </div>
  );
}

export default function App() {
  return (
    <ChatProvider>
      <NovaAppContent />
    </ChatProvider>
  );
}
