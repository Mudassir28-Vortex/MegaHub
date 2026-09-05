import { GeminiProvider } from './geminiProvider';
import { OpenAIProvider } from './openaiProvider';
import { AnthropicProvider } from './anthropicProvider';
import { LLMProvider, ModelDefinition } from './types';

class ProviderRegistry {
  private providers: Map<string, LLMProvider> = new Map();

  constructor() {
    this.register(new GeminiProvider());
    this.register(new OpenAIProvider());
    this.register(new AnthropicProvider());
  }

  register(provider: LLMProvider): void {
    this.providers.set(provider.providerId, provider);
  }

  getProvider(providerId: string): LLMProvider | undefined {
    return this.providers.get(providerId);
  }

  getDefaultProvider(): LLMProvider {
    // Prefer Gemini if configured, otherwise first configured, or Gemini fallback
    const gemini = this.providers.get('gemini');
    if (gemini?.isConfigured()) return gemini;

    for (const p of this.providers.values()) {
      if (p.isConfigured()) return p;
    }

    return gemini || Array.from(this.providers.values())[0];
  }

  getAllModels(): ModelDefinition[] {
    const models: ModelDefinition[] = [];
    for (const p of this.providers.values()) {
      // Only include models from configured providers to avoid claiming unavailable access
      if (p.isConfigured() || p.providerId === 'gemini') {
        models.push(...p.listModels());
      }
    }
    return models;
  }

  getProviderStatus(): Array<{
    id: string;
    name: string;
    configured: boolean;
    models: ModelDefinition[];
  }> {
    return Array.from(this.providers.values()).map((p) => ({
      id: p.providerId,
      name: p.name,
      configured: p.isConfigured(),
      models: p.listModels(),
    }));
  }

  findProviderForModel(modelId?: string): { provider: LLMProvider; model: string } {
    if (!modelId) {
      return { provider: this.getDefaultProvider(), model: 'gemini-3.8-flash' };
    }

    if (modelId.startsWith('gpt-')) {
      const openai = this.providers.get('openai');
      if (openai?.isConfigured()) return { provider: openai, model: modelId };
    }

    if (modelId.startsWith('claude-')) {
      const anthropic = this.providers.get('anthropic');
      if (anthropic?.isConfigured()) return { provider: anthropic, model: modelId };
    }

    // Default to Gemini
    const gemini = this.providers.get('gemini') || this.getDefaultProvider();
    return { provider: gemini, model: modelId };
  }
}

export const providerRegistry = new ProviderRegistry();
