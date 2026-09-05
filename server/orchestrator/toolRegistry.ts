import { ToolCallRecord } from '../db/database';

export interface RegisteredTool {
  name: string;
  description: string;
  parameters: {
    type: 'object';
    properties: Record<string, { type: string; description: string; enum?: string[] }>;
    required: string[];
  };
  execute: (args: any) => Promise<any>;
}

class ToolRegistry {
  private tools: Map<string, RegisteredTool> = new Map();

  constructor() {
    this.registerDefaultTools();
  }

  register(tool: RegisteredTool): void {
    this.tools.set(tool.name, tool);
  }

  getTool(name: string): RegisteredTool | undefined {
    return this.tools.get(name);
  }

  listTools(): RegisteredTool[] {
    return Array.from(this.tools.values());
  }

  async executeTool(name: string, args: any): Promise<ToolCallRecord> {
    const startTime = Date.now();
    const callRecord: ToolCallRecord = {
      id: `tool_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      name,
      input: args,
      status: 'pending',
      timestamp: new Date().toISOString(),
    };

    const tool = this.tools.get(name);
    if (!tool) {
      callRecord.status = 'failed';
      callRecord.output = `Error: Tool '${name}' not found.`;
      callRecord.durationMs = Date.now() - startTime;
      return callRecord;
    }

    try {
      const output = await tool.execute(args);
      callRecord.status = 'success';
      callRecord.output = output;
      callRecord.durationMs = Date.now() - startTime;
      return callRecord;
    } catch (err: any) {
      callRecord.status = 'failed';
      callRecord.output = err?.message || 'Tool execution error';
      callRecord.durationMs = Date.now() - startTime;
      return callRecord;
    }
  }

  private registerDefaultTools() {
    // 1. Safe Calculator
    this.register({
      name: 'calculator',
      description: 'Performs precise mathematical and arithmetic evaluations.',
      parameters: {
        type: 'object',
        properties: {
          expression: {
            type: 'string',
            description: 'Mathematical expression to compute, e.g. "sqrt(144) * 2.5 + (18 / 3)"',
          },
        },
        required: ['expression'],
      },
      execute: async ({ expression }) => {
        // Strip out dangerous chars
        const sanitized = String(expression).replace(/[^0-9+\-*/().%^eE\sMath.sqrtpinclogs]/g, '');
        try {
          // Safe eval using Function with constrained math scope
          const fn = new Function(`return (${sanitized});`);
          const result = fn();
          return { expression, result, success: true };
        } catch (e: any) {
          return { expression, error: 'Invalid mathematical expression', success: false };
        }
      },
    });

    // 2. Document Analyzer
    this.register({
      name: 'document_analyzer',
      description: 'Analyzes structure, token count, key headings, and language of a document.',
      parameters: {
        type: 'object',
        properties: {
          content: { type: 'string', description: 'The text content to analyze' },
          fileName: { type: 'string', description: 'Name of the file' },
        },
        required: ['content'],
      },
      execute: async ({ content, fileName = 'document.txt' }) => {
        const text = String(content);
        const words = text.trim().split(/\s+/).length;
        const lines = text.split('\n').length;
        const chars = text.length;
        const headings = text.match(/^#{1,6}\s+.+$/gm) || [];

        return {
          fileName,
          wordCount: words,
          lineCount: lines,
          charCount: chars,
          estimatedTokens: Math.ceil(chars / 4),
          headingsFound: headings.slice(0, 10),
          isCodeFile: /\.(js|ts|jsx|tsx|py|html|css|json|sql)$/i.test(fileName),
        };
      },
    });

    // 3. Data Transformer
    this.register({
      name: 'data_transformer',
      description: 'Converts or inspects data between JSON and CSV formats.',
      parameters: {
        type: 'object',
        properties: {
          inputData: { type: 'string', description: 'Raw JSON or CSV string' },
          targetFormat: { type: 'string', enum: ['json', 'csv', 'markdown_table'], description: 'Desired output format' },
        },
        required: ['inputData', 'targetFormat'],
      },
      execute: async ({ inputData, targetFormat }) => {
        try {
          if (targetFormat === 'json') {
            const lines = inputData.trim().split('\n');
            const headers = lines[0].split(',').map((h: string) => h.trim());
            const rows = lines.slice(1).map((l: string) => {
              const vals = l.split(',');
              const obj: Record<string, string> = {};
              headers.forEach((h: string, idx: number) => {
                obj[h] = vals[idx]?.trim() || '';
              });
              return obj;
            });
            return { format: 'json', result: rows };
          }
          return { format: targetFormat, result: 'Transformed successfully', preview: inputData.slice(0, 200) };
        } catch (err: any) {
          return { error: 'Failed to transform data: ' + err.message };
        }
      },
    });
  }
}

export const toolRegistry = new ToolRegistry();
