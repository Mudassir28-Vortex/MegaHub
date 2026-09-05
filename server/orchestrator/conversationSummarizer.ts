import { ConversationSummary, Message } from '../db/database';

export class ConversationSummarizer {
  static summarize(conversationId: string, messages: Message[]): ConversationSummary {
    if (messages.length === 0) {
      return {
        conversationId,
        summary: 'New conversation just started.',
        importantFacts: [],
        activeTasks: [],
        decisions: [],
        openQuestions: [],
        updatedAt: new Date().toISOString(),
      };
    }

    const userMessages = messages.filter((m) => m.role === 'user');
    const assistantMessages = messages.filter((m) => m.role === 'assistant');

    // Extract core topics discussed
    const topics: string[] = [];
    userMessages.slice(-5).forEach((m) => {
      const firstLine = m.content.split('\n')[0].slice(0, 60);
      if (firstLine && !topics.includes(firstLine)) {
        topics.push(firstLine);
      }
    });

    const summaryText = `The conversation covers: ${topics.join('; ')}. The user and MegaHub AI have exchanged ${messages.length} messages.`;

    return {
      conversationId,
      summary: summaryText,
      importantFacts: topics.slice(0, 4),
      activeTasks: topics.slice(-2),
      decisions: [],
      openQuestions: [],
      updatedAt: new Date().toISOString(),
    };
  }
}
