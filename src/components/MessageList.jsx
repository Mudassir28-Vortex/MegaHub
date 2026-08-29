import React, { useEffect, useRef } from 'react';
import { useChat } from '../context/ChatContext';
import { MessageItem } from './MessageItem';
import { WelcomeScreen } from './WelcomeScreen';

export const MessageList = ({ onSelectPrompt, onVoiceOpen, onRunPreview }) => {
  const { activeChat, sendMessage } = useChat();
  const bottomRef = useRef(null);

  const messages = activeChat ? activeChat.messages : [];

  // Smooth auto-scroll to bottom on message additions or stream updates
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!activeChat || messages.length === 0) {
    return (
      <div className="flex-1 overflow-y-auto flex items-center justify-center">
        <WelcomeScreen 
          onSelectPrompt={(prompt) => {
            if (onSelectPrompt) onSelectPrompt(prompt);
            else sendMessage(prompt);
          }}
          onVoiceOpen={onVoiceOpen}
        />
      </div>
    );
  }

  // Identify last AI message ID for regenerate button
  let lastAiMsgId = null;
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === 'assistant') {
      lastAiMsgId = messages[i].id;
      break;
    }
  }

  return (
    <div className="flex-1 overflow-y-auto pb-4 pt-2">
      {messages.map((message) => (
        <MessageItem
          key={message.id}
          message={message}
          isLastAiMessage={message.id === lastAiMsgId}
          onRunPreview={onRunPreview}
        />
      ))}
      <div ref={bottomRef} className="h-6" />
    </div>
  );
};

