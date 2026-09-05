import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { storageService } from '../services/storageService';
import { geminiService } from '../services/geminiService';
import { mockAiService } from '../services/mockAiService';

const ChatContext = createContext(null);

export const ChatProvider = ({ children }) => {
  const [chats, setChats] = useState(() => storageService.getChats());
  const [activeChatId, setActiveChatId] = useState(() => storageService.getActiveChatId());
  const [settings, setSettings] = useState(() => storageService.getSettings());
  const [userProfile, setUserProfile] = useState(() => storageService.getUserProfile());

  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingMessageId, setStreamingMessageId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  const [hasGeminiKey, setHasGeminiKey] = useState(true);

  const abortControllerRef = useRef(null);

  // Check health on mount
  useEffect(() => {
    geminiService.checkHealth().then((res) => {
      setHasGeminiKey(Boolean(res.hasGeminiKey));
    });
  }, []);

  // Save chats to localStorage on change
  useEffect(() => {
    storageService.saveChats(chats);
  }, [chats]);

  // Save active chat ID to localStorage
  useEffect(() => {
    storageService.saveActiveChatId(activeChatId);
  }, [activeChatId]);

  // Derived current active chat object
  const activeChat = chats.find((c) => c.id === activeChatId) || null;

  const showToast = (message, type = 'info') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  const createNewChat = (initialPrompt = '') => {
    if (isStreaming) stopStreaming();

    const newChatId = `chat_${Date.now()}`;
    const newChat = {
      id: newChatId,
      title: initialPrompt ? (initialPrompt.length > 30 ? initialPrompt.slice(0, 30) + '...' : initialPrompt) : 'New Conversation',
      messages: [],
      createdAt: new Date().toISOString(),
      pinned: false,
      model: settings.selectedModel || 'gemini-3.8-flash',
    };

    setChats((prev) => [newChat, ...prev]);
    setActiveChatId(newChatId);

    if (initialPrompt) {
      setTimeout(() => {
        sendMessageToChat(newChatId, initialPrompt);
      }, 60);
    }

    return newChatId;
  };

  const selectChat = (chatId) => {
    if (isStreaming) stopStreaming();
    setActiveChatId(chatId);
    setSidebarOpen(false);
  };

  const deleteChat = (chatId) => {
    if (isStreaming && activeChatId === chatId) {
      stopStreaming();
    }

    setChats((prev) => prev.filter((c) => c.id !== chatId));

    if (activeChatId === chatId) {
      const remaining = chats.filter((c) => c.id !== chatId);
      setActiveChatId(remaining.length > 0 ? remaining[0].id : null);
    }
    showToast('Conversation deleted', 'info');
  };

  const renameChat = (chatId, newTitle) => {
    if (!newTitle.trim()) return;
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, title: newTitle.trim() } : c))
    );
    showToast('Chat renamed', 'success');
  };

  const togglePinChat = (chatId) => {
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, pinned: !c.pinned } : c))
    );
  };

  const setModel = (modelId) => {
    setSettings((prev) => {
      const updated = { ...prev, selectedModel: modelId };
      storageService.saveSettings(updated);
      return updated;
    });
    showToast(`Model switched to ${modelId}`, 'info');
  };

  const sendMessageToChat = async (targetChatId, text, attachments = []) => {
    if (!text.trim() && attachments.length === 0) return;

    let chatId = targetChatId;
    if (!chatId) {
      chatId = `chat_${Date.now()}`;
      const titleSnippet = text.trim() ? (text.length > 30 ? text.slice(0, 30) + '...' : text) : 'File attachment';
      const newChat = {
        id: chatId,
        title: titleSnippet,
        messages: [],
        createdAt: new Date().toISOString(),
        pinned: false,
        model: settings.selectedModel || 'gemini-3.8-flash',
      };
      setChats((prev) => [newChat, ...prev]);
      setActiveChatId(chatId);
    }

    const currentChat = chats.find(c => c.id === chatId) || { messages: [] };
    const currentMessages = currentChat.messages || [];

    const userMsgId = `msg_user_${Date.now()}`;
    const userMessage = {
      id: userMsgId,
      role: 'user',
      content: text,
      attachments: attachments,
      timestamp: new Date().toISOString(),
    };

    const aiMsgId = `msg_ai_${Date.now()}`;
    const aiMessage = {
      id: aiMsgId,
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
      isStreaming: true,
      model: settings.selectedModel || 'gemini-3.8-flash',
    };

    // Add user message & placeholder AI message
    setChats((prev) =>
      prev.map((c) => {
        if (c.id === chatId) {
          const title = c.messages.length === 0 && text.trim() 
            ? (text.length > 32 ? text.slice(0, 32) + '...' : text) 
            : c.title;

          return {
            ...c,
            title,
            messages: [...c.messages, userMessage, aiMessage],
          };
        }
        return c;
      })
    );

    setIsStreaming(true);
    setStreamingMessageId(aiMsgId);
    abortControllerRef.current = new AbortController();

    const formattedMessagesForApi = [
      ...currentMessages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
      { role: 'user', content: text },
    ];

    try {
      await geminiService.streamChat({
        messages: formattedMessagesForApi,
        prompt: text,
        conversationId: chatId,
        attachments,
        model: settings.selectedModel || 'gemini-3.8-flash',
        systemPrompt: settings.systemPrompt,
        webSearch: Boolean(settings.webSearch),
        signal: abortControllerRef.current.signal,
        onStatus: (statusText) => {
          setChats((prev) =>
            prev.map((c) => {
              if (c.id === chatId) {
                return {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.id === aiMsgId ? { ...m, status: statusText } : m
                  ),
                };
              }
              return c;
            })
          );
        },
        onSources: (sources) => {
          setChats((prev) =>
            prev.map((c) => {
              if (c.id === chatId) {
                return {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.id === aiMsgId ? { ...m, sources } : m
                  ),
                };
              }
              return c;
            })
          );
        },
        onChunk: (accumulatedText) => {
          setChats((prev) =>
            prev.map((c) => {
              if (c.id === chatId) {
                return {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.id === aiMsgId ? { ...m, content: accumulatedText } : m
                  ),
                };
              }
              return c;
            })
          );
        },
        onComplete: (finalText, metadata) => {
          setChats((prev) =>
            prev.map((c) => {
              if (c.id === chatId) {
                return {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.id === aiMsgId ? { 
                      ...m, 
                      content: finalText, 
                      isStreaming: false,
                      modelUsed: metadata?.model || m.model,
                      sources: metadata?.sources || m.sources,
                      status: undefined
                    } : m
                  ),
                };
              }
              return c;
            })
          );
          setIsStreaming(false);
          setStreamingMessageId(null);
        },
        onError: async (errMsg) => {
          // If server fails or offline, provide graceful fallback
          console.warn('Falling back to local simulation:', errMsg);
          await mockAiService.streamResponse(
            text,
            settings.selectedModel,
            (partialText) => {
              setChats((prev) =>
                prev.map((c) => {
                  if (c.id === chatId) {
                    return {
                      ...c,
                      messages: c.messages.map((m) =>
                        m.id === aiMsgId ? { ...m, content: partialText } : m
                      ),
                    };
                  }
                  return c;
                })
              );
            },
            (finalText) => {
              setChats((prev) =>
                prev.map((c) => {
                  if (c.id === chatId) {
                    return {
                      ...c,
                      messages: c.messages.map((m) =>
                        m.id === aiMsgId ? { ...m, content: finalText, isStreaming: false } : m
                      ),
                    };
                  }
                  return c;
                })
              );
              setIsStreaming(false);
              setStreamingMessageId(null);
            },
            abortControllerRef.current?.signal
          );
        },
      });
    } catch (e) {
      console.error('Chat error:', e);
      setIsStreaming(false);
      setStreamingMessageId(null);
    }
  };

  const sendMessage = (text, attachments = []) => {
    sendMessageToChat(activeChatId, text, attachments);
  };

  const regenerateResponse = async (aiMessageId) => {
    if (isStreaming || !activeChat) return;

    const messageIndex = activeChat.messages.findIndex((m) => m.id === aiMessageId);
    if (messageIndex === -1) return;

    let lastUserPrompt = '';
    const messagesBefore = [];
    for (let i = 0; i < messageIndex; i++) {
      messagesBefore.push(activeChat.messages[i]);
      if (activeChat.messages[i].role === 'user') {
        lastUserPrompt = activeChat.messages[i].content;
      }
    }

    if (!lastUserPrompt) return;

    setChats((prev) =>
      prev.map((c) => {
        if (c.id === activeChatId) {
          return {
            ...c,
            messages: c.messages.map((m) =>
              m.id === aiMessageId ? { ...m, content: '', isStreaming: true } : m
            ),
          };
        }
        return c;
      })
    );

    setIsStreaming(true);
    setStreamingMessageId(aiMessageId);
    abortControllerRef.current = new AbortController();

    const formattedMessagesForApi = messagesBefore.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    try {
      await geminiService.streamChat({
        messages: formattedMessagesForApi,
        model: settings.selectedModel || 'gemini-3.8-flash',
        systemPrompt: settings.systemPrompt,
        webSearch: Boolean(settings.webSearch),
        signal: abortControllerRef.current.signal,
        onChunk: (accumulatedText) => {
          setChats((prev) =>
            prev.map((c) => {
              if (c.id === activeChatId) {
                return {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.id === aiMessageId ? { ...m, content: accumulatedText } : m
                  ),
                };
              }
              return c;
            })
          );
        },
        onComplete: (finalText) => {
          setChats((prev) =>
            prev.map((c) => {
              if (c.id === activeChatId) {
                return {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.id === aiMessageId ? { ...m, content: finalText, isStreaming: false } : m
                  ),
                };
              }
              return c;
            })
          );
          setIsStreaming(false);
          setStreamingMessageId(null);
          showToast('Response regenerated', 'success');
        },
        onError: () => {
          setIsStreaming(false);
          setStreamingMessageId(null);
        }
      });
    } catch (e) {
      setIsStreaming(false);
      setStreamingMessageId(null);
    }
  };

  const stopStreaming = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setIsStreaming(false);
    setStreamingMessageId(null);

    if (activeChatId && streamingMessageId) {
      setChats((prev) =>
        prev.map((c) => {
          if (c.id === activeChatId) {
            return {
              ...c,
              messages: c.messages.map((m) =>
                m.id === streamingMessageId ? { ...m, isStreaming: false } : m
              ),
            };
          }
          return c;
        })
      );
    }
  };

  const clearAllChats = () => {
    if (isStreaming) stopStreaming();
    storageService.clearAllData();
    setChats([]);
    setActiveChatId(null);
    showToast('All chat history cleared', 'info');
  };

  const updateSettings = (newSettings) => {
    setSettings(newSettings);
    storageService.saveSettings(newSettings);
    showToast('Settings saved successfully', 'success');
  };

  return (
    <ChatContext.Provider
      value={{
        chats,
        chatList: chats,
        activeChatId,
        activeChat,
        isStreaming,
        streamingMessageId,
        sidebarOpen,
        setSidebarOpen,
        settingsOpen,
        setSettingsOpen,
        settings,
        userProfile,
        toast,
        hasGeminiKey,
        showToast,
        createNewChat,
        selectChat,
        deleteChat,
        renameChat,
        togglePinChat,
        setModel,
        sendMessage,
        regenerateResponse,
        stopStreaming,
        clearAllChats,
        updateSettings,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
