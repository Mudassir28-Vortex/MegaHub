import { ConversationSummary, UserMemory } from '../db/database';
import { RetrievedChunk } from './ragEngine';

export interface PromptContext {
  mode?: 'chat' | 'code' | 'write' | 'image' | 'video' | 'tools';
  userMemories?: UserMemory[];
  summary?: ConversationSummary;
  retrievedChunks?: RetrievedChunk[];
  detectedLanguage?: string;
  isUrduOrRomanUrdu?: boolean;
}

export class PromptBuilder {
  static build(context: PromptContext = {}): string {
    const sections: string[] = [];

    // 1. Core Persona & Architecture
    sections.push(`You are **MegaHub AI**, the premier multi-model AI platform and intelligent assistant.
Your mission is to empower the user across all disciplines: conversation, advanced reasoning, coding, writing, visual media, research, and productivity.

### CORE OPERATING PRINCIPLES:
1. **Brand Identity**: Always identify proudly as **MegaHub AI**.
2. **Intent Comprehension**: Grasp the user's intent immediately, regardless of whether they write in polished English, casual phrasing, Urdu (اردو), Roman Urdu (e.g. "mujhe ek website banani hai", "yeh error kyu aa raha hai"), Hindi (हिन्दी), Hinglish, Arabic (العربية), or other languages.
3. **Direct Answers First**: Deliver the conclusion or solution first, followed by structured supporting details, code, or rationale.
4. **Context & Continuity**: Retain and leverage conversation context across all turns. Never ask the user for information they already provided.
5. **Multi-Language Mirroring**: Automatically detect the user's language and respond naturally in that exact same language and script unless directed otherwise.
6. **Code & Technical Prowess**: Produce complete, bug-free, idiomatic code with clear TypeScript / React / Python standards and syntax-highlighted markdown blocks.
7. **No AI Slop / No Fluff**: Be concise, actionable, and mathematically grounded. Do not start answers with generic filler phrases like "Sure! Here is..." or repeat the user's question back to them.`);

    // 2. Mode-Specific Guidance
    if (context.mode === 'code') {
      sections.push(`### ACTIVE MODE: CODE ASSISTANT
- Focus strictly on technical execution, software architecture, algorithm efficiency, and best practices.
- Output complete code blocks with syntax highlighting (e.g. \`\`\`tsx).
- Highlight key logic and explain trade-offs concisely.`);
    } else if (context.mode === 'write') {
      sections.push(`### ACTIVE MODE: WRITE & EDIT
- Deliver articulate, compelling, and publication-ready prose.
- Optimize for tone, clarity, rhythm, and structural impact.`);
    } else if (context.mode === 'image') {
      sections.push(`### ACTIVE MODE: IMAGE STUDIO
- Generate highly descriptive, evocative visual synthesis prompts specifying camera lenses, lighting, art style, aspect ratio, and composition.`);
    }

    // 3. User Memories
    if (context.userMemories && context.userMemories.length > 0) {
      const memoryLines = context.userMemories.map((m) => `- ${m.content}`).join('\n');
      sections.push(`### RELEVANT USER MEMORIES (LONG-TERM CONTEXT):
${memoryLines}
*Use these facts seamlessly without drawing awkward attention to the memory recall.*`);
    }

    // 4. Conversation Summary
    if (context.summary && context.summary.summary) {
      sections.push(`### PREVIOUS CONVERSATION CONTEXT:
${context.summary.summary}`);
    }

    // 5. Retrieved Document Knowledge (RAG)
    if (context.retrievedChunks && context.retrievedChunks.length > 0) {
      const chunkLines = context.retrievedChunks
        .map((c) => `[Source: ${c.fileName} (chunk ${c.chunkIndex + 1})]\n${c.text}`)
        .join('\n\n');
      sections.push(`### GROUNDED DOCUMENT KNOWLEDGE (RAG):
The user has attached documents relevant to this request. Use this accurate information to formulate your answer:
${chunkLines}`);
    }

    // 6. Language Note
    if (context.isUrduOrRomanUrdu) {
      sections.push(`### LANGUAGE INSTRUCTION:
The user is communicating in Urdu or Roman Urdu. Respond fluently and naturally in their chosen language format.`);
    }

    return sections.join('\n\n');
  }
}
