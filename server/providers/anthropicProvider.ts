import { LLMProvider, ModelDefinition, ProviderRequest, ProviderResponse, StreamEvent } from './types';

export class AnthropicProvider implements LLMProvider {
  readonly name = 'Anthropic Claude';
  readonly providerId = 'anthropic' as const;
  private apiKey: string | null = null;

  constructor() {
    this.apiKey = process.env.ANTHROPIC_API_KEY || null;
  }

  isConfigured(): boolean {
    return Boolean(this.apiKey || process.env.ANTHROPIC_API_KEY);
  }

  listModels(): ModelDefinition[] {
    return [
      {
        id: 'claude-3-5-sonnet',
        name: 'Claude 3.5 Sonnet',
        provider: 'anthropic',
        modelId: 'claude-3-5-sonnet-20241022',
        description: 'Industry-leading code generation, architectural analysis, and prose',
        contextWindow: 200000,
        supportsVision: true,
        supportsTools: true,
        supportsCode: true,
      },
      {
        id: 'claude-3-5-haiku',
        name: 'Claude 3.5 Haiku',
        provider: 'anthropic',
        modelId: 'claude-3-5-haiku-20241022',
        description: 'Fast, lightweight intelligence for quick queries',
        contextWindow: 200000,
        supportsVision: false,
        supportsTools: true,
        supportsCode: true,
      },
    ];
  }

  async generateResponse(request: ProviderRequest): Promise<ProviderResponse> {
    if (!this.isConfigured()) {
      throw new Error('Anthropic API key is not configured.');
    }

    const messages = request.messages.map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: m.content,
    }));

    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': this.apiKey || process.env.ANTHROPIC_API_KEY || '',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: request.model || 'claude-3-5-sonnet-20241022',
        max_tokens: request.maxOutputTokens || 4096,
        system: request.systemPrompt,
        messages,
        temperature: request.temperature ?? 0.7,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Anthropic error (${res.status}): ${err}`);
    }

    const data: any = await res.json();
    return {
      content: data.content?.[0]?.text || '',
      model: data.model || 'claude-3-5-sonnet',
      provider: this.name,
      usage: {
        promptTokens: data.usage?.input_tokens,
        completionTokens: data.usage?.output_tokens,
      },
    };
  }

  async streamResponse(
    request: ProviderRequest,
    onChunk: (chunk: string) => void,
    onEvent?: (event: StreamEvent) => void
  ): Promise<ProviderResponse> {
    const res = await this.generateResponse(request);
    onChunk(res.content);
    return res;
  }
}
