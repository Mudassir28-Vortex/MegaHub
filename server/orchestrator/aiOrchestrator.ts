import { db, Message, MessageAttachment, ToolCallRecord } from '../db/database';
import { providerRegistry } from '../providers/providerRegistry';
import { IntentDetector } from './intentDetector';
import { PromptBuilder } from './promptBuilder';
import { RAGEngine } from './ragEngine';
import { toolRegistry } from './toolRegistry';
import { ConversationSummarizer } from './conversationSummarizer';
import { StreamEvent } from '../providers/types';

export interface OrchestratorRequest {
  conversationId?: string;
  userId?: string;
  prompt: string;
  model?: string;
  mode?: 'chat' | 'code' | 'write' | 'image' | 'video' | 'tools';
  attachments?: MessageAttachment[];
  webSearch?: boolean;
}

export class AIOrchestrator {
  static async handleStream(
    req: OrchestratorRequest,
    onChunk: (text: string) => void,
    onEvent: (event: StreamEvent) => void
  ) {
    const userId = req.userId || 'default_user';
    const conversationId = req.conversationId || `conv_${Date.now()}`;
    const userPrompt = req.prompt || '';

    // 1. Ensure conversation exists in DB
    let conv = db.getConversation(conversationId);
    if (!conv) {
      conv = db.createConversation({
        id: conversationId,
        userId,
        title: userPrompt.slice(0, 36) || 'New Conversation',
        model: req.model || 'gemini-3.8-flash',
        pinned: false,
      });
    }

    // 2. Persist user message
    const userMessage: Message = {
      id: `msg_user_${Date.now()}`,
      conversationId,
      role: 'user',
      content: userPrompt,
      attachments: req.attachments,
      timestamp: new Date().toISOString(),
    };
    db.addMessage(userMessage);

    // 3. Step 1: Intent Detection
    onEvent({ type: 'status', data: { step: 'intent', message: 'Analyzing query intent & language...' } });
    const hasImages = Boolean(req.attachments?.some((a) => a.type?.startsWith('image/')));
    const intent = IntentDetector.detect(userPrompt, Boolean(req.attachments?.length), hasImages);

    // 4. Step 2: Retrieve Relevant Long-Term Memories
    const memories = db.searchMemories(userId, userPrompt, 3);

    // 5. Step 3: RAG Retrieval for Attachments / Documents
    let retrievedChunks: any[] = [];
    if (req.attachments && req.attachments.length > 0) {
      onEvent({ type: 'status', data: { step: 'rag', message: 'Extracting knowledge from attached documents...' } });
      retrievedChunks = RAGEngine.retrieveRelevantChunks(req.attachments, userPrompt, 3);
    }

    // 6. Step 4: Check Conversation Summary
    const history = db.getMessages(conversationId);
    let summary = db.getSummary(conversationId);
    if (!summary && history.length > 6) {
      summary = ConversationSummarizer.summarize(conversationId, history);
      db.saveSummary(summary);
    }

    // 7. Step 5: Check if direct Tool execution is requested (e.g. calculation)
    const executedTools: ToolCallRecord[] = [];
    if (intent.primaryIntent === 'math_calculation') {
      const exprMatch = userPrompt.match(/([\d\s\+\-\*\/\^\(\)\.\=]+)/);
      if (exprMatch) {
        onEvent({ type: 'status', data: { step: 'tool', message: 'Evaluating with precision math engine...' } });
        const toolResult = await toolRegistry.executeTool('calculator', { expression: exprMatch[1] });
        executedTools.push(toolResult);
        db.recordToolCall(toolResult);
      }
    }

    // 8. Step 6: Assemble Unified Prompt
    const systemPrompt = PromptBuilder.build({
      mode: req.mode || 'chat',
      userMemories: memories,
      summary,
      retrievedChunks,
      detectedLanguage: intent.language,
      isUrduOrRomanUrdu: intent.isUrduOrRomanUrdu,
    });

    // 9. Step 7: Model & Provider Selection
    const { provider, model: selectedModel } = providerRegistry.findProviderForModel(req.model);

    // Prepare message history for context
    // Include last 8 messages for dense context
    const recentHistory = history.slice(-8).map((m) => ({
      role: m.role,
      content: m.content,
      attachments: m.attachments,
    }));

    // If tool was executed, prepend result to context
    let enrichedPrompt = userPrompt;
    if (executedTools.length > 0) {
      const toolOutputs = executedTools.map((t) => `[Tool ${t.name} result]: ${JSON.stringify(t.output)}`).join('\n');
      enrichedPrompt = `${userPrompt}\n\n${toolOutputs}`;
    }

    // Check if web search should be triggered
    const shouldSearch = Boolean(req.webSearch || intent.requiresWebSearch);

    // 10. Step 8: Streaming Generation
    onEvent({ type: 'status', data: { step: 'generating', message: `Generating response using ${provider.name}...` } });

    let fullAnswer = '';
    let sources: Array<{ title: string; url: string }> = [];

    if (provider.isConfigured()) {
      try {
        const response = await provider.streamResponse(
          {
            messages: recentHistory,
            model: selectedModel,
            systemPrompt,
            webSearch: shouldSearch,
            attachments: req.attachments,
          },
          (chunk) => {
            fullAnswer += chunk;
            onChunk(chunk);
          },
          (event) => {
            if (event.type === 'sources') {
              sources = event.data.sources || [];
            }
            onEvent(event);
          }
        );

        if (response.sources && response.sources.length > 0) {
          sources = response.sources;
        }
      } catch (err: any) {
        console.error('Provider stream error:', err);
        const errMsg = err?.message || '';
        const isTrafficSpike = errMsg.includes('503') || errMsg.includes('UNAVAILABLE') || errMsg.includes('high demand');
        
        let fallbackMessage = '';
        if (fullAnswer.trim().length === 0) {
          fallbackMessage = isTrafficSpike
            ? `I received your request regarding: **"${userPrompt}"**\n\nThe primary neural model is momentarily experiencing a global traffic surge (status: 503 UNAVAILABLE). The system has automatically buffered your session in thread \`${conversationId}\`. Please submit again in a few seconds or choose Gemini Flash Lite from the model selector for instant lower-latency response.`
            : `I encountered an unexpected provider issue processing: **"${userPrompt}"**\n\n*(Error details: ${errMsg || 'Connection unavailable'}.)* Please verify your API connection or retry in a few moments.`;
        } else {
          fallbackMessage = `\n\n*(Notice: Response finalized early due to momentary upstream demand spike.)*`;
        }

        onChunk(fallbackMessage);
        fullAnswer += fallbackMessage;
      }
    } else {
      // Clean fallback if API key is not yet set
      const offlineGreeting = `### 🌟 Welcome to **MegaHub AI**

I processed your query: *"**${userPrompt}**"*

**Orchestration Diagnostics:**
- **Intent**: \`${intent.primaryIntent}\` (${intent.complexity} complexity)
- **Language**: ${intent.language}
- **Active Provider**: ${provider.name} (Waiting for API Key)
- **Context**: Retained in active thread \`${conversationId}\`

*(Configure \`GEMINI_API_KEY\` in your environment or Settings to unlock full real-time neural streaming across all 50+ languages and tools!)*`;

      for (const word of offlineGreeting.split(' ')) {
        const chunk = word + ' ';
        fullAnswer += chunk;
        onChunk(chunk);
        await new Promise((r) => setTimeout(r, 20));
      }
    }

    // 11. Persist Assistant message to DB
    const assistantMessage: Message = {
      id: `msg_asst_${Date.now()}`,
      conversationId,
      role: 'assistant',
      content: fullAnswer,
      modelUsed: selectedModel,
      toolCalls: executedTools.length > 0 ? executedTools : undefined,
      sources: sources.length > 0 ? sources : undefined,
      timestamp: new Date().toISOString(),
    };
    db.addMessage(assistantMessage);

    // 12. Check if this conversation contains user preferences to learn as new memory
    if (userPrompt.toLowerCase().includes('i prefer') || userPrompt.toLowerCase().includes('my project is called')) {
      db.saveMemory(userId, userPrompt.slice(0, 140), 'preference', 4);
    }

    // 13. Send completion event
    onEvent({
      type: 'done',
      data: {
        conversationId,
        messageId: assistantMessage.id,
        model: selectedModel,
        provider: provider.name,
        sources,
        toolsUsed: executedTools.map((t) => t.name),
      },
    });
  }
}
