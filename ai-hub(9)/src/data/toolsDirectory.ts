import { AITool, FreeTierTag, PromptItem, ToolCategory, ToolPricingModel } from '../types/hub';

export interface ToolSectorInfo {
  id: ToolCategory;
  indexLabel: string;
  fullTitle: string;
  description: string;
  accentBg: string;
}

export const TOOL_SECTORS_META: ToolSectorInfo[] = [
  {
    id: 'General AI & Research',
    indexLabel: '01',
    fullTitle: 'General AI Assistants & Research',
    description:
      'Conversational AI chats, academic paper discovery, grounded source notebooks, multilingual translation, and verified citation search.',
    accentBg: '#FEF9C3',
  },
  {
    id: 'Coding & Developer AI',
    indexLabel: '02',
    fullTitle: 'Coding, AI Agents, App Builders & Frameworks',
    description:
      'Open-source local LLM runners, terminal/IDE coding agents, multi-agent frameworks, RAG pipelines, and prompt-to-app web builders.',
    accentBg: '#E0F2FE',
  },
  {
    id: 'Data Science & ML',
    indexLabel: '03',
    fullTitle: 'Data Science, Machine Learning & Deep Learning',
    description:
      'Free GPU notebooks, deep learning libraries, vector databases, ML demo frameworks, and scalable analytics engines.',
    accentBg: '#DCFCE7',
  },
  {
    id: 'Design & Visual AI',
    indexLabel: '04',
    fullTitle: 'Design, Image & Visual AI Tools',
    description:
      'Open-source diffusion GUIs, AI image upscalers, vector generators, graphic design studios, background removers, and UI/UX tools.',
    accentBg: '#FFE4E6',
  },
  {
    id: 'Video, Audio & Voice AI',
    indexLabel: '05',
    fullTitle: 'Video, Audio, Music & Voice AI',
    description:
      'Speech-to-text models, text-to-speech voice generators, AI music tools, avatar video creators, podcast editors, and noise removal.',
    accentBg: '#FFEDD5',
  },
  {
    id: 'Business, Productivity & Edu',
    indexLabel: '06',
    fullTitle: 'Business, Writing, Productivity & Education',
    description:
      'BI dashboards, presentation deck generators, PDF/OCR parsers, workflow automation, writing assistants, CRM, and study workspaces.',
    accentBg: '#CCFBF1',
  },
  {
    id: 'Cloud, Security & Specialized',
    indexLabel: '07',
    fullTitle: 'Cloud, Cybersecurity & Specialized AI',
    description:
      'Computer vision engines, hardware inference optimizers, open-source XDR security monitoring, healthcare imaging, and biomolecular AI.',
    accentBg: '#EDE9FE',
  },
];

// Curated flagship Prompt Vault overrides for top daily-driver tools
const FLAGSHIP_PROMPTS: Record<number, [PromptItem, PromptItem, PromptItem]> = {
  1: [
    {
      title: 'Step-by-Step Code & Math Debugger',
      prompt:
        'Review my logic/code below carefully. Explain every bug step by step in simple English, then provide the clean corrected version with time complexity notes:\n[Paste code or problem]',
    },
    {
      title: 'DSA & Placement Interview Coach',
      prompt:
        'Give me 3 medium-level interview problems on [Topic: Arrays/SQL/System Design]. Wait for my approach first, give hints if I miss edge cases, and score my solution.',
    },
    {
      title: 'Technical Concept Simplifier',
      prompt:
        'Explain [Complex Concept] using a real-world analogy first, followed by a crisp bullet summary and 5 quick self-test questions.',
    },
  ],
  2: [
    {
      title: 'Exam Important Questions Extractor',
      prompt:
        'Based strictly on my uploaded syllabus/notes, list the 10 highest-probability short and long exam questions with concise answer outlines and exact source citations.',
    },
    {
      title: 'Company Policy Quick Lookup',
      prompt:
        'Extract all deadlines, approval rules, and key obligations from these uploaded PDFs into a single 1-page reference table.',
    },
    {
      title: 'Audio Overview Study Focus',
      prompt:
        'Summarize the 5 hardest concepts across these sources into a clear 5-minute revision brief before I generate the Audio Overview.',
    },
  ],
  101: [
    {
      title: 'Fresher Resume Bullet Upgrader',
      prompt:
        'Act as a corporate recruiter. Rewrite my college project or internship points below into 4 crisp, impact-focused resume bullets without inventing fake metrics:\n[Paste raw points]',
    },
    {
      title: 'Daily Office Email Polisher',
      prompt:
        'Rewrite these rough notes into a polite, concise email for my manager. Give me a 3-line quick update and a detailed version:\n[Paste notes]',
    },
    {
      title: '1-Minute Tanglish Reel Script',
      prompt:
        'Write a 45-second Instagram Reel script in crisp Tanglish (Tamil + English) about [Your Topic]: 3-second hook, 3 actionable steps, and a clear save CTA.',
    },
  ],
  102: [
    {
      title: 'Client Proposal in 2 Minutes',
      prompt:
        'Draft a clean 1-page freelance/agency proposal for a local business needing [Service]. Include Scope, 30-Day Deliverables, Timeline, and transparent INR tiers.',
    },
    {
      title: 'Messy Notes to Team SOP',
      prompt:
        'Convert these rough operational notes into a clear step-by-step Standard Operating Procedure (SOP) a new team member can execute on Day 1:\n[Paste notes]',
    },
    {
      title: 'Viva & Interview Examiner',
      prompt:
        'Explain [Topic/Code] simply, then act as an interviewer asking me 5 progressive questions one at a time with honest feedback.',
    },
  ],
  103: [
    {
      title: 'Excel & Google Sheets Formula Fixer',
      prompt:
        'My spreadsheet has columns [A: Date, B: Product, C: Amount, D: Status]. Give me the exact Google Sheets / Excel formula to total Paid orders per Product and explain where to paste it.',
    },
    {
      title: 'Bilingual Tamil + English Study Guide',
      prompt:
        'Summarize [Subject/Chapter] into 6 simple English bullet points, followed by a clear Tamil explanation under each point for quick revision.',
    },
    {
      title: 'Local Market Research Table',
      prompt:
        'Create a structured table of 5 buyer pain points and pricing opportunities for launching a [Business Type] in Chennai and Coimbatore.',
    },
  ],
  104: [
    {
      title: 'MSME & Govt Scheme Finder',
      prompt:
        'List currently active Tamil Nadu and Indian MSME subsidy schemes for a first-time [Business Type] entrepreneur with official portal links and eligibility.',
    },
    {
      title: 'Company Interview Brief',
      prompt:
        'Build a cited 1-page interview prep brief on [Company Name]: core products, business model, main competitors, and 3 smart questions to ask the hiring panel.',
    },
    {
      title: 'Free Tool Alternative Audit',
      prompt:
        'Compare the top 4 genuinely free alternatives to [Paid Software] with verified free-tier limits, watermark policies, and export restrictions.',
    },
  ],
  121: [
    {
      title: 'Festival Offer Poster Brief',
      prompt:
        'Warm minimalist flat-lay of South Indian festive gift box with brass lamp and jasmine flowers on cream backdrop, crisp lighting, clean space at top for bold headline.',
    },
    {
      title: 'YouTube Thumbnail Graphic Prompt',
      prompt:
        'Bold Neo-Brutalist graphic desk setup with laptop, coffee cup, and yellow/crimson accents, thick clean outlines, open negative space on right for large title text.',
    },
    {
      title: 'Small Shop Logo Badge Prompt',
      prompt:
        'Minimalist geometric emblem for a modern organic spice & millet store, clean black line art with warm yellow highlight on pure white canvas, no text.',
    },
  ],
  144: [
    {
      title: 'Final-Year College Seminar Deck',
      prompt:
        'Create an 8-slide academic presentation on [Project Title]: Problem, Gaps, Architecture, Tech Stack, Key Results, Impact, and Future Scope. Max 12 words per bullet.',
    },
    {
      title: 'Monthly Operations Review PPT',
      prompt:
        'Build a 7-slide management review deck covering monthly sales, top 3 products, dispatch bottlenecks, and next month priorities.',
    },
    {
      title: 'Small Business Pitch Deck',
      prompt:
        'Design a 6-slide partner pitch for a [Business Idea] covering Customer Need, Offer, Unit Economics, Local Marketing Plan, and Starter Budget.',
    },
  ],
};

function buildSectorPrompts(
  name: string,
  description: string,
  category: ToolCategory
): [PromptItem, PromptItem, PromptItem] {
  switch (category) {
    case 'General AI & Research':
      return [
        {
          title: `Fast Learning Brief (${name})`,
          prompt: `Use ${name} to explain [Topic] in 5 simple bullet points for a beginner, include 1 real-world Indian industry example, and list 3 follow-up questions I should verify.`,
        },
        {
          title: 'Structured Summary & Fact Check',
          prompt: `Summarize the key findings from [Article / Research Topic] into: (1) Core Claim, (2) Supporting Evidence, (3) Limitations, and (4) Actionable Takeaways.`,
        },
        {
          title: 'Bilingual Comparison Table',
          prompt: `Compare [Option A] vs [Option B] in a clean 4-column decision table (Pros, Cons, Cost, Best For) written in crisp, jargon-free language.`,
        },
      ];
    case 'Coding & Developer AI':
      return [
        {
          title: `Starter Setup Blueprint (${name})`,
          prompt: `Give me a minimal, working starter workflow using ${name} to build [Your Feature/Agent]. Include folder structure, environment setup, and a quick verification command.`,
        },
        {
          title: 'Clean Refactor & Edge-Case Audit',
          prompt: `Inspect my module below using ${name} best practices. Identify error-handling gaps, suggest cleaner separation of concerns, and write 3 unit tests:\n[Paste code]`,
        },
        {
          title: 'Production Readiness Checklist',
          prompt: `List the top 5 security, latency, and cost-control checks to verify before deploying a project built with ${name} for real users.`,
        },
      ];
    case 'Data Science & ML':
      return [
        {
          title: `End-to-End Starter Pipeline (${name})`,
          prompt: `Write a clean, well-commented starter script using ${name} to load [Dataset CSV], inspect missing values, run a baseline evaluation, and print clear metrics.`,
        },
        {
          title: 'Model Error & Bias Diagnosis',
          prompt: `My ${name} workflow has high validation variance on [Dataset Description]. Suggest 4 concrete diagnostic checks and the simplest fix to test first.`,
        },
        {
          title: 'Portfolio Project Framing',
          prompt: `Design a 1-weekend resume-ready project using ${name} solving a real [Retail / Logistics / Finance] problem, including dataset ideas and clear README metrics.`,
        },
      ];
    case 'Design & Visual AI':
      return [
        {
          title: `High-Contrast Visual Prompt (${name})`,
          prompt: `Create a clean editorial composition for [Brand / Product] using ${name}: clear focal subject, warm natural side lighting, uncluttered negative space for headline typography, crisp details.`,
        },
        {
          title: 'Consistent Brand Asset Pack',
          prompt: `Generate a cohesive visual style specification for ${name} (color palette, lighting mood, camera angle, framing rules) so all 5 of my Instagram posts match seamlessly.`,
        },
        {
          title: 'Product Photo Clean-Up Workflow',
          prompt: `Outline a repeatable 3-step visual workflow in ${name} to turn a smartphone product photo into a crisp e-commerce catalog image ready for WhatsApp and Instagram.`,
        },
      ];
    case 'Video, Audio & Voice AI':
      return [
        {
          title: `45-Second Voice/Video Script (${name})`,
          prompt: `Draft a crisp 45-second narration script ready for ${name} about [Topic]. Include natural pause markers [pause], clear pronunciation cues, and an energetic opening hook.`,
        },
        {
          title: 'Podcast & Reel Cleanup Checklist',
          prompt: `Create a fast post-production checklist for processing raw phone recordings with ${name}: noise reduction, pacing cuts, captions, and export settings for Reels/Shorts.`,
        },
        {
          title: 'Regional + English Content Repurposer',
          prompt: `Adapt this 3-minute training clip into 3 short 30-second video/audio snippets suitable for ${name}, each focusing on one practical tip:\n[Paste transcript]`,
        },
      ];
    case 'Business, Productivity & Edu':
      return [
        {
          title: `Weekly Workflow Template (${name})`,
          prompt: `Design a reusable weekly workflow template combining ${name} with my existing files to save 3+ hours on [Reporting / Study Notes / Client Follow-Ups].`,
        },
        {
          title: 'Executive 1-Page Brief',
          prompt: `Organize the raw notes below into a crisp 1-page summary ready for ${name} with Key Highlights, Blockers, Owner, and Next-Week Deadlines:\n[Paste raw notes]`,
        },
        {
          title: 'Student & Small Business Quick Start',
          prompt: `Give me a 15-minute beginner onboarding checklist for ${name} focused on ${description.toLowerCase()}, skipping advanced paid add-ons.`,
        },
      ];
    case 'Cloud, Security & Specialized':
      return [
        {
          title: `Architecture Quick-Start (${name})`,
          prompt: `Outline a clean, minimal reference architecture for deploying ${name} on commodity hardware or free cloud tiers, including input validation and monitoring tips.`,
        },
        {
          title: 'Benchmark & Optimization Plan',
          prompt: `List 5 practical ways to measure accuracy, latency, and memory usage when running ${name} for [Your Use Case].`,
        },
        {
          title: 'Safety & Privacy Guardrails',
          prompt: `Draft a concise privacy and compliance checklist before processing sensitive operational or healthcare data with ${name}.`,
        },
      ];
  }
}

function buildRealityCheck(
  name: string,
  description: string,
  pricingModel: ToolPricingModel,
  category: ToolCategory
): string {
  if (pricingModel === 'Free & Open-Source') {
    if (
      category === 'Coding & Developer AI' ||
      category === 'Data Science & ML' ||
      category === 'Cloud, Security & Specialized'
    ) {
      return `100% free & open-source with zero mandatory paywalls. Local/self-hosted setups depend on your laptop RAM/GPU (or free cloud notebooks); start with small models or starter templates first.`;
    }
    if (category === 'Design & Visual AI' || category === 'Video, Audio & Voice AI') {
      return `Completely free without subscription lock-in. Desktop open-source tools offer unlimited local exports with zero watermarks, though heavier AI models work best on a decent GPU or Google Colab.`;
    }
    return `100% free official web or open-source tool with no mandatory paywall. Ideal for ${description.toLowerCase()}—always double-check critical facts or exports before publishing.`;
  }
  return `Solid ongoing free tier to test and ship real daily work before ever considering a paid upgrade. Watch free credit/usage caps and stick to non-premium templates or models so you avoid surprise paywalls at export time.`;
}

type RawToolTuple = [
  num: number,
  name: string,
  description: string,
  toolUrl: string,
  category: ToolCategory,
  pricingModel: ToolPricingModel,
  freeTierTag: FreeTierTag,
  beginnerScore: number,
  freeLimitSummary: string,
];

const RAW_150_TOOLS: RawToolTuple[] = [
  // =========================================================================
  // PART 1: 100% FREE & OPEN-SOURCE AI TOOLS (100 Tools)
  // =========================================================================

  // 1. General AI Assistants & Research (16 Tools)
  [1, 'DeepSeek', 'Free high-reasoning AI chat and coding assistant', 'https://chat.deepseek.com/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 9, 'Free web chat & R1 reasoning with open-weight models'],
  [2, 'Google NotebookLM', 'Free AI research notebook with Audio Overviews and source synthesis', 'https://notebooklm.google.com/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 10, '100% free grounded notebooks with up to 50 sources'],
  [3, 'Google AI Studio', 'Free web playground and prototyping environment for Gemini models', 'https://aistudio.google.com/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 9, 'Free web playground & generous developer prototyping quota'],
  [4, 'HuggingChat', 'Open-source AI chat interface powered by community LLMs', 'https://huggingface.co/chat/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 9, 'Free open-source multi-model chat powered by Hugging Face'],
  [5, 'Duck.ai (DuckDuckGo AI Chat)', 'Free, private, no-login AI chat access to multiple models', 'https://duck.ai/', 'General AI & Research', 'Free & Open-Source', 'No Card Needed', 10, '100% free & private AI chat without creating an account'],
  [6, 'Meta AI', 'Free conversational assistant and image generator by Meta', 'https://www.meta.ai/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 10, 'Free web chat & Llama-powered image generation'],
  [7, 'Microsoft Copilot (Free Web)', 'Free web-grounded AI assistant and creative companion', 'https://copilot.microsoft.com/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 10, 'Free web-grounded chat, voice, and image generation'],
  [8, 'Qwen Chat (Alibaba)', 'Free multilingual LLM chat, coding, and vision assistant', 'https://chat.qwen.ai/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 9, 'Free open-weight Qwen chat for coding, vision & multilingual tasks'],
  [9, 'Google Translate', 'Free AI-powered neural translation across 240+ languages', 'https://translate.google.com/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 10, '100% free text, voice, document & Tamil/Indian language translation'],
  [10, 'Google Scholar', 'Free AI-indexed academic literature and citation search engine', 'https://scholar.google.com/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 10, '100% free scholarly search and citation tracking'],
  [11, 'Semantic Scholar', 'Free AI-powered scientific literature discovery tool', 'https://www.semanticscholar.org/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 9, '100% free AI TL;DR summaries & research paper graphs'],
  [12, 'arXiv', 'Open-access repository for AI, ML, and computer science research papers', 'https://arxiv.org/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 8, '100% free open-access research preprints worldwide'],
  [13, 'Papers With Code', 'Free hub linking machine learning papers with open-source code', 'https://paperswithcode.com/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 8, '100% free SOTA benchmarks paired with GitHub implementations'],
  [14, 'Wikipedia', 'Open knowledge base for AI training and factual verification', 'https://www.wikipedia.org/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 10, '100% free open encyclopedia with citations in 300+ languages'],
  [15, 'Google Pinpoint', 'Free AI research tool for journalists and researchers to analyze large document collections', 'https://journaliststudio.google.com/pinpoint/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 9, 'Free AI OCR, audio transcription & entity search across huge files'],
  [16, 'Google Illuminate', 'Free AI tool turning research papers into interactive audio discussions', 'https://illuminate.google.com/', 'General AI & Research', 'Free & Open-Source', 'Completely Free', 10, 'Free AI audio explanations for complex technical papers'],

  // 2. Coding, AI Agents & Developer Frameworks (26 Tools)
  [17, 'Ollama', 'Free open-source tool to run LLMs locally on your machine', 'https://ollama.com/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 9, '100% free local CLI & API runner for Llama, Qwen, DeepSeek & Gemma'],
  [18, 'LM Studio', 'Free desktop application for running local open-source LLMs', 'https://lmstudio.ai/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 9, 'Free offline desktop GUI to download & chat with local models'],
  [19, 'Gemini CLI', 'Free open-source terminal AI agent powered by Gemini', 'https://github.com/google-gemini/gemini-cli', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 8, 'Free open-source terminal agent with generous Gemini login quota'],
  [20, 'OpenCode', 'Free open-source terminal-based AI coding agent', 'https://opencode.ai/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 8, '100% open-source terminal coding agent supporting multiple providers'],
  [21, 'Cline', 'Free open-source autonomous coding agent extension for VS Code', 'https://cline.bot/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 8, 'Free open-source VS Code agent (bring your own local or free API)'],
  [22, 'Roo Code', 'Free open-source AI software engineering assistant for VS Code', 'https://roocode.com/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 8, 'Free open-source custom-mode VS Code engineering agent'],
  [23, 'Continue', 'Free open-source AI code assistant for VS Code and JetBrains', 'https://www.continue.dev/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 9, 'Free open-source autocomplete & chat extension with Ollama support'],
  [24, 'Aider', 'Free open-source AI pair programming in your terminal', 'https://aider.chat/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 8, 'Free open-source Git-aware terminal coding assistant'],
  [25, 'LangChain', 'Open-source framework for developing LLM-powered applications', 'https://www.langchain.com/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 7, '100% open-source Python/JS framework for chains & tools'],
  [26, 'LangGraph', 'Open-source library for building stateful multi-agent workflows', 'https://www.langchain.com/langgraph', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 7, '100% open-source cyclic graph engine for controllable AI agents'],
  [27, 'LlamaIndex', 'Open-source data framework for building RAG and agentic apps', 'https://www.llamaindex.ai/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 7, '100% open-source document indexing & Agentic RAG framework'],
  [28, 'CrewAI', 'Open-source framework for orchestrating role-playing autonomous AI agents', 'https://www.crewai.com/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 8, '100% open-source Python multi-agent orchestration framework'],
  [29, 'Microsoft AutoGen', 'Open-source programming framework for multi-agent AI', 'https://microsoft.github.io/autogen/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 7, '100% open-source multi-agent conversation framework by Microsoft'],
  [30, 'Hugging Face Transformers', 'Open-source library for state-of-the-art ML models', 'https://huggingface.co/docs/transformers/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 7, '100% open-source Python library for thousands of pretrained models'],
  [31, 'Hugging Face smolagents', 'Lightweight open-source library for building code agents', 'https://huggingface.co/docs/smolagents/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 8, '100% open-source minimal Python library for code-writing agents'],
  [32, 'Model Context Protocol (MCP)', 'Open standard for connecting AI assistants to data sources', 'https://modelcontextprotocol.io/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 8, '100% open protocol specification & SDKs for AI tool servers'],
  [33, 'vLLM', 'Open-source high-throughput LLM inference and serving engine', 'https://docs.vllm.ai/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 6, '100% open-source PagedAttention inference server for production GPUs'],
  [34, 'llama.cpp', 'Open-source C/C++ LLM inference engine for local hardware', 'https://github.com/ggml-org/llama.cpp', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 6, '100% open-source quantized GGUF inference on CPU & consumer GPUs'],
  [35, 'LocalAI', 'Free open-source OpenAI-compatible local AI drop-in replacement', 'https://localai.io/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 7, '100% open-source self-hosted API for text, audio & images'],
  [36, 'Jan', 'Free open-source offline ChatGPT alternative running locally', 'https://jan.ai/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 9, '100% free offline desktop AI app keeping all chats private'],
  [37, 'GPT4All', 'Free open-source local chatbot ecosystem running on consumer CPUs', 'https://www.nomic.ai/gpt4all', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 9, '100% free local desktop chat + local document RAG on normal laptops'],
  [38, 'Open WebUI', 'Free self-hosted user-friendly WebUI for Ollama and OpenAI-compatible APIs', 'https://openwebui.com/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 8, '100% open-source ChatGPT-style interface for self-hosted models'],
  [39, 'Dify', 'Open-source LLM app development and agentic workflow platform', 'https://dify.ai/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 8, 'Open-source visual AI workflow, RAG & agent builder (self-host free)'],
  [40, 'Flowise', 'Open-source drag-and-drop UI to build customized LLM flows', 'https://flowiseai.com/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 9, '100% open-source low-code visual builder for LangChain & agents'],
  [41, 'n8n (Community Edition)', 'Free open-source workflow automation tool with native AI agents', 'https://n8n.io/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 8, 'Free self-hosted automation connecting 400+ apps & AI agents'],
  [42, 'Docusaurus', 'Free open-source documentation site generator for AI projects', 'https://docusaurus.io/', 'Coding & Developer AI', 'Free & Open-Source', 'Completely Free', 9, '100% open-source React documentation builder by Meta'],

  // 3. Data Science, Machine Learning & Deep Learning (18 Tools)
  [43, 'Google Colab', 'Free cloud Jupyter notebook environment with GPU/TPU access', 'https://colab.research.google.com/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 10, 'Free cloud Python notebooks with T4 GPU/TPU access in browser'],
  [44, 'Kaggle Notebooks', 'Free cloud data science notebooks with free GPU/TPU quotas', 'https://www.kaggle.com/code', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 10, 'Free weekly GPU/TPU hours + thousands of public datasets'],
  [45, 'PyTorch', 'Free open-source deep learning framework', 'https://pytorch.org/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 7, '100% open-source industry-standard deep learning library'],
  [46, 'TensorFlow', 'Free open-source end-to-end machine learning platform', 'https://www.tensorflow.org/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 7, '100% open-source ML ecosystem for training, web & mobile edge'],
  [47, 'Keras', 'Free open-source deep learning API for Python', 'https://keras.io/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 8, '100% open-source high-level neural net API (TF/PyTorch/JAX)'],
  [48, 'Scikit-learn', 'Free open-source machine learning library for Python', 'https://scikit-learn.org/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 9, '100% open-source classical ML toolkit for classification & regression'],
  [49, 'Pandas', 'Free open-source data analysis and manipulation library', 'https://pandas.pydata.org/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 9, '100% open-source Python DataFrames for CSV, Excel & SQL prep'],
  [50, 'NumPy', 'Free open-source fundamental package for scientific computing', 'https://numpy.org/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 9, '100% open-source fast N-dimensional arrays & linear algebra'],
  [51, 'JupyterLab', 'Free open-source web-based interactive development environment', 'https://jupyter.org/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 9, '100% open-source interactive notebook IDE for Python & data'],
  [52, 'Streamlit', 'Free open-source Python framework for building data and AI web apps', 'https://streamlit.io/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 9, '100% open-source Python-to-web-app builder + free Community Cloud'],
  [53, 'Gradio', 'Free open-source Python library to build ML demo web interfaces', 'https://www.gradio.app/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 10, '100% open-source instant UI wrapper for any Python AI function'],
  [54, 'Hugging Face Spaces', 'Free hosting platform for ML and AI demo apps', 'https://huggingface.co/spaces', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 9, 'Free public CPU hosting for Gradio, Streamlit & Docker AI demos'],
  [55, 'MLflow', 'Free open-source platform for managing the end-to-end ML lifecycle', 'https://mlflow.org/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 7, '100% open-source experiment tracking, evals & model registry'],
  [56, 'Chroma', 'Free open-source AI-native embedding vector database', 'https://www.trychroma.com/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 8, '100% open-source developer-friendly vector store for RAG'],
  [57, 'Qdrant', 'Free open-source high-performance vector similarity search engine', 'https://qdrant.tech/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 7, 'Open-source Rust vector engine + free forever 1GB cloud cluster'],
  [58, 'Milvus', 'Free open-source vector database built for scalable similarity search', 'https://milvus.io/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 7, '100% open-source distributed vector DB for billion-scale search'],
  [59, 'FAISS (Meta)', 'Free open-source library for efficient similarity search of dense vectors', 'https://github.com/facebookresearch/faiss', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 7, '100% open-source ultra-fast vector indexing library by Meta'],
  [60, 'Apache Spark', 'Free open-source unified analytics engine for large-scale data processing', 'https://spark.apache.org/', 'Data Science & ML', 'Free & Open-Source', 'Completely Free', 6, '100% open-source distributed SQL, streaming & ML big-data engine'],

  // 4. Design, Visual AI, Audio & Video Open Tools (18 Tools -> split cleanly across Design & Visual AI [9] and Video, Audio & Voice AI [9])
  [61, 'Stable Diffusion (Stability AI)', 'Open-source text-to-image diffusion model ecosystem', 'https://stability.ai/', 'Design & Visual AI', 'Free & Open-Source', 'Completely Free', 8, 'Open-weight image generation models runnable locally for free'],
  [62, 'ComfyUI', 'Free open-source node-based GUI for Stable Diffusion and video models', 'https://www.comfy.org/', 'Design & Visual AI', 'Free & Open-Source', 'Completely Free', 7, '100% free modular workflow studio for open image & video AI'],
  [63, 'Automatic1111 WebUI', 'Free open-source browser interface for Stable Diffusion', 'https://github.com/AUTOMATIC1111/stable-diffusion-webui', 'Design & Visual AI', 'Free & Open-Source', 'Completely Free', 8, '100% free local web interface with rich extension support'],
  [64, 'Fooocus', 'Free open-source image generating software focused on simplicity', 'https://github.com/lllyasviel/Fooocus', 'Design & Visual AI', 'Free & Open-Source', 'Completely Free', 9, '100% free Midjourney-simple local SDXL image generator'],
  [65, 'Upscayl', 'Free open-source AI image upscaler for desktop', 'https://upscayl.org/', 'Design & Visual AI', 'Free & Open-Source', 'Completely Free', 10, '100% free offline 4x AI photo enhancer for Windows, Mac & Linux'],
  [66, 'GIMP', 'Free open-source image editor compatible with AI plugins', 'https://www.gimp.org/', 'Design & Visual AI', 'Free & Open-Source', 'Completely Free', 8, '100% free Photoshop alternative with open-source AI plugin support'],
  [67, 'Krita', 'Free open-source digital painting app with AI diffusion plugins', 'https://krita.org/', 'Design & Visual AI', 'Free & Open-Source', 'Completely Free', 8, '100% free illustration studio supporting live AI inpainting'],
  [68, 'Blender', 'Free open-source 3D creation suite with AI rendering and denoising', 'https://www.blender.org/', 'Design & Visual AI', 'Free & Open-Source', 'Completely Free', 7, '100% free 3D modeling, animation & AI Cycles denoising suite'],
  [69, 'OpenAI Whisper', 'Free open-source automatic speech recognition (ASR) model', 'https://github.com/openai/whisper', 'Video, Audio & Voice AI', 'Free & Open-Source', 'Completely Free', 8, '100% free multilingual speech-to-text (including Tamil & Indian accents)'],
  [70, 'Audacity', 'Free open-source audio editor with OpenVINO AI plugins', 'https://www.audacityteam.org/', 'Video, Audio & Voice AI', 'Free & Open-Source', 'Completely Free', 9, '100% free podcast/audio editor with local AI noise & vocal split'],
  [71, 'Coqui TTS', 'Free open-source deep learning toolkit for Text-to-Speech', 'https://github.com/coqui-ai/TTS', 'Video, Audio & Voice AI', 'Free & Open-Source', 'Completely Free', 7, '100% open-source neural TTS & local voice cloning models'],
  [72, 'Bark (Suno)', 'Free open-source transformer-based text-to-audio model', 'https://github.com/suno-ai/bark', 'Video, Audio & Voice AI', 'Free & Open-Source', 'Completely Free', 7, '100% open-source speech, laughter, sound effects & music model'],
  [73, 'MusicGen (Meta Audiocraft)', 'Free open-source AI music generation model', 'https://github.com/facebookresearch/audiocraft', 'Video, Audio & Voice AI', 'Free & Open-Source', 'Completely Free', 8, '100% open-source text-to-music background track generator'],
  [74, 'Demucs (Meta)', 'Free open-source AI music source separation (vocals/drums/bass)', 'https://github.com/facebookresearch/demucs', 'Video, Audio & Voice AI', 'Free & Open-Source', 'Completely Free', 8, '100% free stem splitter isolating vocals & instruments cleanly'],
  [75, 'Wan (Alibaba)', 'Free open-source AI video generation model', 'https://github.com/Wan-Video', 'Video, Audio & Voice AI', 'Free & Open-Source', 'Completely Free', 7, '100% open-weight text-to-video & image-to-video model family'],
  [76, 'OBS Studio', 'Free open-source streaming and recording software with AI noise suppression', 'https://obsproject.com/', 'Video, Audio & Voice AI', 'Free & Open-Source', 'Completely Free', 9, '100% free screen recorder & livestream studio with RNNoise AI'],
  [77, 'Kdenlive', 'Free open-source video editor with AI speech-to-text and background removal', 'https://kdenlive.org/', 'Video, Audio & Voice AI', 'Free & Open-Source', 'Completely Free', 9, '100% free watermark-free video editor with built-in Whisper subtitles'],
  [78, 'Google Whisk', 'Free Google Labs AI image remixing tool for subjects, scenes, and styles', 'https://labs.google/fx/tools/whisk', 'Design & Visual AI', 'Free & Open-Source', 'Completely Free', 10, 'Free Google Labs visual prompt remixer with zero complex prompting'],

  // 5. Business, Productivity & Education Free Tools (14 Tools)
  [79, 'Google Looker Studio', 'Free business intelligence and interactive data visualization tool', 'https://lookerstudio.google.com/', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 9, '100% free interactive dashboards connected to Sheets & BigQuery'],
  [80, 'LibreOffice', 'Free open-source office suite supporting local AI writing extensions', 'https://www.libreoffice.org/', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 10, '100% free Docs, Calc & Impress suite with zero subscription fees'],
  [81, 'Joplin', 'Free open-source note-taking and to-do app with AI plugin support', 'https://joplinapp.org/', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 9, '100% free encrypted Markdown notes with community AI plugins'],
  [82, 'Logseq', 'Free open-source privacy-first knowledge base for students and researchers', 'https://logseq.com/', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 9, '100% free local-first outliner, flashcards & PDF annotation graph'],
  [83, 'Anki', 'Free open-source spaced-repetition flashcard app widely paired with AI study workflows', 'https://apps.ankiweb.net/', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 10, '100% free desktop & web spaced-repetition exam memory engine'],
  [84, 'Zotero', 'Free open-source reference manager for academic research and citations', 'https://www.zotero.org/', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 9, '100% free bibliography manager & PDF citation organizer'],
  [85, 'Calibre', 'Free open-source e-book manager for organizing study materials', 'https://calibre-ebook.com/', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 9, '100% free e-book converter, reader & study library manager'],
  [86, 'PDF24 Tools', 'Free online and desktop PDF toolkit for OCR and document processing', 'https://tools.pdf24.org/', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 10, '100% free unlimited PDF merge, compress, OCR & conversion tools'],
  [87, 'Tesseract OCR', 'Free open-source optical character recognition engine by Google', 'https://github.com/tesseract-ocr/tesseract', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 7, '100% open-source OCR supporting 100+ languages including Tamil'],
  [88, 'Docling (IBM)', 'Free open-source document parser converting PDFs/DOCX for GenAI', 'https://github.com/docling-project/docling', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 8, '100% open-source layout-aware PDF/DOCX-to-Markdown parser for RAG'],
  [89, 'MarkItDown (Microsoft)', 'Free open-source Python tool converting files and office docs to Markdown for LLMs', 'https://github.com/microsoft/markitdown', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 8, '100% open-source converter for Word, PPT, Excel & PDF to LLM text'],
  [90, 'Excalidraw', 'Free open-source virtual whiteboard with AI text-to-diagram generation', 'https://excalidraw.com/', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 10, '100% free hand-drawn architecture & flowchart whiteboard'],
  [91, 'Mermaid.js', 'Free open-source JavaScript-based diagramming and charting tool from text', 'https://mermaid.js.org/', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 9, '100% free text-to-diagram syntax pairable with any LLM'],
  [92, 'Google Teachable Machine', 'Free web-based tool to train custom ML models without code', 'https://teachablemachine.withgoogle.com/', 'Business, Productivity & Edu', 'Free & Open-Source', 'Completely Free', 10, '100% free browser image, sound & pose ML trainer for beginners'],

  // 6. Cloud, Cybersecurity & Specialized Free Tools (8 Tools)
  [93, 'OpenCV', 'Free open-source computer vision and machine learning software library', 'https://opencv.org/', 'Cloud, Security & Specialized', 'Free & Open-Source', 'Completely Free', 7, '100% open-source real-time vision library for Python & C++'],
  [94, 'YOLO (Ultralytics Open Source)', 'Real-time object detection and computer vision models', 'https://github.com/ultralytics/ultralytics', 'Cloud, Security & Specialized', 'Free & Open-Source', 'Completely Free', 8, 'Open-source AGPL object detection, segmentation & pose tracking'],
  [95, 'MediaPipe (Google)', 'Free open-source cross-platform customizable ML solutions for live media', 'https://developers.google.com/mediapipe', 'Cloud, Security & Specialized', 'Free & Open-Source', 'Completely Free', 8, '100% free on-device hand, face & pose detection for web & mobile'],
  [96, 'OpenVINO (Intel)', 'Free open-source toolkit for optimizing and deploying AI inference', 'https://docs.openvino.ai/', 'Cloud, Security & Specialized', 'Free & Open-Source', 'Completely Free', 7, '100% open-source CPU/edge AI acceleration toolkit by Intel'],
  [97, 'ONNX Runtime', 'Free open-source cross-platform accelerator for machine learning models', 'https://onnxruntime.ai/', 'Cloud, Security & Specialized', 'Free & Open-Source', 'Completely Free', 7, '100% open-source fast model inference across cloud, desktop & mobile'],
  [98, 'Wazuh', 'Free open-source security monitoring and XDR platform with AI-assisted threat detection', 'https://wazuh.com/', 'Cloud, Security & Specialized', 'Free & Open-Source', 'Completely Free', 7, '100% open-source SIEM & endpoint threat monitoring suite'],
  [99, 'MONAI', 'Free open-source PyTorch-based framework for deep learning in healthcare imaging', 'https://monai.io/', 'Cloud, Security & Specialized', 'Free & Open-Source', 'Completely Free', 6, '100% open-source medical imaging AI framework backed by NVIDIA & King’s'],
  [100, 'AlphaFold Server (Google DeepMind)', 'Free web service for accurate biomolecular structure predictions', 'https://alphafoldserver.com/', 'Cloud, Security & Specialized', 'Free & Open-Source', 'Completely Free', 8, 'Free non-commercial web access to AlphaFold 3 structure prediction'],

  // =========================================================================
  // PART 2: FREEMIUM AI TOOLS — FREE TIER + PAID PLANS (50 Tools)
  // =========================================================================

  // 1. General AI Assistants & Research (10 Tools)
  [101, 'ChatGPT (OpenAI)', 'Conversational AI, writing, coding, and image generation (Free + Plus/Pro)', 'https://chatgpt.com/', 'General AI & Research', 'Freemium', 'No Card Needed', 10, 'Free tier with rolling access to flagship chat, web search & uploads'],
  [102, 'Claude (Anthropic)', 'Advanced reasoning, long-context analysis, and coding assistant (Free + Pro/Max)', 'https://claude.ai/', 'General AI & Research', 'Freemium', 'Daily Free Credits', 9, 'Free message allowance resetting every 5 hours (no credit card)'],
  [103, 'Google Gemini', 'Multimodal AI assistant integrated with Google ecosystem (Free + Google AI Pro)', 'https://gemini.google.com/', 'General AI & Research', 'Freemium', 'No Card Needed', 10, 'Generous free tier integrated with Google search & multimodal chat'],
  [104, 'Perplexity AI', 'AI-powered conversational search engine with cited sources (Free + Pro)', 'https://www.perplexity.ai/', 'General AI & Research', 'Freemium', 'No Card Needed', 10, 'Unlimited quick cited searches + daily Pro deep searches free'],
  [105, 'Microsoft 365 Copilot', 'AI assistant for Word, Excel, PowerPoint, and Outlook (Free tier + Paid)', 'https://copilot.microsoft.com/', 'General AI & Research', 'Freemium', 'No Card Needed', 9, 'Free Copilot Chat on web + paid add-on for deep Office app integration'],
  [106, 'Poe (Quora)', 'Multi-model AI chat platform hosting top LLMs in one place (Free daily points + Subscription)', 'https://poe.com/', 'General AI & Research', 'Freemium', 'Daily Free Credits', 9, 'Daily free compute points to test multiple LLMs side-by-side'],
  [107, 'Consensus', 'AI search engine for peer-reviewed scientific research papers (Free + Pro)', 'https://consensus.app/', 'General AI & Research', 'Freemium', 'Daily Free Credits', 9, 'Free academic paper searches + limited monthly AI synthesis credits'],
  [108, 'Elicit', 'AI research assistant for automating literature reviews (Free credits + Plus)', 'https://elicit.com/', 'General AI & Research', 'Freemium', 'Daily Free Credits', 8, 'Free starter credits for automated paper extraction tables'],
  [109, 'ChatPDF', 'Interact with and summarize PDF documents via AI chat (Free daily limit + Plus)', 'https://www.chatpdf.com/', 'General AI & Research', 'Freemium', 'Daily Free Credits', 10, 'Free daily PDF uploads & Q&A without signup friction'],
  [110, 'Humata AI', 'AI document analysis and Q&A for research papers (Free page limit + Paid)', 'https://www.humata.ai/', 'General AI & Research', 'Freemium', 'Daily Free Credits', 9, 'Free starter page quota for cited Q&A over dense PDFs'],

  // 2. Coding, App Builders & Developer Platforms (10 Tools)
  [111, 'Cursor', 'AI-first code editor built on VS Code (Free Hobby tier + Pro)', 'https://cursor.com/', 'Coding & Developer AI', 'Freemium', 'No Card Needed', 9, 'Free Hobby tier with starter completions & agent requests'],
  [112, 'GitHub Copilot', 'AI pair programmer and code completion inside IDEs (Free tier + Pro)', 'https://github.com/features/copilot', 'Coding & Developer AI', 'Freemium', 'No Card Needed', 9, 'Free GitHub Copilot tier with monthly completions & chat (free Pro for verified students)'],
  [113, 'Windsurf', 'Agentic AI IDE for full-codebase software development (Free tier + Pro)', 'https://windsurf.com/', 'Coding & Developer AI', 'Freemium', 'No Card Needed', 9, 'Free tier with starter agentic Cascade credits & autocomplete'],
  [114, 'Replit', 'Cloud IDE with Replit Agent for building and deploying apps (Free Starter + Core)', 'https://replit.com/', 'Coding & Developer AI', 'Freemium', 'No Card Needed', 10, 'Free Starter cloud IDE with trial agent builds & public apps'],
  [115, 'Lovable', 'Full-stack AI web app builder from natural language prompts (Free daily credits + Pro)', 'https://lovable.dev/', 'Coding & Developer AI', 'Freemium', 'Daily Free Credits', 10, 'Free daily prompt credits to build & preview full-stack web apps'],
  [116, 'Bolt.new (StackBlitz)', 'Prompt-to-full-stack web app builder in the browser (Free tokens + Pro)', 'https://bolt.new/', 'Coding & Developer AI', 'Freemium', 'Daily Free Credits', 10, 'Free daily & monthly token allowance for instant browser apps'],
  [117, 'v0 (Vercel)', 'Generative UI and full-stack React/Next.js web builder (Free credits + Premium)', 'https://v0.dev/', 'Coding & Developer AI', 'Freemium', 'Daily Free Credits', 9, 'Free monthly UI generation credits with clean Tailwind/React export'],
  [118, 'Supabase', 'Open-source Firebase alternative with pgvector for AI apps (Free tier + Pro)', 'https://supabase.com/', 'Coding & Developer AI', 'Freemium', 'No Card Needed', 9, '2 free Postgres + Auth + pgvector projects with no credit card'],
  [119, 'Pinecone', 'Managed vector database for production RAG applications (Free Starter + Standard)', 'https://www.pinecone.io/', 'Coding & Developer AI', 'Freemium', 'No Card Needed', 8, 'Free Starter serverless vector index for RAG prototypes'],
  [120, 'OpenRouter', 'Unified API gateway to hundreds of AI models (Free models + Pay-per-token)', 'https://openrouter.ai/', 'Coding & Developer AI', 'Freemium', 'No Card Needed', 8, 'Multiple rate-limited :free open models via one unified API'],

  // 3. Design, Image & Visual AI (10 Tools)
  [121, 'Canva (Magic Studio)', 'Graphic design suite with AI image, text, and layout tools (Free + Pro)', 'https://www.canva.com/', 'Design & Visual AI', 'Freemium', 'Daily Free Credits', 10, 'Generous free design suite + starter Magic Studio AI credits'],
  [122, 'Adobe Firefly', 'Commercially safe generative AI for images and vector art (Free monthly credits + Paid)', 'https://firefly.adobe.com/', 'Design & Visual AI', 'Freemium', 'Daily Free Credits', 9, 'Free monthly generative credits for commercial-safe web imagery'],
  [123, 'Leonardo.Ai', 'AI art, game asset, and image generation platform (Free daily tokens + Paid)', 'https://leonardo.ai/', 'Design & Visual AI', 'Freemium', 'Daily Free Credits', 9, '150 free daily fast tokens for illustrations, textures & assets'],
  [124, 'Ideogram', 'AI image generator specializing in accurate typography and posters (Free weekly credits + Paid)', 'https://ideogram.ai/', 'Design & Visual AI', 'Freemium', 'Daily Free Credits', 10, 'Free weekly credits with industry-leading text rendering on posters'],
  [125, 'Recraft', 'AI graphic design and vector illustration generator (Free daily credits + Pro)', 'https://www.recraft.ai/', 'Design & Visual AI', 'Freemium', 'Daily Free Credits', 9, 'Free daily credits supporting crisp SVG icons & brand illustrations'],
  [126, 'Playground', 'AI graphic design and social media visual creation platform (Free + Pro)', 'https://playground.com/', 'Design & Visual AI', 'Freemium', 'Daily Free Credits', 9, 'Free tier for stickers, T-shirt graphics, logos & social designs'],
  [127, 'Remove.bg', 'One-click AI background removal for photos (Free preview/credits + Paid)', 'https://www.remove.bg/', 'Design & Visual AI', 'Freemium', 'Daily Free Credits', 10, 'Free instant standard-resolution PNG cutouts + 1 free HD credit'],
  [128, 'Photoroom', 'AI photo editor and product photography studio (Free + Pro)', 'https://www.photoroom.com/', 'Design & Visual AI', 'Freemium', 'No Card Needed', 10, 'Free mobile & web product background removal for small shops'],
  [129, 'Krea AI', 'Real-time AI image generation, upscaling, and enhancement (Free daily limit + Paid)', 'https://www.krea.ai/', 'Design & Visual AI', 'Freemium', 'Daily Free Credits', 9, 'Free daily compute allowance for real-time canvas & image enhancer'],
  [130, 'Figma (Figma AI)', 'Collaborative UI/UX design tool with generative AI features (Free Starter + Paid)', 'https://www.figma.com/', 'Design & Visual AI', 'Freemium', 'No Card Needed', 9, 'Free Starter UI/UX workspace for students & solo designers'],

  // 4. Video, Audio & Voice AI (10 Tools)
  [131, 'ElevenLabs', 'Realistic AI voice generation, text-to-speech, and voice cloning (Free 10k chars/mo + Paid)', 'https://elevenlabs.io/', 'Video, Audio & Voice AI', 'Freemium', 'Daily Free Credits', 10, '10,000 free characters/month for lifelike multilingual voiceovers'],
  [132, 'Suno', 'AI music and full song generator from text prompts (Free daily credits + Pro)', 'https://suno.com/', 'Video, Audio & Voice AI', 'Freemium', 'Daily Free Credits', 10, '50 free daily credits (~10 songs/day for personal exploration)'],
  [133, 'Udio', 'AI music creation and audio generation platform (Free credits + Standard)', 'https://www.udio.com/', 'Video, Audio & Voice AI', 'Freemium', 'Daily Free Credits', 9, 'Free daily & monthly song generation credits'],
  [134, 'CapCut', 'All-in-one video editor with AI captions, background removal, and effects (Free + Pro)', 'https://www.capcut.com/', 'Video, Audio & Voice AI', 'Freemium', 'No Card Needed', 10, 'Free Reels/Shorts editing tools (watch out for Pro-tagged effects)'],
  [135, 'Descript', 'Text-based AI video and podcast editor with Studio Sound (Free hour/mo + Paid)', 'https://www.descript.com/', 'Video, Audio & Voice AI', 'Freemium', 'Daily Free Credits', 9, '1 free transcription/editing hour per month with Studio Sound'],
  [136, 'Runway', 'Generative AI video creation and visual effects suite (Free starter credits + Paid)', 'https://runwayml.com/', 'Video, Audio & Voice AI', 'Freemium', 'Daily Free Credits', 8, '125 free starter credits to test Gen-3/Gen-4 video & VFX tools'],
  [137, 'HeyGen', 'AI avatar and talking-head video generator (Free monthly videos + Paid)', 'https://www.heygen.com/', 'Video, Audio & Voice AI', 'Freemium', 'Daily Free Credits', 9, 'Free monthly short avatar videos (up to 3 mins, watermarked)'],
  [138, 'Synthesia', 'Enterprise AI video communications platform with digital avatars (Free plan + Paid)', 'https://www.synthesia.io/', 'Video, Audio & Voice AI', 'Freemium', 'Daily Free Credits', 9, 'Free starter plan for short training & explainer avatar videos'],
  [139, 'Otter.ai', 'Real-time AI meeting transcription and summary assistant (Free 300 mins/mo + Pro)', 'https://otter.ai/', 'Video, Audio & Voice AI', 'Freemium', 'Daily Free Credits', 10, '300 free monthly transcription mins (up to 30 mins per conversation)'],
  [140, 'Adobe Podcast', 'AI audio recording and voice enhancement tool (Free daily limit + Express Paid)', 'https://podcast.adobe.com/', 'Video, Audio & Voice AI', 'Freemium', 'Daily Free Credits', 10, 'Free Enhance Speech studio cleanup up to daily file duration limits'],

  // 5. Business, Writing, Marketing & Productivity (10 Tools)
  [141, 'Grammarly', 'AI writing assistant for grammar, clarity, and tone (Free + Pro)', 'https://www.grammarly.com/', 'Business, Productivity & Edu', 'Freemium', 'No Card Needed', 10, 'Free grammar, spelling, tone checks + 100 monthly AI prompts'],
  [142, 'QuillBot', 'AI paraphrasing, summarizing, and citation tool (Free + Premium)', 'https://quillbot.com/', 'Business, Productivity & Edu', 'Freemium', 'No Card Needed', 10, 'Free Standard & Fluency paraphraser + grammar & citation generator'],
  [143, 'Notion (Notion AI)', 'Connected workspace for notes, docs, and project wikis (Free workspace + AI add-on)', 'https://www.notion.so/', 'Business, Productivity & Edu', 'Freemium', 'No Card Needed', 9, 'Unlimited personal Notion workspace free + trial AI responses'],
  [144, 'Gamma', 'AI-powered presentation, webpage, and document deck generator (Free starter credits + Plus)', 'https://gamma.app/', 'Business, Productivity & Edu', 'Freemium', 'Daily Free Credits', 10, '400 free AI credits on signup (~10 slide decks, no card needed)'],
  [145, 'Tome', 'AI storytelling and presentation format builder (Free tier + Pro)', 'https://tome.app/', 'Business, Productivity & Edu', 'Freemium', 'No Card Needed', 9, 'Free starter presentation workspace for quick narrative decks'],
  [146, 'Zapier', 'Workflow automation connecting 7,000+ apps with AI agents (Free 100 tasks/mo + Paid)', 'https://zapier.com/', 'Business, Productivity & Edu', 'Freemium', 'Daily Free Credits', 9, '100 free automated tasks/month on 2-step Zaps (no card needed)'],
  [147, 'Make', 'Visual workflow automation and AI integration builder (Free 1,000 ops/mo + Paid)', 'https://www.make.com/', 'Business, Productivity & Edu', 'Freemium', 'Daily Free Credits', 8, '1,000 free monthly automation operations with visual branching'],
  [148, 'HubSpot (Free CRM & AI Tools)', 'Marketing, sales, and customer service platform with AI features (Free CRM + Paid)', 'https://www.hubspot.com/', 'Business, Productivity & Edu', 'Freemium', 'No Card Needed', 9, 'Free forever CRM with AI email writer & website/blog starter tools'],
  [149, 'DeepL', 'High-accuracy AI language translator for text and documents (Free limit + Pro)', 'https://www.deepl.com/', 'Business, Productivity & Edu', 'Freemium', 'No Card Needed', 10, 'Free web text translation & limited monthly editable document files'],
  [150, 'Fireflies.ai', 'AI notetaker that records, transcribes, and searches voice conversations (Free tier + Pro)', 'https://fireflies.ai/', 'Business, Productivity & Edu', 'Freemium', 'Daily Free Credits', 9, 'Free unlimited transcription with starter AI summaries & storage'],
];

export const OFFICIAL_150_TOOLS: AITool[] = RAW_150_TOOLS.map(
  ([
    catalogNumber,
    name,
    description,
    toolUrl,
    category,
    pricingModel,
    freeTierTag,
    beginnerScore,
    freeLimitSummary,
  ]) => ({
    id: `tool-${String(catalogNumber).padStart(3, '0')}`,
    catalogNumber,
    name,
    description,
    category,
    pricingModel,
    freeTierTag,
    realityCheck: buildRealityCheck(name, description, pricingModel, category),
    toolUrl,
    prompts: FLAGSHIP_PROMPTS[catalogNumber] || buildSectorPrompts(name, description, category),
    beginnerScore,
    bestFor: description,
    freeLimitSummary,
  })
);
