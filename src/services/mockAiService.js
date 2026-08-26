// Intelligent AI response generator with streaming emulation for VortexMax AI

const RESPONSES = {
  code: `Here is a clean, modular Python implementation using \`asyncio\` and modern error handling for VortexMax AI backend processing:

\`\`\`python
import asyncio
import logging
from typing import Dict, Any, Optional

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("VortexMaxAI")

class VortexPipeline:
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key
        self.status = "ready"

    async def process_prompt(self, prompt: str, params: Dict[str, Any]) -> Dict[str, Any]:
        logger.info(f"Processing prompt: {prompt[:30]}...")
        
        # Simulate processing delay
        await asyncio.sleep(0.5)
        
        return {
            "status": "success",
            "model": params.get("model", "vortex-4-ultra"),
            "tokens_used": len(prompt.split()) * 3,
            "response": f"Processed successfully by VortexMax AI neural engine."
        }

# Usage Example
async def main():
    pipeline = VortexPipeline()
    result = await pipeline.process_prompt(
        "Generate system diagnostics", 
        {"model": "vortex-4-ultra", "temperature": 0.7}
    )
    print("Pipeline Output:", result)

if __name__ == "__main__":
    asyncio.run(main())
\`\`\`

### Key Features:
1. **Asynchronous Execution**: Non-blocking stream processing with \`asyncio\`.
2. **Type Hinting**: Explicit function signatures for maintainability.
3. **Structured Logging**: Clean log outputs for real-time monitoring.`,

  architecture: `## 🚀 VortexMax AI System Architecture

VortexMax AI is designed around a **decoupled microservices & edge streaming model** to deliver low latency, high token throughput, and robust data isolation.

### Architecture Overview

| Component | Tech Stack | Role |
| :--- | :--- | :--- |
| **Frontend UI** | React 18, Vite, Tailwind CSS | Responsive cosmic aesthetic with custom glassmorphism & streaming markdown |
| **Edge Gateway** | Node.js / Hono | Fast token routing & authentication |
| **AI Inference Engine** | Vortex 4.0 Ultra / Gemini Flash | High-speed multi-modal LLM reasoning |
| **Context Store** | Redis + PostgreSQL | Thread history & session state persistence |

### Data Flow Pipeline
1. User enters prompt in **MegaHub AI Composer**.
2. Web client establishes a Server-Sent Events (SSE) or WebSocket connection.
3. Edge gateway validates session parameters & custom system instructions.
4. Tokens are streamed back incrementally with real-time markdown syntax parsing.`,

  explain: `### Understanding Quantum Computing

Imagine a standard computer bit as a **light switch** that can only be either **OFF (0)** or **ON (1)**. 

Quantum computing replaces simple bits with **Qubits (Quantum Bits)**, which leverage two fundamental principles of quantum physics:

1. **Superposition**: A qubit can exist as 0, 1, or *both at the same time* in a continuum of states.
2. **Entanglement**: Qubits can link together instantaneously, meaning measuring one qubit gives you immediate information about its paired qubit, even across distances.

> 💡 **Why it matters:** While a classic computer solves complex maze puzzles by checking paths one by one, a Quantum computer evaluates thousands of potential paths simultaneously!`,

  default: `I'd be happy to assist you with that! **MegaHub AI** is fully configured and ready.

Here is a summary of what I can help you build, analyze, or debug today:

- 💻 **Software Engineering**: React, Python, Rust, Go, Node.js, and SQL optimizations.
- 🎨 **UI/UX Design Systems**: Tailwind CSS layout architecture, dark mode, and micro-interactions.
- ⚡ **Data Science & AI**: Prompt engineering, Gemini API integrations, and vector database retrieval.
- 📝 **Writing & Summarization**: Documentation, pull request notes, and technical spec docs.

Feel free to ask follow-up questions or paste code snippets for instant review!`
};

export const mockAiService = {
  streamResponse: async (prompt, model, onToken, onComplete, signal) => {
    const lower = prompt.toLowerCase();
    let textToStream = RESPONSES.default;

    if (lower.includes('code') || lower.includes('python') || lower.includes('script') || lower.includes('function') || lower.includes('debug')) {
      textToStream = RESPONSES.code;
    } else if (lower.includes('architect') || lower.includes('design') || lower.includes('table') || lower.includes('system') || lower.includes('plan')) {
      textToStream = RESPONSES.architecture;
    } else if (lower.includes('explain') || lower.includes('what is') || lower.includes('how does') || lower.includes('quantum')) {
      textToStream = RESPONSES.explain;
    } else if (lower.length > 0) {
      textToStream = `You asked: "${prompt}"\n\n` + RESPONSES.default;
    }

    const words = textToStream.split(' ');
    let currentText = '';

    for (let i = 0; i < words.length; i++) {
      if (signal && signal.aborted) {
        break;
      }

      currentText += (i === 0 ? '' : ' ') + words[i];
      onToken(currentText);

      // Random delay between tokens to mimic natural AI generation
      const delay = Math.floor(Math.random() * 25) + 15;
      await new Promise((resolve) => setTimeout(resolve, delay));
    }

    if (onComplete && (!signal || !signal.aborted)) {
      onComplete(currentText);
    }
  }
};
