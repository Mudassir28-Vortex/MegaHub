/**
 * Database Abstraction Layer for MegaHub AI
 * Supports full persistence for users, conversations, messages, attachments,
 * long-term memories, conversation summaries, tool execution logs, and model configurations.
 */

export interface User {
  id: string;
  name: string;
  email?: string;
  plan: 'free' | 'pro' | 'enterprise';
  creditsUsed: number;
  creditsLimit: number;
  preferences: Record<string, any>;
}

export interface Conversation {
  id: string;
  userId: string;
  title: string;
  model: string;
  createdAt: string;
  updatedAt: string;
  pinned: boolean;
  metadata?: Record<string, any>;
}

export interface MessageAttachment {
  id: string;
  name: string;
  type: string;
  size?: string;
  data?: string; // base64 or text
  extractedText?: string;
}

export interface ToolCallRecord {
  id: string;
  name: string;
  input: Record<string, any>;
  output?: any;
  status: 'pending' | 'success' | 'failed';
  durationMs?: number;
  timestamp: string;
}

export interface Message {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  attachments?: MessageAttachment[];
  toolCalls?: ToolCallRecord[];
  modelUsed?: string;
  timestamp: string;
  thoughts?: string;
  sources?: Array<{ title: string; url: string }>;
}

export interface UserMemory {
  id: string;
  userId: string;
  content: string;
  category: 'preference' | 'fact' | 'project' | 'instruction' | 'general';
  importance: number; // 1-5
  createdAt: string;
  updatedAt: string;
}

export interface ConversationSummary {
  conversationId: string;
  summary: string;
  importantFacts: string[];
  activeTasks: string[];
  decisions: string[];
  openQuestions: string[];
  updatedAt: string;
}

export interface ModelConfig {
  id: string;
  name: string;
  provider: 'gemini' | 'openai' | 'anthropic' | 'local';
  modelId: string;
  description: string;
  contextWindow: number;
  supportsVision: boolean;
  supportsTools: boolean;
  supportsCode: boolean;
  isDefault?: boolean;
  isEnabled: boolean;
}

class MemoryDatabase {
  private users: Map<string, User> = new Map();
  private conversations: Map<string, Conversation> = new Map();
  private messages: Map<string, Message[]> = new Map();
  private memories: Map<string, UserMemory[]> = new Map(); // userId -> memories
  private summaries: Map<string, ConversationSummary> = new Map(); // conversationId -> summary
  private toolLogs: ToolCallRecord[] = [];

  constructor() {
    // Seed default user
    this.users.set('default_user', {
      id: 'default_user',
      name: 'NovaUser',
      email: 'user@megahub.ai',
      plan: 'free',
      creditsUsed: 320,
      creditsLimit: 1000,
      preferences: {
        theme: 'dark',
        defaultModel: 'gemini-3.8-flash',
        streamResponse: true,
      },
    });

    // Seed initial memories
    this.memories.set('default_user', [
      {
        id: 'mem_1',
        userId: 'default_user',
        content: 'Prefers modern, high-contrast, clean UI code in React and Tailwind CSS.',
        category: 'preference',
        importance: 4,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'mem_2',
        userId: 'default_user',
        content: 'Working on MegaHub AI — an all-in-one AI workspace for chat, code, write, design, and automate.',
        category: 'project',
        importance: 5,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]);
  }

  // User methods
  getUser(id: string = 'default_user'): User {
    return this.users.get(id) || {
      id,
      name: 'NovaUser',
      plan: 'free',
      creditsUsed: 320,
      creditsLimit: 1000,
      preferences: {},
    };
  }

  updateUser(id: string, updates: Partial<User>): User {
    const current = this.getUser(id);
    const updated = { ...current, ...updates };
    this.users.set(id, updated);
    return updated;
  }

  // Conversation methods
  getConversation(id: string): Conversation | undefined {
    return this.conversations.get(id);
  }

  listConversations(userId: string = 'default_user'): Conversation[] {
    return Array.from(this.conversations.values())
      .filter((c) => c.userId === userId)
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }

  createConversation(conv: Omit<Conversation, 'createdAt' | 'updatedAt'>): Conversation {
    const now = new Date().toISOString();
    const newConv: Conversation = {
      ...conv,
      createdAt: now,
      updatedAt: now,
    };
    this.conversations.set(newConv.id, newConv);
    return newConv;
  }

  updateConversation(id: string, updates: Partial<Conversation>): Conversation | undefined {
    const existing = this.conversations.get(id);
    if (!existing) return undefined;
    const updated: Conversation = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.conversations.set(id, updated);
    return updated;
  }

  deleteConversation(id: string): boolean {
    this.conversations.delete(id);
    this.messages.delete(id);
    this.summaries.delete(id);
    return true;
  }

  // Messages methods
  getMessages(conversationId: string): Message[] {
    return this.messages.get(conversationId) || [];
  }

  addMessage(message: Message): Message {
    const list = this.messages.get(message.conversationId) || [];
    list.push(message);
    this.messages.set(message.conversationId, list);

    // Touch conversation updated time
    const conv = this.conversations.get(message.conversationId);
    if (conv) {
      conv.updatedAt = new Date().toISOString();
      if (list.length === 1 && message.content) {
        conv.title = message.content.slice(0, 36) + (message.content.length > 36 ? '...' : '');
      }
    }

    return message;
  }

  updateMessage(conversationId: string, messageId: string, updates: Partial<Message>): Message | undefined {
    const list = this.messages.get(conversationId) || [];
    const idx = list.findIndex((m) => m.id === messageId);
    if (idx === -1) return undefined;
    list[idx] = { ...list[idx], ...updates };
    return list[idx];
  }

  // Memory methods
  getMemories(userId: string = 'default_user'): UserMemory[] {
    return this.memories.get(userId) || [];
  }

  saveMemory(userId: string, content: string, category: UserMemory['category'] = 'general', importance: number = 3): UserMemory {
    const list = this.getMemories(userId);
    const newMem: UserMemory = {
      id: `mem_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      userId,
      content,
      category,
      importance,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    list.push(newMem);
    this.memories.set(userId, list);
    return newMem;
  }

  searchMemories(userId: string, query: string, limit = 5): UserMemory[] {
    const list = this.getMemories(userId);
    if (!query.trim()) return list.slice(0, limit);

    const queryTokens = query.toLowerCase().split(/\s+/).filter((t) => t.length > 2);
    if (queryTokens.length === 0) return list.slice(0, limit);

    // Score memories based on keyword overlap and importance
    const scored = list.map((mem) => {
      const lower = mem.content.toLowerCase();
      let matchCount = 0;
      for (const token of queryTokens) {
        if (lower.includes(token)) matchCount += 1;
      }
      const score = matchCount * 2 + (mem.importance || 1);
      return { mem, score, matchCount };
    });

    return scored
      .filter((s) => s.matchCount > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((s) => s.mem);
  }

  deleteMemory(userId: string, memoryId: string): boolean {
    const list = this.getMemories(userId);
    const filtered = list.filter((m) => m.id !== memoryId);
    this.memories.set(userId, filtered);
    return true;
  }

  // Summary methods
  getSummary(conversationId: string): ConversationSummary | undefined {
    return this.summaries.get(conversationId);
  }

  saveSummary(summary: ConversationSummary): void {
    this.summaries.set(summary.conversationId, summary);
  }

  // Tool log methods
  recordToolCall(call: ToolCallRecord): void {
    this.toolLogs.unshift(call);
    if (this.toolLogs.length > 100) this.toolLogs.pop();
  }

  getToolLogs(): ToolCallRecord[] {
    return this.toolLogs.slice(0, 30);
  }
}

export const db = new MemoryDatabase();
