import React, { useEffect } from 'react';
import { ChatProvider, useChat } from './context/ChatContext';
import { Sidebar } from './components/Sidebar';
import { ChatHeader } from './components/ChatHeader';
import { MessageList } from './components/MessageList';
import { MessageInput } from './components/MessageInput';
import { SettingsModal } from './components/SettingsModal';
import { Toast } from './components/Toast';

const MainLayout = () => {
  const { createNewChat } = useChat();

  // Keyboard shortcut listener for Ctrl+N / Cmd+N
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        createNewChat();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [createNewChat]);

  return (
    <div className="flex h-screen w-screen bg-dark-bg text-slate-100 overflow-hidden font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Workspace */}
      <main className="flex-1 flex flex-col h-full min-w-0 bg-gradient-to-b from-dark-bg via-dark-bg to-[#06080e] relative">
        {/* Top Header */}
        <ChatHeader />

        {/* Scrollable Message List / Welcome Screen */}
        <MessageList />

        {/* Bottom Message Input Bar */}
        <MessageInput />

        {/* Settings Modal */}
        <SettingsModal />

        {/* Global Toast Banner */}
        <Toast />
      </main>
    </div>
  );
};

export default function App() {
  return (
    <ChatProvider>
      <MainLayout />
    </ChatProvider>
  );
}
