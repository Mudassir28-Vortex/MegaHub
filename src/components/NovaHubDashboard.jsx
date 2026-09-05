import React, { useState } from 'react';
import { LeftSidebar } from './LeftSidebar';
import { TopNavBar } from './TopNavBar';
import { NovaHeroCenter } from './NovaHeroCenter';
import { NovaMainChatInput } from './NovaMainChatInput';
import { NovaFeatureCards } from './NovaFeatureCards';
import { RecentChatsRow } from './RecentChatsRow';
import { NovaPromptCards } from './NovaPromptCards';
import { NovaFooter } from './NovaFooter';
import { MessageList } from './MessageList';
import { useChat } from '../context/ChatContext';

export const NovaHubDashboard = ({
  onOpenStudio,
  onOpenImageStudio,
  onOpenCodeStudio,
  onOpenWriteStudio,
  onOpenVoice,
  onOpenUpgrade,
  onOpenSearch,
  onOpenNotifications,
  onOpenSettings
}) => {
  const [selectedNav, setSelectedNav] = useState('home');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [prefilledPrompt, setPrefilledPrompt] = useState('');

  const {
    activeChat,
    createNewChat,
    selectChat,
    sendMessage,
    isStreaming,
    chatList,
    settings,
    setModel
  } = useChat();

  const isChatActive = Boolean(activeChat && activeChat.messages && activeChat.messages.length > 0);

  const handleNavSelect = (navId) => {
    setSelectedNav(navId);

    if (navId === 'home') {
      return;
    }

    if (navId === 'voice') {
      onOpenVoice();
      return;
    }

    if (navId === 'image') {
      if (onOpenImageStudio) onOpenImageStudio();
      else onOpenStudio('image', '');
      return;
    }

    if (navId === 'code') {
      if (onOpenCodeStudio) onOpenCodeStudio();
      else onOpenStudio('code', '');
      return;
    }

    if (navId === 'write') {
      if (onOpenWriteStudio) onOpenWriteStudio();
      else onOpenStudio('write', '');
      return;
    }

    if (navId === 'video') {
      onOpenStudio('video', '');
      return;
    }

    if (navId === 'tools') {
      onOpenStudio('website', '');
      return;
    }

    if (navId === 'explore') {
      setPrefilledPrompt('Explore trending AI breakthroughs in quantum computing, multimodal diffusion, and autonomous agents in 2026.');
      return;
    }

    if (navId === 'library' || navId === 'history') {
      onOpenSearch();
      return;
    }
  };

  const handleNewChat = () => {
    createNewChat();
    setSelectedNav('home');
    setPrefilledPrompt('');
  };

  const handleSelectRecentChat = (chatItem) => {
    if (chatItem.id) {
      selectChat(chatItem.id);
    } else {
      createNewChat(chatItem.title);
    }
  };

  const handleChatSubmit = (text, mode, attachments) => {
    if (!text && (!attachments || attachments.length === 0)) return;

    let fullPrompt = text;
    if (mode === 'web') fullPrompt = `[Web Search Active] ${text}`;
    if (mode === 'image') fullPrompt = `[Image Synthesis Mode] ${text}`;
    if (mode === 'code') fullPrompt = `[Code Assistant Mode] ${text}`;
    if (mode === 'write') fullPrompt = `[Writing Assistant Mode] ${text}`;

    sendMessage(fullPrompt, attachments);
  };

  const handleFeatureCardSelect = (card) => {
    if (card.toolType === 'image') {
      if (onOpenImageStudio) onOpenImageStudio();
      else onOpenStudio('image', 'Synthesize a photorealistic cybernetic quantum core with glowing neon traces');
    } else if (card.toolType === 'video') {
      onOpenStudio('video', 'A dynamic drone flight over a futuristic glowing smart metropolis at dusk');
    } else if (card.toolType === 'code') {
      if (onOpenCodeStudio) onOpenCodeStudio();
      else onOpenStudio('code', '// Write a high-performance WebGL shader simulation');
    } else if (card.toolType === 'tools') {
      onOpenStudio('website', 'Generate an interactive full-stack modern SaaS dashboard');
    } else {
      setPrefilledPrompt('Help me brainstorm innovative AI-powered product concepts for 2026.');
    }
  };

  const handlePromptCardSelect = (promptText) => {
    sendMessage(promptText);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#040816] text-slate-100 font-sans relative">
      
      {/* 1. LEFT SIDEBAR (~272px) */}
      <LeftSidebar
        activeNav={selectedNav}
        onSelectNav={handleNavSelect}
        onNewChat={handleNewChat}
        onSelectRecentChat={handleSelectRecentChat}
        onOpenUpgrade={onOpenUpgrade}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        recentChats={chatList}
      />

      {/* 2. MAIN VIEW AREA */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden relative bg-[#040816]">
        
        {/* Subtle Ambient Background Mesh */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-32 left-1/4 w-[600px] h-[350px] bg-gradient-to-r from-blue-600/15 via-indigo-600/15 to-purple-600/10 rounded-full blur-[100px]" />
          <div className="absolute top-1/3 -right-32 w-[500px] h-[400px] bg-gradient-to-br from-purple-600/10 via-pink-600/10 to-transparent rounded-full blur-[110px]" />
          <div className="absolute -bottom-20 left-1/3 w-[550px] h-[300px] bg-gradient-to-t from-blue-600/10 via-cyan-600/5 to-transparent rounded-full blur-[90px]" />
          {/* Subtle Cyber Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-60" />
        </div>

        {/* TOP NAVIGATION BAR */}
        <TopNavBar
          selectedModel={settings?.selectedModel || 'gemini-3.8-flash'}
          onSelectModel={(modelId) => setModel(modelId)}
          onOpenSearch={onOpenSearch}
          onOpenNotifications={onOpenNotifications}
          onToggleSidebar={() => setMobileSidebarOpen(true)}
          onOpenSettings={onOpenSettings}
        />

        {/* CENTRAL SCROLLABLE CONTENT */}
        <main className="flex-1 overflow-y-auto min-h-0 relative z-10 scroll-smooth">
          
          {/* If there is an active chat with messages, display message history */}
          {isChatActive ? (
            <div className="max-w-4xl mx-auto py-6 px-4">
              <MessageList
                onSelectPrompt={(text) => sendMessage(text)}
                onVoiceOpen={onOpenVoice}
                onRunPreview={(code, language) => {
                  onOpenStudio(language === 'html' || language === 'jsx' || language === 'tsx' ? 'website' : 'code', code);
                }}
              />
            </div>
          ) : (
            /* HOMEPAGE VIEW MATCHING REFERENCE DESIGN EXACTLY */
            <div className="max-w-5xl mx-auto py-6 sm:py-8">
              
              {/* 1. HERO SECTION */}
              <NovaHeroCenter />

              {/* 2. MAIN AI CHAT INPUT BOX */}
              <NovaMainChatInput
                initialText={prefilledPrompt}
                onSubmit={handleChatSubmit}
                onVoiceOpen={onOpenVoice}
                onToolSelect={(toolType) => {
                  if (toolType === 'image') onOpenImageStudio ? onOpenImageStudio() : onOpenStudio('image', '');
                  else if (toolType === 'code') onOpenCodeStudio ? onOpenCodeStudio() : onOpenStudio('code', '');
                  else if (toolType === 'write') onOpenWriteStudio ? onOpenWriteStudio() : onOpenStudio('write', '');
                  else onOpenStudio(toolType, '');
                }}
              />

              {/* 3. FIVE FEATURE CARDS */}
              <NovaFeatureCards
                onSelectCard={handleFeatureCardSelect}
              />

              {/* 4. RECENT CHATS ROW */}
              <RecentChatsRow
                recentChats={chatList}
                onSelectChat={(chat) => handleSelectRecentChat(chat)}
                onViewAll={onOpenSearch}
              />

              {/* 5. TRY THESE PROMPTS (6 Prompt Cards) */}
              <NovaPromptCards
                onSelectPrompt={handlePromptCardSelect}
              />

              {/* 5. FOOTER */}
              <NovaFooter />

            </div>
          )}

        </main>

        {/* If chat is active, show the bottom sticky input bar */}
        {isChatActive && (
          <div className="w-full shrink-0 relative z-20 pb-4 pt-1 bg-gradient-to-t from-[#040816] via-[#040816]/95 to-transparent">
            <NovaMainChatInput
              onSubmit={handleChatSubmit}
              onVoiceOpen={onOpenVoice}
              onToolSelect={(toolType) => {
                if (toolType === 'image') onOpenImageStudio ? onOpenImageStudio() : onOpenStudio('image', '');
                else if (toolType === 'code') onOpenCodeStudio ? onOpenCodeStudio() : onOpenStudio('code', '');
                else if (toolType === 'write') onOpenWriteStudio ? onOpenWriteStudio() : onOpenStudio('write', '');
                else onOpenStudio(toolType, '');
              }}
            />
          </div>
        )}

      </div>

    </div>
  );
};

export default NovaHubDashboard;
