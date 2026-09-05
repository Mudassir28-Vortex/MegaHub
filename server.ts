import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { db } from "./server/db/database";
import { providerRegistry } from "./server/providers/providerRegistry";
import { AIOrchestrator } from "./server/orchestrator/aiOrchestrator";
import { toolRegistry } from "./server/orchestrator/toolRegistry";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const PORT = 3000;

function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: { "User-Agent": "megahub-ai-server" },
    },
  });
}

async function startServer() {
  const app = express();

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ extended: true, limit: "50mb" }));

  // 1. Health & Config Check
  app.get("/api/health", (req, res) => {
    const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY);
    res.json({
      status: "ok",
      appName: "MegaHub AI",
      hasApiKey: hasGeminiKey,
      hasGeminiKey,
      hasOpenAIKey: Boolean(process.env.OPENAI_API_KEY),
      hasAnthropicKey: Boolean(process.env.ANTHROPIC_API_KEY),
      defaultModel: "gemini-3.8-flash",
      providers: providerRegistry.getProviderStatus(),
      timestamp: Date.now(),
    });
  });

  // 2. Models Information
  app.get("/api/models", (req, res) => {
    const models = providerRegistry.getAllModels();
    res.json({ models });
  });

  // 3. Providers Information
  app.get("/api/providers", (req, res) => {
    res.json({ providers: providerRegistry.getProviderStatus() });
  });

  // 4. Conversations Management Endpoints
  app.get("/api/conversations", (req, res) => {
    const userId = (req.query.userId as string) || "default_user";
    const list = db.listConversations(userId);
    res.json({ conversations: list });
  });

  app.get("/api/conversations/:id", (req, res) => {
    const conv = db.getConversation(req.params.id);
    if (!conv) {
      res.status(404).json({ error: "Conversation not found" });
      return;
    }
    const messages = db.getMessages(req.params.id);
    const summary = db.getSummary(req.params.id);
    res.json({ conversation: conv, messages, summary });
  });

  app.delete("/api/conversations/:id", (req, res) => {
    db.deleteConversation(req.params.id);
    res.json({ success: true });
  });

  // 5. User Memories Endpoints
  app.get("/api/memories", (req, res) => {
    const userId = (req.query.userId as string) || "default_user";
    const memories = db.getMemories(userId);
    res.json({ memories });
  });

  app.post("/api/memories", (req, res) => {
    const { content, category = "general", importance = 3, userId = "default_user" } = req.body;
    if (!content) {
      res.status(400).json({ error: "Content is required" });
      return;
    }
    const memory = db.saveMemory(userId, content, category, importance);
    res.json({ success: true, memory });
  });

  app.delete("/api/memories/:id", (req, res) => {
    const userId = (req.query.userId as string) || "default_user";
    db.deleteMemory(userId, req.params.id);
    res.json({ success: true });
  });

  // 6. Tools Endpoints
  app.get("/api/tools", (req, res) => {
    const tools = toolRegistry.listTools().map((t) => ({
      name: t.name,
      description: t.description,
      parameters: t.parameters,
    }));
    res.json({ tools });
  });

  app.post("/api/tools/execute", async (req, res) => {
    const { name, args } = req.body;
    if (!name) {
      res.status(400).json({ error: "Tool name required" });
      return;
    }
    const result = await toolRegistry.executeTool(name, args || {});
    res.json({ result });
  });

  // 7. Core Orchestrated Chat Stream (/api/chat & /api/chat/stream)
  const handleChatStream = async (req: express.Request, res: express.Response) => {
    const {
      prompt,
      messages,
      model = "gemini-3.8-flash",
      conversationId,
      userId = "default_user",
      attachments = [],
      webSearch = false,
      mode = "chat",
    } = req.body;

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    // Resolve user prompt: either directly passed or extracted from last message in array
    let effectivePrompt = prompt || "";
    if (!effectivePrompt && Array.isArray(messages) && messages.length > 0) {
      const lastUser = [...messages].reverse().find((m: any) => m.role === "user");
      if (lastUser) effectivePrompt = lastUser.content || "";
    }

    if (!effectivePrompt && attachments.length === 0) {
      res.write(`data: ${JSON.stringify({ error: "No prompt or attachments provided" })}\n\n`);
      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
      return;
    }

    try {
      await AIOrchestrator.handleStream(
        {
          conversationId,
          userId,
          prompt: effectivePrompt,
          model,
          mode,
          attachments,
          webSearch,
        },
        (chunk) => {
          res.write(`data: ${JSON.stringify({ chunk, text: chunk })}\n\n`);
        },
        (event) => {
          if (event.type === "sources") {
            res.write(`data: ${JSON.stringify({ sources: event.data.sources })}\n\n`);
          } else if (event.type === "status") {
            res.write(`data: ${JSON.stringify({ status: event.data.message })}\n\n`);
          } else if (event.type === "done") {
            res.write(`data: ${JSON.stringify({ done: true, metadata: event.data })}\n\n`);
          }
        }
      );

      res.write(`data: [DONE]\n\n`);
      res.end();
    } catch (err: any) {
      console.error("AI Orchestrator Error:", err);
      res.write(`data: ${JSON.stringify({ error: err?.message || "Internal orchestration error" })}\n\n`);
      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.write(`data: [DONE]\n\n`);
      res.end();
    }
  };

  app.post("/api/chat", handleChatStream);
  app.post("/api/chat/stream", handleChatStream);

  // 8. Image Generation Endpoint with Strict Style Controls
  const handleImageGen = async (req: express.Request, res: express.Response) => {
    const { prompt, aspectRatio = "1:1", style = "natural" } = req.body;

    if (!prompt || typeof prompt !== "string") {
      res.status(400).json({ error: "Missing required 'prompt' parameter." });
      return;
    }

    const ai = getGenAI();
    if (!ai) {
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
      // Style controller strictly respecting user intent without unsolicited cyberpunk/neon
      const combined = `${prompt} ${style}`.toLowerCase();
      let styledPrompt = prompt;

      if (combined.includes("3d cartoon") || style === "3d-cartoon") {
        styledPrompt = `${prompt}. Style: polished high-end 3D cartoon render, smooth stylized geometry, detailed 3D character modeling, professional studio-quality lighting, high-quality materials and textures, expressive face and clean shapes, cinematic composition, sharp details, professional game/animation quality.`;
      } else if (combined.includes("realistic") || style === "realistic" || style === "photoreal") {
        styledPrompt = `${prompt}. Style: realistic proportions, natural materials and textures, physically believable lighting, detailed environment.`;
      } else if (combined.includes("anime") || style === "anime") {
        styledPrompt = `${prompt}. Style: authentic anime visual language, clean linework, controlled shading, detailed character design.`;
      } else if (combined.includes("minecraft") || style === "minecraft") {
        styledPrompt = `${prompt}. Style: authentic Minecraft visual language, recognizable blocky and voxel geometry, authentic block textures, natural game lighting, no sci-fi armor.`;
      } else if (combined.includes("roblox") || style === "roblox") {
        styledPrompt = `${prompt}. Style: authentic Roblox avatar visual language, recognizable blocky character proportions, clean textures, game world setting.`;
      } else if (style && style !== "natural" && style !== "default") {
        styledPrompt = `${prompt}. Style: ${style}, high visual polish, consistent lighting, clean composition.`;
      } else {
        styledPrompt = `${prompt}. High visual polish, coherent anatomy, consistent lighting, strong composition.`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-image",
        contents: {
          parts: [{ text: styledPrompt }],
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
        res.json({ success: true, imageUrl, prompt, aspectRatio, style });
      } else {
        res.json({
          success: true,
          fallback: true,
          imageUrl: `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80`,
          prompt,
          aspectRatio,
          style,
          text: response.text || "Image synthesized.",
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

  // 9. Code Assistant Endpoint
  const handleCodeAssist = async (req: express.Request, res: express.Response) => {
    const { prompt, code = "", action = "generate", language = "typescript", customInstructions = "" } = req.body;

    const ai = getGenAI();
    let instruction = "";

    switch (action) {
      case "explain":
        instruction = `Explain the following ${language} code clearly and concisely. Point out complexity and edge cases:\n\`\`\`${language}\n${code || prompt}\n\`\`\`\n${customInstructions}`;
        break;
      case "fix":
        instruction = `Analyze and fix any bugs or performance issues in this ${language} code. Provide the corrected code:\n\`\`\`${language}\n${code || prompt}\n\`\`\`\n${customInstructions}`;
        break;
      case "refactor":
      case "optimize":
        instruction = `Refactor this ${language} code for maximum clean code principles and performance:\n\`\`\`${language}\n${code || prompt}\n\`\`\`\n${customInstructions}`;
        break;
      case "test":
        instruction = `Write comprehensive unit tests for this ${language} code:\n\`\`\`${language}\n${code || prompt}\n\`\`\`\n${customInstructions}`;
        break;
      case "generate":
      default:
        instruction = `Write clean, production-ready ${language} code for this specification:\n${prompt || code}\n\n${customInstructions}`;
        break;
    }

    if (!ai) {
      res.json({
        success: true,
        language,
        action,
        result: `\`\`\`${language}\n// Generated by MegaHub AI Code Engine: ${prompt || action}\nexport function megahubSolution() {\n  return { status: "ready", timestamp: Date.now() };\n}\n\`\`\`\n\n### Explanation\nConnect your Gemini API key in Settings to unlock neural code generation.`,
      });
      return;
    }

    try {
      const models = ["gemini-3.8-flash", "gemini-2.5-flash", "gemini-3.1-flash-lite"];
      let responseText = "";

      for (const model of models) {
        try {
          const response = await ai.models.generateContent({
            model,
            contents: instruction,
            config: {
              systemInstruction: "You are MegaHub AI Code Assistant, a world-class software engineer and system architect.",
              temperature: 0.2,
            },
          });
          if (response.text) {
            responseText = response.text;
            break;
          }
        } catch (mErr) {
          console.warn(`Code generation failed on ${model}, trying next...`);
        }
      }

      res.json({
        success: true,
        language,
        action,
        result: responseText || "No code response generated.",
      });
    } catch (error: any) {
      console.error("Gemini API Code Error:", error);
      res.status(500).json({ error: error?.message || "Failed to process code request" });
    }
  };

  app.post("/api/code", handleCodeAssist);
  app.post("/api/code-assist", handleCodeAssist);

  // 10. Write & Edit Endpoint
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
        instruction = `Summarize this text concisely, extracting key takeaways:\n\n${text}`;
        break;
      case "expand":
        instruction = `Expand this text with rich details while retaining clarity:\n\n${text}`;
        break;
      case "grammar":
        instruction = `Proofread this text for grammar, punctuation, and flow:\n\n${text}`;
        break;
      case "translate":
        instruction = `Translate this text accurately into ${targetLanguage}:\n\n${text}`;
        break;
      case "change_tone":
      case "tone":
        instruction = `Rewrite this text in a ${finalTone} tone:\n\n${text}`;
        break;
      case "rewrite":
      default:
        instruction = `Rewrite this text to make it more impactful and polished:\n\n${text}`;
        break;
    }

    const ai = getGenAI();
    if (!ai) {
      res.json({
        success: true,
        action,
        result: `[Processed ${action.toUpperCase()} preview by MegaHub AI]:\n\n${text}\n\n*Configure API key in Settings for full neural writing synthesis.*`,
      });
      return;
    }

    try {
      const models = ["gemini-3.8-flash", "gemini-2.5-flash", "gemini-3.1-flash-lite"];
      let responseText = "";

      for (const model of models) {
        try {
          const response = await ai.models.generateContent({
            model,
            contents: instruction,
            config: {
              systemInstruction: "You are MegaHub AI Write & Edit Assistant, an award-winning editor and author.",
              temperature: 0.5,
            },
          });
          if (response.text) {
            responseText = response.text;
            break;
          }
        } catch (mErr) {
          console.warn(`Write assist failed on ${model}, trying next...`);
        }
      }

      res.json({
        success: true,
        action,
        result: responseText || "No writing response generated.",
      });
    } catch (error: any) {
      console.error("Gemini API Write Error:", error);
      res.status(500).json({ error: error?.message || "Failed to process write request" });
    }
  };

  app.post("/api/write", handleWriteEdit);
  app.post("/api/write-edit", handleWriteEdit);

  // 11. Vite Middleware for dev vs Static files for prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MegaHub AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start MegaHub AI Server:", err);
  process.exit(1);
});
