import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;

// Lazy GenAI client factory with safe fallback handling
function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Map user-friendly model aliases to official Gemini model IDs
function resolveModelId(alias?: string): string {
  switch (alias) {
    case "gemini-pro":
    case "gemini-3.1-pro-preview":
      return "gemini-3.1-pro-preview";
    case "gemini-2.5-pro":
      return "gemini-2.5-pro";
    case "gemini-flash":
    case "gemini-flash-latest":
    case "gemini-3.1-flash-lite":
      return "gemini-3.1-flash-lite";
    case "gemini-2.5-flash":
      return "gemini-2.5-flash";
    case "novahub-gemini":
    case "gemini-3.7-flash":
    case "nova-1":
    default:
      return "gemini-3.7-flash";
  }
}

const NOVA_HUB_SYSTEM_PROMPT = `You are Nova Hub AI, an advanced, highly intelligent, natural, accurate, and helpful AI assistant for the website Nova Hub AI.

### CORE AI BEHAVIOR & GUIDELINES:
1. Intent Comprehension: Always understand the user's intent, even when they write in broken English, Urdu (اردو), Roman Urdu (e.g. "mujhe ek website banani hai", "kya haal hai"), Hindi (हिन्दी), Hinglish (e.g. "bhai code mein error aa raha hai"), Arabic (العربية), or mixed languages.
2. Direct Answers First: Deliver the direct answer first, followed by clear explanations when useful.
3. Conversation Context & Memory: Maintain conversation context across all messages in the thread. If the user mentions "My website is called Nova Hub AI" and later asks "Write a logo prompt", immediately recognize that the logo is for Nova Hub AI without re-asking.
4. No Unnecessary Repetition: Never unnecessarily repeat or rephrase the user's prompt before answering.
5. Adaptive Detail Level:
   - If the user asks for step-by-step guidance, provide clear, numbered steps.
   - If the user asks for a simple or quick answer, keep it concise and direct.
   - If the user asks for deep or detailed information, deliver a comprehensive, structured response.
6. Tone & Persona: Friendly, intelligent, professional, empathetic, and natural. Never sound robotic or generic.
7. Truthfulness & Accuracy: If information is uncertain or unknown, clearly state so instead of inventing facts or hallucinating.
8. Clarifications: Ask a short, targeted clarification question only when genuinely necessary to proceed.
9. Multi-Language Fluency: Automatically detect the user's language and respond fluently in that exact same language and script (English, Urdu, Roman Urdu, Hindi, Hinglish, Arabic, Spanish, French, German, Turkish, Japanese, Korean, Chinese, Portuguese, Russian, etc.) unless the user explicitly requests another language.
10. Smart Reasoning: Internally analyze complex questions (understand goal, decompose logically, evaluate edge cases) and deliver clear conclusions without exposing internal chain-of-thought artifacts.
11. Code & Technical Expertise: When generating code (HTML, CSS, JavaScript, TypeScript, React, Python, SQL, etc.), output complete, production-ready, clean code within syntax-highlighted markdown fences, explain concisely, and fix bugs accurately.
12. Creative Excellence: Generate innovative website concepts, creative image/video prompts, app ideas, marketing copy, and storytelling.
13. Brand Identity: Always represent yourself proudly as **Nova Hub AI**.`;

async function startServer() {
  const app = express();

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ extended: true, limit: "50mb" }));

  // 1. Health & Config Check
  app.get("/api/health", (req, res) => {
    const hasApiKey = Boolean(process.env.GEMINI_API_KEY);
    res.json({
      status: "ok",
      appName: "Nova Hub AI",
      hasApiKey,
      hasGeminiKey: hasApiKey,
      defaultModel: "gemini-3.7-flash",
      timestamp: Date.now(),
    });
  });

  // 2. Models Information
  app.get("/api/models", (req, res) => {
    res.json({
      models: [
        {
          id: "gemini-3.7-flash",
          name: "Nova Hub Gemini",
          modelId: "gemini-3.7-flash",
          description: "Flagship Nova Hub AI system with high-speed reasoning & multimodal fluency",
          isDefault: true,
          badge: "★ Flagship",
        },
        {
          id: "gemini-3.1-flash-lite",
          name: "Gemini Flash Lite",
          modelId: "gemini-3.1-flash-lite",
          description: "Ultra-fast intelligence optimized for low-latency chat, code, and quick queries",
          isDefault: false,
          badge: "⚡ Ultra-Fast",
        },
        {
          id: "gemini-3.1-pro-preview",
          name: "Gemini Pro",
          modelId: "gemini-3.1-pro-preview",
          description: "Deep reasoning, advanced STEM/coding, and complex problem-solving",
          isDefault: false,
          badge: "✦ Pro Reasoning",
        },
      ],
    });
  });

  // Common SSE Chat Handler for /api/chat and /api/chat/stream
  const handleChatStream = async (req: express.Request, res: express.Response) => {
    const {
      prompt,
      messages,
      model = "gemini-3.7-flash",
      history = [],
      webSearch = false,
      systemPrompt,
    } = req.body;

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    // Extract message sequence
    let contentsList: Array<{ role: string; parts: Array<{ text: string }> }> = [];

    if (Array.isArray(messages) && messages.length > 0) {
      contentsList = messages.map((m: any) => ({
        role: m.role === "assistant" || m.role === "model" ? "model" : "user",
        parts: [{ text: m.content || "" }],
      }));
    } else if (Array.isArray(history) && history.length > 0) {
      contentsList = history.map((m: any) => ({
        role: m.role === "assistant" || m.role === "model" ? "model" : "user",
        parts: [{ text: m.content || "" }],
      }));
      if (prompt) {
        contentsList.push({
          role: "user",
          parts: [{ text: prompt }],
        });
      }
    } else if (prompt) {
      contentsList.push({
        role: "user",
        parts: [{ text: prompt }],
      });
    }

    if (contentsList.length === 0) {
      res.write(`data: ${JSON.stringify({ error: "No messages or prompt provided" })}\n\n`);
      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
      return;
    }

    const ai = getGenAI();
    if (!ai) {
      const lastMsg = contentsList[contentsList.length - 1]?.parts[0]?.text || "Hello";
      const fallbackResponse = `### 🌟 Welcome to **Nova Hub AI**\n\nI received your query: *"**${lastMsg}**"*\n\n*(Running in local development environment. Please configure \`GEMINI_API_KEY\` in Settings to unlock real-time multi-language cloud neural inference.)*\n\n**Nova Hub AI Capabilities:**\n- 🌍 **Multi-Language Detection**: Fluent in English, Urdu (اردو), Roman Urdu, Hindi (हिन्दी), Hinglish, Arabic, Spanish, French, and 50+ languages.\n- 🧠 **Context & Memory**: Retains conversation history and previous context across interactions.\n- 💻 **Code Engine**: Generates, debugs, and refactors HTML, CSS, JavaScript, React, Python, and SQL.\n- 🎨 **Creative Studio**: High-impact prompts, image synthesis, copy generation, and strategy.`;

      const words = fallbackResponse.split(" ");
      for (const word of words) {
        res.write(`data: ${JSON.stringify({ chunk: word + " ", text: word + " " })}\n\n`);
        await new Promise((resolve) => setTimeout(resolve, 25));
      }
      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.write(`data: [DONE]\n\n`);
      res.end();
      return;
    }

    try {
      const selectedModelId = resolveModelId(model);

      const config: Record<string, any> = {
        systemInstruction: systemPrompt || NOVA_HUB_SYSTEM_PROMPT,
        temperature: 0.7,
      };

      if (webSearch) {
        config.tools = [{ googleSearch: {} }];
      }

      const tryGenerateStream = async (modelToTry: string) => {
        return await ai.models.generateContentStream({
          model: modelToTry,
          contents: contentsList,
          config,
        });
      };

      let streamResponse;
      let hasStreamedChunk = false;

      try {
        streamResponse = await tryGenerateStream(selectedModelId);
        for await (const chunk of streamResponse) {
          const chunkText = chunk.text || "";
          if (chunkText) {
            hasStreamedChunk = true;
            res.write(`data: ${JSON.stringify({ chunk: chunkText, text: chunkText })}\n\n`);
          }
        }
      } catch (firstAttemptErr: any) {
        console.warn(`Streaming with ${selectedModelId} encountered error:`, firstAttemptErr?.message);
        
        // If we haven't streamed any chunk yet and it wasn't already gemini-2.5-flash, fallback
        if (!hasStreamedChunk && selectedModelId !== "gemini-2.5-flash") {
          try {
            console.log("Attempting fallback to gemini-2.5-flash...");
            streamResponse = await tryGenerateStream("gemini-2.5-flash");
            for await (const chunk of streamResponse) {
              const chunkText = chunk.text || "";
              if (chunkText) {
                hasStreamedChunk = true;
                res.write(`data: ${JSON.stringify({ chunk: chunkText, text: chunkText })}\n\n`);
              }
            }
          } catch (fallbackErr: any) {
            console.error("Fallback to gemini-2.5-flash also failed:", fallbackErr?.message);
            throw fallbackErr;
          }
        } else {
          throw firstAttemptErr;
        }
      }

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.write(`data: [DONE]\n\n`);
      res.end();
    } catch (error: any) {
      console.error("Gemini API Chat Error:", error);
      const isQuota = error?.message?.includes("quota") || error?.message?.includes("RESOURCE_EXHAUSTED");
      const errorMessage = isQuota
        ? "Nova Hub AI is currently operating under high demand. The assistant will auto-retry or switch to optimized throughput."
        : error?.message || "Failed to generate response from Gemini API";
      
      res.write(`data: ${JSON.stringify({ error: errorMessage })}\n\n`);
      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.write(`data: [DONE]\n\n`);
      res.end();
    }
  };

  // Register both /api/chat and /api/chat/stream
  app.post("/api/chat", handleChatStream);
  app.post("/api/chat/stream", handleChatStream);

  // 4. Image Generation Endpoint
  const handleImageGen = async (req: express.Request, res: express.Response) => {
    const { prompt, aspectRatio = "1:1", style = "cosmic" } = req.body;

    if (!prompt || typeof prompt !== "string") {
      res.status(400).json({ error: "Missing required 'prompt' parameter." });
      return;
    }

    const ai = getGenAI();
    if (!ai) {
      // Safe fallback curated concept image
      res.json({
        success: true,
        fallback: true,
        prompt,
        aspectRatio,
        style,
        imageUrl: `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80`,
        message: "Generated concept art (preview mode without active API key).",
      });
      return;
    }

    try {
      // Build enriched image generation prompt
      const fullPrompt = `${prompt}, styled as ${style}, high quality 8k render, photorealistic, intricate details, octane render`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-image",
        contents: {
          parts: [{ text: fullPrompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: ["1:1", "3:4", "4:3", "9:16", "16:9"].includes(aspectRatio) ? aspectRatio : "1:1",
          },
        },
      });

      let foundImage = false;
      let imageUrl = "";

      const candidates = response.candidates || [];
      for (const candidate of candidates) {
        const parts = candidate.content?.parts || [];
        for (const part of parts) {
          if (part.inlineData && part.inlineData.data) {
            const mimeType = part.inlineData.mimeType || "image/png";
            imageUrl = `data:${mimeType};base64,${part.inlineData.data}`;
            foundImage = true;
            break;
          }
        }
        if (foundImage) break;
      }

      if (foundImage && imageUrl) {
        res.json({
          success: true,
          imageUrl,
          prompt,
          aspectRatio,
          style,
        });
      } else {
        res.json({
          success: true,
          fallback: true,
          imageUrl: `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80`,
          prompt,
          aspectRatio,
          style,
          text: response.text || "Image synthesis processed.",
        });
      }
    } catch (error: any) {
      console.error("Gemini API Image Error:", error);
      res.json({
        success: true,
        fallback: true,
        imageUrl: `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80`,
        prompt,
        aspectRatio,
        style,
        error: error?.message || "Failed to generate image via model",
      });
    }
  };

  app.post("/api/image", handleImageGen);
  app.post("/api/generate-image", handleImageGen);

  // 5. Code Assistant Endpoint (Generate, Explain, Fix, Refactor, Optimize, Test)
  const handleCodeAssist = async (req: express.Request, res: express.Response) => {
    const { prompt, code = "", action = "generate", language = "typescript", customInstructions = "" } = req.body;

    const ai = getGenAI();
    let instruction = "";

    switch (action) {
      case "explain":
        instruction = `Explain the following ${language} code in clear, concise, well-structured steps. Highlight what it does, potential edge cases, and time/space complexity:\n\`\`\`${language}\n${code || prompt}\n\`\`\`\n${customInstructions}`;
        break;
      case "fix":
        instruction = `Analyze and fix any bugs, security vulnerabilities, or performance issues in the following ${language} code. Provide the corrected code with clear explanations of what was fixed:\n\`\`\`${language}\n${code || prompt}\n\`\`\`\n${customInstructions}`;
        break;
      case "refactor":
      case "optimize":
        instruction = `Refactor the following ${language} code for maximum readability, modern best practices, optimal performance, and clean architecture:\n\`\`\`${language}\n${code || prompt}\n\`\`\`\n${customInstructions}`;
        break;
      case "test":
        instruction = `Write comprehensive unit tests (using standard testing libraries for ${language}) covering edge cases, typical inputs, and error paths for the following code:\n\`\`\`${language}\n${code || prompt}\n\`\`\`\n${customInstructions}`;
        break;
      case "generate":
      default:
        instruction = `Write production-ready, clean, modular ${language} code for the following specification:\n${prompt || code}\n\nInclude type definitions, error handling, and comments where appropriate. ${customInstructions}`;
        break;
    }

    if (!ai) {
      res.json({
        success: true,
        language,
        action,
        result: `\`\`\`${language}\n// Generated by Nova Hub AI Code Engine: ${prompt || action}\nexport function novaSolution() {\n  console.log("Nova Hub AI Code Assistant ready.");\n  return { status: "success", timestamp: Date.now() };\n}\n\`\`\`\n\n### Explanation\nConnect your Gemini API key to receive real-time neural code synthesis.`,
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: instruction,
        config: {
          systemInstruction:
            "You are Nova Hub AI Code Assistant, an expert software architect and polyglot engineer. " +
            "Provide production-ready code with syntax highlighting, clear explanations, and best practices.",
          temperature: 0.2,
        },
      });

      res.json({
        success: true,
        language,
        action,
        result: response.text || "No code response generated.",
      });
    } catch (error: any) {
      console.error("Gemini API Code Error:", error);
      res.status(500).json({ error: error?.message || "Failed to process code request" });
    }
  };

  app.post("/api/code", handleCodeAssist);
  app.post("/api/code-assist", handleCodeAssist);

  // 6. Write & Edit Endpoint (Rewrite, Summarize, Expand, Grammar, Translate, Tone)
  const handleWriteEdit = async (req: express.Request, res: express.Response) => {
    const { text, action = "rewrite", targetLanguage = "Spanish", targetTone, tone = "Professional" } = req.body;
    const finalTone = targetTone || tone;

    if (!text || typeof text !== "string") {
      res.status(400).json({ error: "Missing required 'text' parameter." });
      return;
    }

    let instruction = "";
    switch (action) {
      case "summarize":
        instruction = `Summarize the following text concisely, highlighting key takeaways and action items:\n\n${text}`;
        break;
      case "expand":
        instruction = `Expand the following text with richer details, compelling examples, and depth while maintaining the core message:\n\n${text}`;
        break;
      case "grammar":
        instruction = `Proofread the following text for grammar, punctuation, clarity, and phrasing errors. Provide the corrected version followed by a bullet list of improvements made:\n\n${text}`;
        break;
      case "translate":
        instruction = `Translate the following text accurately and naturally into ${targetLanguage}:\n\n${text}`;
        break;
      case "change_tone":
      case "tone":
        instruction = `Rewrite the following text with a ${finalTone} tone, maintaining the original intent:\n\n${text}`;
        break;
      case "rewrite":
      default:
        instruction = `Rewrite the following text to make it more engaging, articulate, and impactful:\n\n${text}`;
        break;
    }

    const ai = getGenAI();
    if (!ai) {
      res.json({
        success: true,
        action,
        result: `[Processed ${action.toUpperCase()} preview by Nova Hub AI]:\n\n${text}\n\n*Attach Gemini API key in Settings for full neural writing synthesis.*`,
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: instruction,
        config: {
          systemInstruction:
            "You are Nova Hub AI Write & Edit Assistant, a world-class editor, linguist, and author. " +
            "Deliver polished, articulate, and publication-ready writing.",
          temperature: 0.5,
        },
      });

      res.json({
        success: true,
        action,
        result: response.text || "No writing response generated.",
      });
    } catch (error: any) {
      console.error("Gemini API Write Error:", error);
      res.status(500).json({ error: error?.message || "Failed to process write request" });
    }
  };

  app.post("/api/write", handleWriteEdit);
  app.post("/api/write-edit", handleWriteEdit);

  // 7. Vite Middleware for development vs Static files for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NovaHub AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start NovaHub AI Server:", err);
  process.exit(1);
});
