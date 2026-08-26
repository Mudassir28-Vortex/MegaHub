import React from 'react';
import { ChatProvider } from './context/ChatContext';
import { UnifiedTemplateView } from './components/UnifiedTemplateView';
import { Toast } from './components/Toast';

export default function App() {
  return (
    <ChatProvider>
      <UnifiedTemplateView />
      <Toast />
    </ChatProvider>
  );
}
