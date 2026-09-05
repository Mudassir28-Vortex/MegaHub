import { LLMProvider, ModelDefinition, ProviderRequest, ProviderResponse, StreamEvent } from './types';

export class OpenAIProvider implements LLMProvider {
  readonly name = 'OpenAI Compatible';
  readonly providerId = 'openai' as const;
  private apiKey: string | null = null;
  private baseUrl: string = 'https://api.openai.com/v1';

  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY || null;
    if (process.env.OPENAI_BASE_URL) {
      this.baseUrl = process.env.OPENAI_BASE_URL;
    }
  }

  isConfigured(): boolean {
    return Boolean(this.apiKey || process.env.OPENAI_API_KEY);
  }

  listModels(): ModelDefinition[] {
    return [
      {
        id: 'gpt-4o',
        name: 'GPT-4o Multimodal',
        provider: 'openai',
        modelId: 'gpt-4o',
        description: 'Omni multimodal reasoning engine with vision & code',
        contextWindow: 128000,
        supportsVision: true,
        supportsTools: true,
        supportsCode: true,
      },
      {
        id: 'gpt-4o-mini',
        name: 'GPT-4o Mini',
        provider: 'openai',
        modelId: 'gpt-4o-mini',
        description: 'High-speed, cost-efficient model for quick tasks',
        contextWindow: 128000,
        supportsVision: true,
        supportsTools: true,
        supportsCode: true,
      },
    ];
  }

  async generateResponse(request: ProviderRequest): Promise<ProviderResponse> {
    if (!this.isConfigured()) {
      throw new Error('OpenAI API key is not configured.');
    }

    const messages = [
      ...(request.systemPrompt ? [{ role: 'system', content: request.systemPrompt }] : []),
      ...request.messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    ];

    const res = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey || process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: request.model || 'gpt-4o-mini',
        messages,
        temperature: request.temperature ?? 0.7,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`OpenAI API error (${res.status}): ${errBody}`);
    }

    const data: any = await res.json();
    return {
      content: data.choices?.[0]?.message?.content || '',
      model: data.model || request.model || 'gpt-4o-mini',
      provider: this.name,
      usage: data.usage,
    };
  }

  async streamResponse(
    request: ProviderRequest,
    onChunk: (chunk: string) => void,
    onEvent?: (event: StreamEvent) => void
  ): Promise<ProviderResponse> {
    if (!this.isConfigured()) {
      throw new Error('OpenAI API key is not configured.');
    }

    const messages = [
      ...(request.systemPrompt ? [{ role: 'system', content: request.systemPrompt }] : []),
      ...request.messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    ];

    const res = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey || process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: request.model || 'gpt-4o-mini',
        messages,
        stream: true,
        temperature: request.temperature ?? 0.7,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`OpenAI API error (${res.status}): ${errBody}`);
    }

    let fullText = '';
    const reader = res.body?.getReader();
    const decoder = new TextDecoder();

    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const text = decoder.decode(value);
        const lines = text.split('\n');
        for (const line of lines) {
          if (line.startsWith('data: ') && !line.includes('[DONE]')) {
            try {
              const parsed = JSON.parse(line.slice(6));
              const token = parsed.choices?.[0]?.delta?.content || '';
              if (token) {
                fullText += token;
                onChunk(token);
              }
            } catch {
              // Ignore non-JSON chunks
            }
          }
        }
      }
    }

    return {
      content: fullText,
      model: request.model || 'gpt-4o-mini',
      provider: this.name,
    };
  }
}
