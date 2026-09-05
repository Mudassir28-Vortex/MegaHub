import { MessageAttachment } from '../db/database';

export interface RetrievedChunk {
  fileName: string;
  chunkIndex: number;
  text: string;
  score: number;
}

export class RAGEngine {
  static extractTextFromAttachment(attachment: MessageAttachment): string {
    if (attachment.extractedText) return attachment.extractedText;
    if (attachment.data && !attachment.type?.startsWith('image/')) {
      // If it's a base64 encoded text file
      if (attachment.data.includes('base64,')) {
        try {
          const raw = Buffer.from(attachment.data.split('base64,')[1], 'base64').toString('utf-8');
          return raw;
        } catch {
          return '';
        }
      }
      return attachment.data;
    }
    return '';
  }

  static chunkText(text: string, chunkSize = 800, overlap = 150): string[] {
    if (!text || text.length <= chunkSize) return [text];

    const chunks: string[] = [];
    let start = 0;

    while (start < text.length) {
      const end = Math.min(start + chunkSize, text.length);
      const slice = text.slice(start, end);
      chunks.push(slice);
      start += chunkSize - overlap;
    }

    return chunks;
  }

  static retrieveRelevantChunks(
    attachments: MessageAttachment[],
    query: string,
    topK = 4
  ): RetrievedChunk[] {
    if (!attachments || attachments.length === 0 || !query.trim()) return [];

    const queryTokens = query.toLowerCase().split(/\s+/).filter((t) => t.length > 2);
    if (queryTokens.length === 0) return [];

    const allChunks: RetrievedChunk[] = [];

    attachments.forEach((att) => {
      const text = this.extractTextFromAttachment(att);
      if (!text) return;

      const chunks = this.chunkText(text);
      chunks.forEach((chunkText, idx) => {
        const lowerChunk = chunkText.toLowerCase();
        let matchCount = 0;
        for (const token of queryTokens) {
          if (lowerChunk.includes(token)) {
            matchCount += 1;
          }
        }

        if (matchCount > 0) {
          allChunks.push({
            fileName: att.name,
            chunkIndex: idx,
            text: chunkText,
            score: matchCount,
          });
        }
      });
    });

    return allChunks.sort((a, b) => b.score - a.score).slice(0, topK);
  }
}
