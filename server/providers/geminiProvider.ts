import { GoogleGenAI } from '@google/genai';
import { LLMProvider, ModelDefinition, ProviderRequest, ProviderResponse, StreamEvent } from './types';

export class GeminiProvider implements LLMProvider {
  readonly name = 'Google Gemini';
  readonly providerId = 'gemini' as const;
  private client: GoogleGenAI | null = null;

  constructor() {
    this.initClient();
  }

  private initClient(): void {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      this.client = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'megahub-ai-orchestrator',
          },
        },
      });
    } else {
      this.client = null;
    }
  }

  isConfigured(): boolean {
    if (!this.client && process.env.GEMINI_API_KEY) {
      this.initClient();
    }
    return Boolean(this.client);
  }

  listModels(): ModelDefinition[] {
    return [
      {
        id: 'gemini-3.8-flash',
        name: 'MegaHub Gemini (3.8 Flash)',
        provider: 'gemini',
        modelId: 'gemini-3.8-flash',
        description: 'Flagship multimodal reasoning engine with ultra-fast neural generation',
        contextWindow: 1048576,
        supportsVision: true,
        supportsTools: true,
        supportsCode: true,
        isDefault: true,
        badge: '★ Flagship',
      },
      {
        id: 'gemini-3.1-flash-lite',
        name: 'Gemini Flash Lite',
        provider: 'gemini',
        modelId: 'gemini-3.1-flash-lite',
        description: 'Low-latency, resource-efficient model for quick responses and lightweight tasks',
        contextWindow: 1048576,
        supportsVision: true,
        supportsTools: true,
        supportsCode: true,
        badge: '⚡ Ultra-Fast',
      },
      {
        id: 'gemini-3.1-pro-preview',
        name: 'Gemini Pro Preview',
        provider: 'gemini',
        modelId: 'gemini-3.1-pro-preview',
        description: 'Advanced reasoning, deep logic, STEM calculation, and complex architecture',
        contextWindow: 2097152,
        supportsVision: true,
        supportsTools: true,
        supportsCode: true,
        badge: '✦ Deep Reasoning',
      },
      {
        id: 'gemini-2.5-flash',
        name: 'Gemini 2.5 Flash',
        provider: 'gemini',
        modelId: 'gemini-2.5-flash',
        description: 'Stable general-purpose workhorse model for streaming and tool calls',
        contextWindow: 1048576,
        supportsVision: true,
        supportsTools: true,
        supportsCode: true,
      },
      {
        id: 'gemini-2.5-pro',
        name: 'Gemini 2.5 Pro',
        provider: 'gemini',
        modelId: 'gemini-2.5-pro',
        description: 'Comprehensive high-precision model for long-document analysis and coding',
        contextWindow: 2097152,
        supportsVision: true,
        supportsTools: true,
        supportsCode: true,
      },
    ];
  }

  private resolveModelId(model?: string): string {
    if (!model) return 'gemini-3.8-flash';
    if (model.includes('3.8-flash')) return 'gemini-3.8-flash';
    if (model.includes('3.7-flash')) return 'gemini-3.8-flash'; // Gracefully upgrade legacy references
    if (model.includes('3.1-pro') || model === 'gemini-pro') return 'gemini-3.1-pro-preview';
    if (model.includes('3.1-flash') || model.includes('lite') || model === 'gemini-flash') return 'gemini-3.1-flash-lite';
    if (model.includes('2.5-pro')) return 'gemini-2.5-pro';
    if (model.includes('2.5-flash')) return 'gemini-2.5-flash';
    return 'gemini-3.8-flash';
  }

  private formatContents(messages: ProviderRequest['messages']) {
    return messages.map((m) => {
      const role = m.role === 'assistant' ? 'model' : 'user';
      const parts: any[] = [];

      // Add image attachments as inlineData if available
      if (m.attachments && m.attachments.length > 0) {
        for (const att of m.attachments) {
          if (att.data && att.type?.startsWith('image/')) {
            const cleanBase64 = att.data.includes('base64,') ? att.data.split('base64,')[1] : att.data;
            parts.push({
              inlineData: {
                data: cleanBase64,
                mimeType: att.type || 'image/jpeg',
              },
            });
          } else if (att.extractedText) {
            parts.push({
              text: `[Uploaded File: ${att.name}]\n${att.extractedText}\n[End of File Content]\n`,
            });
          }
        }
      }

      // Add primary content text
      if (m.content) {
        parts.push({ text: m.content });
      }

      return { role, parts };
    });
  }

  async generateResponse(request: ProviderRequest): Promise<ProviderResponse> {
    if (!this.isConfigured() || !this.client) {
      throw new Error('Gemini API key is not configured.');
    }

    const modelId = this.resolveModelId(request.model);
    const contents = this.formatContents(request.messages);

    const config: Record<string, any> = {
      systemInstruction: request.systemPrompt,
      temperature: request.temperature ?? 0.7,
    };

    if (request.webSearch) {
      config.tools = [{ googleSearch: {} }];
    }

    const candidateModels = [
      modelId,
      'gemini-3.8-flash',
      'gemini-2.5-flash',
      'gemini-3.1-flash-lite',
    ].filter((m, idx, self) => self.indexOf(m) === idx);

    let lastError: any = null;

    for (const candidate of candidateModels) {
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const res = await this.client.models.generateContent({
            model: candidate,
            contents,
            config,
          });

          const text = res.text || '';
          const sources = this.extractSources(res);

          return {
            content: text,
            model: candidate,
            provider: this.name,
            sources,
          };
        } catch (err: any) {
          lastError = err;
          const isRetryable =
            err?.status === 503 ||
            err?.status === 429 ||
            err?.message?.includes('503') ||
            err?.message?.includes('UNAVAILABLE') ||
            err?.message?.includes('high demand');

          if (isRetryable && attempt < 2) {
            await new Promise((r) => setTimeout(r, 800 * attempt));
            continue;
          }
          break; // move to next candidate model
        }
      }
    }

    throw lastError || new Error('Failed to generate response across all Gemini model tiers.');
  }

  async streamResponse(
    request: ProviderRequest,
    onChunk: (chunk: string) => void,
    onEvent?: (event: StreamEvent) => void
  ): Promise<ProviderResponse> {
    if (!this.isConfigured() || !this.client) {
      throw new Error('Gemini API key is not configured.');
    }

    const modelId = this.resolveModelId(request.model);
    const contents = this.formatContents(request.messages);

    const config: Record<string, any> = {
      systemInstruction: request.systemPrompt,
      temperature: request.temperature ?? 0.7,
    };

    if (request.webSearch) {
      config.tools = [{ googleSearch: {} }];
      if (onEvent) {
        onEvent({ type: 'status', data: { message: 'Searching live Google sources...' } });
      }
    }

    let accumulatedText = '';
    let sources: Array<{ title: string; url: string }> = [];

    const candidateModels = [
      modelId,
      'gemini-3.8-flash',
      'gemini-2.5-flash',
      'gemini-3.1-flash-lite',
    ].filter((m, idx, self) => self.indexOf(m) === idx);

    let lastStreamError: any = null;

    for (let i = 0; i < candidateModels.length; i++) {
      const currentModel = candidateModels[i];

      try {
        if (i > 0 && onEvent) {
          onEvent({
            type: 'status',
            data: { message: `Switching to high-availability engine (${currentModel})...` },
          });
        }

        const stream = await this.client.models.generateContentStream({
          model: currentModel,
          contents,
          config,
        });

        for await (const chunk of stream) {
          const chunkText = chunk.text || '';
          if (chunkText) {
            accumulatedText += chunkText;
            onChunk(chunkText);
          }

          // Extract grounding chunks if present in stream
          const extracted = this.extractSources(chunk);
          if (extracted.length > 0) {
            sources = extracted;
            if (onEvent) {
              onEvent({ type: 'sources', data: { sources } });
            }
          }
        }

        // If we successfully received output, return it
        if (accumulatedText.length > 0) {
          return {
            content: accumulatedText,
            model: currentModel,
            provider: this.name,
            sources: sources.length > 0 ? sources : undefined,
          };
        }
      } catch (err: any) {
        lastStreamError = err;
        console.warn(`Stream failed on model ${currentModel}:`, err?.message || err);

        // If we already sent chunks to the client, we cannot cleanly restart from 0
        if (accumulatedText.length > 0) {
          return {
            content: accumulatedText,
            model: currentModel,
            provider: this.name,
            sources: sources.length > 0 ? sources : undefined,
          };
        }

        // Otherwise, pause slightly and try next candidate
        await new Promise((r) => setTimeout(r, 600));
      }
    }

    // Fallback: If streaming failed completely without producing chunks, try a synchronous fallback call
    try {
      if (onEvent) {
        onEvent({ type: 'status', data: { message: 'Recovering with direct synthesis...' } });
      }
      const directResponse = await this.generateResponse(request);
      if (directResponse.content) {
        accumulatedText = directResponse.content;
        onChunk(accumulatedText);
        return directResponse;
      }
    } catch (fallbackErr: any) {
      console.error('Direct fallback also failed:', fallbackErr);
    }

    throw lastStreamError || new Error('Stream failed across all model tiers.');
  }

  async analyzeImage(imageData: string, mimeType: string, prompt: string): Promise<string> {
    if (!this.isConfigured() || !this.client) {
      throw new Error('Gemini API key is not configured.');
    }

    const cleanBase64 = imageData.includes('base64,') ? imageData.split('base64,')[1] : imageData;
    const contents = {
      parts: [
        {
          inlineData: {
            data: cleanBase64,
            mimeType: mimeType || 'image/png',
          },
        },
        { text: prompt || 'Analyze this image in detail and describe its contents, layout, text, and key elements.' },
      ],
    };

    const models = ['gemini-3.8-flash', 'gemini-2.5-flash', 'gemini-3.1-flash-lite'];
    for (const model of models) {
      try {
        const response = await this.client.models.generateContent({
          model,
          contents,
        });
        return response.text || '';
      } catch (e) {
        console.warn(`analyzeImage failed on ${model}, trying next...`);
      }
    }
    return '';
  }

  async analyzeFile(fileText: string, fileName: string, prompt: string): Promise<string> {
    if (!this.isConfigured() || !this.client) {
      throw new Error('Gemini API key is not configured.');
    }

    const contents = `[File Name: ${fileName}]\n\`\`\`\n${fileText.slice(0, 50000)}\n\`\`\`\n\nTask: ${prompt}`;
    const models = ['gemini-3.8-flash', 'gemini-2.5-flash', 'gemini-3.1-flash-lite'];

    for (const model of models) {
      try {
        const response = await this.client.models.generateContent({
          model,
          contents,
        });
        return response.text || '';
      } catch (e) {
        console.warn(`analyzeFile failed on ${model}, trying next...`);
      }
    }
    return '';
  }

  async generateCode(prompt: string, language = 'typescript'): Promise<string> {
    if (!this.isConfigured() || !this.client) {
      throw new Error('Gemini API key is not configured.');
    }

    const contents = `Write clean, production-ready, modular ${language} code for the following specification:\n\n${prompt}`;
    const models = ['gemini-3.8-flash', 'gemini-2.5-flash', 'gemini-3.1-flash-lite'];

    for (const model of models) {
      try {
        const response = await this.client.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction: 'You are an expert software engineer specializing in clean, robust, modern code.',
          },
        });
        return response.text || '';
      } catch (e) {
        console.warn(`generateCode failed on ${model}, trying next...`);
      }
    }
    return '';
  }

  private extractSources(response: any): Array<{ title: string; url: string }> {
    const list: Array<{ title: string; url: string }> = [];
    try {
      const candidates = response.candidates || [];
      for (const candidate of candidates) {
        const metadata = candidate.groundingMetadata;
        if (metadata && metadata.groundingChunks) {
          for (const chunk of metadata.groundingChunks) {
            if (chunk.web?.uri) {
              list.push({
                title: chunk.web.title || new URL(chunk.web.uri).hostname,
                url: chunk.web.uri,
              });
            }
          }
        }
      }
    } catch {
      // Ignore source parse errors
    }
    return list;
  }
}
