/**
 * Multi-Model LLM Provider Interfaces for MegaHub AI
 */

import { MessageAttachment, ToolCallRecord } from '../db/database';

export interface ModelDefinition {
  id: string;
  name: string;
  provider: 'gemini' | 'openai' | 'anthropic' | 'local';
  modelId: string;
  description: string;
  contextWindow: number;
  supportsVision: boolean;
  supportsTools: boolean;
  supportsCode: boolean;
  badge?: string;
  isDefault?: boolean;
}

export interface ProviderRequestMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  attachments?: MessageAttachment[];
}

export interface ProviderRequest {
  messages: ProviderRequestMessage[];
  model?: string;
  systemPrompt?: string;
  temperature?: number;
  maxOutputTokens?: number;
  webSearch?: boolean;
  tools?: any[];
  attachments?: MessageAttachment[];
}

export interface ProviderResponse {
  content: string;
  model: string;
  provider: string;
  toolCalls?: ToolCallRecord[];
  sources?: Array<{ title: string; url: string }>;
  thoughts?: string;
  usage?: {
    promptTokens?: number;
    completionTokens?: number;
    totalTokens?: number;
  };
}

export interface StreamEvent {
  type: 'status' | 'chunk' | 'tool_start' | 'tool_end' | 'sources' | 'done' | 'error';
  data: any;
}

export interface LLMProvider {
  readonly name: string;
  readonly providerId: 'gemini' | 'openai' | 'anthropic' | 'local';
  isConfigured(): boolean;
  listModels(): ModelDefinition[];
  generateResponse(request: ProviderRequest): Promise<ProviderResponse>;
  streamResponse(
    request: ProviderRequest,
    onChunk: (chunk: string) => void,
    onEvent?: (event: StreamEvent) => void
  ): Promise<ProviderResponse>;
  analyzeImage?(imageData: string, mimeType: string, prompt: string): Promise<string>;
  analyzeFile?(fileText: string, fileName: string, prompt: string): Promise<string>;
  generateCode?(prompt: string, language?: string): Promise<string>;
}
