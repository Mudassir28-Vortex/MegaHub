export const AI_TOOLS = [
  {
    id: 'ai-chat',
    name: 'AI Chat',
    category: 'Conversational Intelligence',
    icon: 'MessageSquareText',
    badge: 'GPT-5 & Claude Class',
    gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
    borderGlow: 'rgba(34, 211, 238, 0.4)',
    accentColor: '#22d3ee',
    shortDesc: 'Ultra-fast multimodal reasoning with deep chain-of-thought, live internet grounding, and document analysis.',
    capabilities: [
      'Multi-turn deep reasoning & math proofs',
      'Instant document & PDF parsing up to 2M tokens',
      'Real-time live web browsing & factual synthesis',
      'Voice transcription & hyper-natural audio responses'
    ],
    stats: { speed: '< 18ms TTFT', accuracy: '99.4%', context: '2,000,000 Tokens' },
    samplePrompt: 'Explain quantum supremacy and synthesize current algorithmic milestones in fault-tolerant computing.'
  },
  {
    id: 'ai-video',
    name: 'AI Video',
    category: 'Generative Motion',
    icon: 'Film',
    badge: '4K Cinema Engine',
    gradient: 'from-purple-500 via-pink-500 to-rose-500',
    borderGlow: 'rgba(236, 72, 153, 0.4)',
    accentColor: '#ec4899',
    shortDesc: 'Generate fluid 4K 60fps cinematic video from text prompts or reference images with dynamic camera motion control.',
    capabilities: [
      'Photorealistic 4K 60fps video synthesis',
      'Cinematographic orbital, pan, dolly & crane controls',
      'Temporal consistency for human motion & physics',
      'Direct audio-synced lip sync and ambient soundscape generation'
    ],
    stats: { resolution: 'Up to 4K Ultra HD', framerate: '60 FPS', renderTime: 'Fast 10s' },
    samplePrompt: 'A futuristic neon cyber-city in the rain with flying luminous vehicles gliding through holographic skyscrapers, anamorphic lens.'
  },
  {
    id: 'ai-image',
    name: 'AI Image',
    category: 'Neural Diffusion',
    icon: 'Sparkles',
    badge: 'Hyper-Realistic Gen-4',
    gradient: 'from-amber-400 via-orange-500 to-rose-500',
    borderGlow: 'rgba(251, 146, 60, 0.4)',
    accentColor: '#fb923c',
    shortDesc: 'State-of-the-art latent diffusion with pinpoint typography, photorealistic textures, and fine brush inpainting.',
    capabilities: [
      'Flawless human anatomy & hyper-crisp typography',
      'Multi-reference character consistency across renders',
      'Prompt-guided latent outpainting & selective inpainting',
      'Native HDR 16-bit color depth output'
    ],
    stats: { resolution: '8192 x 8192px', renderSpeed: '1.2s / Image', styles: '150+ Presets' },
    samplePrompt: 'Macro studio photography of an iridescent crystal mechanical dragon with glowing sapphire fiber optics, octane render 8k.'
  },
  {
    id: 'website-builder',
    name: 'Website Builder',
    category: 'Instant Full-Stack UI',
    icon: 'Globe',
    badge: 'Production-Ready React',
    gradient: 'from-emerald-400 via-teal-500 to-cyan-500',
    borderGlow: 'rgba(45, 212, 191, 0.4)',
    accentColor: '#2dd4bf',
    shortDesc: 'Turn natural language prompts and wireframe screenshots into production-ready React, Tailwind, and Next.js applications.',
    capabilities: [
      'Clean component modularization with Tailwind styling',
      'Integrated interactive states, animations & forms',
      'One-click deployment to global edge CDN with SSL',
      'Export directly to clean GitHub repository or ZIP'
    ],
    stats: { buildTime: '< 8 Seconds', codeQuality: '100% TypeScript', responsive: 'Mobile to 4K' },
    samplePrompt: 'Create a luxury real estate portal with interactive map filtering, 3D room visualizer, and booking form.'
  },
  {
    id: 'game-builder',
    name: 'Game Builder',
    category: '3D / 2D WebGL Engine',
    icon: 'Gamepad2',
    badge: 'Three.js & Canvas Physics',
    gradient: 'from-violet-500 via-purple-600 to-indigo-700',
    borderGlow: 'rgba(168, 85, 247, 0.4)',
    accentColor: '#a855f7',
    shortDesc: 'Generate playable 3D games, voxel environments, physics simulations, and retro arcade titles right in the browser.',
    capabilities: [
      'Procedural world generation with lighting & collision physics',
      'Custom shader pipelines & particle VFX systems',
      'Sound effect generation with synthetic sound engines',
      'Instant WebGL execution with zero installation'
    ],
    stats: { fps: 'Silky 60+ FPS', engine: 'Three.js / Canvas', controls: 'Keyboard, Touch & Gamepad' },
    samplePrompt: 'Build a fast-paced 3D space shooter where player dodges asteroid belts and shoots neon laser drones.'
  },
  {
    id: 'ai-agents',
    name: 'AI Agents',
    category: 'Autonomous Swarms',
    icon: 'Bot',
    badge: 'Multi-Agent Coordination',
    gradient: 'from-blue-500 via-indigo-500 to-purple-600',
    borderGlow: 'rgba(99, 102, 241, 0.4)',
    accentColor: '#6366f1',
    shortDesc: 'Deploy self-orchestrating agent teams that research, write code, run browser tasks, and execute multi-step workflows.',
    capabilities: [
      'Autonomous hierarchical planning with memory banks',
      'Sandboxed code execution & live web browser actions',
      'Self-debugging loops and verification checkers',
      'Multi-agent role assignment (Architect, Coder, QA)'
    ],
    stats: { concurrency: 'Up to 50 Agents', autonomy: '100% Hands-Free', tools: '200+ Integrations' },
    samplePrompt: 'Scrape competitor pricing trends across 15 SaaS websites, analyze changes, and generate a competitive intelligence report.'
  },
  {
    id: 'code-generator',
    name: 'Code Generator',
    category: 'Polyglot Software Architect',
    icon: 'Code2',
    badge: '40+ Languages Supported',
    gradient: 'from-cyan-400 via-sky-500 to-blue-600',
    borderGlow: 'rgba(56, 189, 248, 0.4)',
    accentColor: '#38bdf8',
    shortDesc: 'Architect entire software modules, write performant algorithms, refactor legacy codebases, and generate unit tests.',
    capabilities: [
      'Full-stack architecture spanning frontend, backend & database',
      'AST-aware automated refactoring & performance profiling',
      'Test-driven development (TDD) with 100% test coverage',
      'Deep compatibility with TypeScript, Python, Rust, Go, C++'
    ],
    stats: { languages: '40+ Syntaxes', benchmark: 'HumanEval 94.8%', latency: '< 25ms' },
    samplePrompt: 'Write a high-throughput distributed rate-limiter in Rust using Redis sliding window log algorithm with async Tokio.'
  }
];

export const PROMPT_SUGGESTIONS = [
  { icon: '🎬', text: 'Generate a 4K cinematic trailer of a cyber city in 2088', type: 'video' },
  { icon: '🎮', text: 'Build a 3D neon space dodging game in WebGL', type: 'game' },
  { icon: '🌐', text: 'Create a modern AI SaaS landing page with dark theme & glassmorphism', type: 'website' },
  { icon: '🧠', text: 'Deploy an autonomous market research agent swarm', type: 'agent' },
  { icon: '🖼️', text: 'Render a hyper-realistic crystal mechanical dragon with volumetric light', type: 'image' },
  { icon: '💻', text: 'Write a distributed caching layer with Redis & Go', type: 'code' },
];

export const SHOWCASE_PROJECTS = [
  {
    id: 'sc-1',
    title: 'Aetheria 3D Metaverse',
    type: 'game',
    badge: '3D Game Builder',
    author: 'Nova Creator AI',
    likes: '14.2k',
    views: '88.5k',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    description: 'Interactive low-gravity cyber galaxy sandbox with dynamic lighting, spatial audio, and physics engine.'
  },
  {
    id: 'sc-2',
    title: 'NeoChronos Cinematic Teaser',
    type: 'video',
    badge: 'AI Video Gen-4',
    author: 'Studio Lumina',
    likes: '28.9k',
    views: '142k',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80',
    description: 'Photorealistic 4K cinematic film sequence generated completely from an 80-word descriptive screenplay prompt.'
  },
  {
    id: 'sc-3',
    title: 'QuantumFlow Enterprise Dashboard',
    type: 'website',
    badge: 'Website Builder',
    author: 'Synthetix Lab',
    likes: '19.4k',
    views: '96k',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    description: 'High-density telemetry dashboard with real-time streaming charts, dark theme, and instant responsive layouts.'
  },
  {
    id: 'sc-4',
    title: 'Autonomous DevOps Swarm',
    type: 'agent',
    badge: 'AI Agents',
    author: 'CloudNine AI',
    likes: '31.1k',
    views: '160k',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
    description: '3 autonomous agents collaborating to diagnose container outages, write patch PRs, and verify deployment.'
  }
];

export const BENCHMARK_METRICS = [
  { label: 'Generation Speed', value: '10x Faster', detail: 'Sub-second real-time neural streaming' },
  { label: 'Reasoning Precision', value: '99.4%', detail: 'Benchmark verified on complex logic' },
  { label: 'Creations Deployed', value: '4.8M+', detail: 'Generated by creators worldwide' },
  { label: 'Average Latency', value: '< 15ms', detail: 'Ultra-low latency global edge network' },
];

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Creator',
    price: '$0',
    period: 'Forever free',
    badge: 'Get Started',
    popular: false,
    description: 'Essential AI creation tools for individuals exploring the next frontier of generative intelligence.',
    features: [
      '1,000 monthly compute credits',
      'Standard AI Chat (GPT-4o & Claude 3.5)',
      '720p AI Video generation (5 vids/mo)',
      'HD Image Generation (50/mo)',
      'Community template access'
    ],
    buttonText: 'Start Free'
  },
  {
    id: 'pro',
    name: 'Nova Pro',
    price: '$29',
    period: 'per month',
    badge: 'Most Popular',
    popular: true,
    description: 'Uncapped power for creators, engineers, and studios building production-grade assets & code.',
    features: [
      'Unlimited fast AI Chat & Deep Reasoning',
      '4K 60fps Cinema Video Generation',
      'Ultra-HD 8K Neural Image Studio',
      'Unlimited Website & Game Builder',
      '5 Autonomous AI Agent Swarms',
      'Priority GPU cluster queuing'
    ],
    buttonText: 'Upgrade to Nova Pro'
  },
  {
    id: 'enterprise',
    name: 'Enterprise Swarm',
    price: '$99',
    period: 'per team / month',
    badge: 'Studio Scale',
    popular: false,
    description: 'Dedicated GPU compute nodes, custom model fine-tuning, and enterprise security compliance.',
    features: [
      'Dedicated private inference instances',
      '50+ Concurrent Autonomous Agent Swarms',
      'Custom LoRA & Style Model Training',
      'Private GitHub & API integrations',
      '99.99% SLA & 24/7 dedicated AI engineer'
    ],
    buttonText: 'Deploy Enterprise'
  }
];
