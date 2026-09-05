// Client-side service communicating with MegaHub AI backend orchestrator endpoints

export const geminiService = {
  /**
   * Stream response from server-side MegaHub AI Orchestrator using SSE
   */
  streamChat: async ({
    messages,
    prompt,
    conversationId,
    attachments = [],
    mode = 'chat',
    model = 'gemini-3.8-flash',
    systemPrompt = '',
    webSearch = false,
    onChunk,
    onStatus,
    onSources,
    onComplete,
    onError,
    signal,
  }) => {
    try {
      const response = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages,
          prompt,
          conversationId,
          attachments,
          mode,
          model,
          systemPrompt,
          webSearch,
        }),
        signal,
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP status ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let fullText = '';
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('data: ')) {
            const jsonStr = trimmed.substring(6);
            if (jsonStr && jsonStr !== '[DONE]') {
              try {
                const data = JSON.parse(jsonStr);
                if (data.status && onStatus) {
                  onStatus(data.status);
                }
                if (data.sources && onSources) {
                  onSources(data.sources);
                }
                if (data.chunk) {
                  fullText += data.chunk;
                  if (onChunk) onChunk(fullText, data.chunk);
                }
                if (data.error) {
                  if (onError) onError(data.error);
                }
                if (data.done) {
                  if (onComplete) onComplete(fullText, data.metadata);
                  return fullText;
                }
              } catch (e) {
                console.warn('Error parsing SSE data:', e, jsonStr);
              }
            }
          }
        }
      }

      if (onComplete && !signal?.aborted) {
        onComplete(fullText);
      }
      return fullText;
    } catch (err) {
      if (err.name === 'AbortError') {
        console.log('Stream aborted by user');
      } else {
        console.error('Chat stream error:', err);
        if (onError) onError(err.message || 'Failed to stream response');
      }
    }
  },

  /**
   * Generate an image using Google GenAI Image models
   */
  generateImage: async ({ prompt, aspectRatio = '1:1', imageSize = '1K', highQuality = false }) => {
    const response = await fetch('/api/generate-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, aspectRatio, imageSize, highQuality }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Failed to generate image');
    }
    return data;
  },

  /**
   * Code Assistant actions (explain, fix, optimize, test, generate)
   */
  codeAssist: async ({ code, language = 'javascript', action = 'explain', customInstructions = '' }) => {
    const response = await fetch('/api/code-assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, language, action, customInstructions }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Failed to process code request');
    }
    return data;
  },

  /**
   * Write & Edit text transformations
   */
  writeEdit: async ({ text, action = 'summarize', targetTone = 'professional', targetLanguage = 'Spanish' }) => {
    const response = await fetch('/api/write-edit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, action, targetTone, targetLanguage }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Failed to process writing transformation');
    }
    return data;
  },

  /**
   * Health and model capabilities check
   */
  checkHealth: async () => {
    try {
      const response = await fetch('/api/health');
      return await response.json();
    } catch (e) {
      return { status: 'offline', hasGeminiKey: false };
    }
  },
};
