import type { AIProject } from '@/lib/types';

export const PROJECTS: AIProject[] = [
  {
    slug: 'wda-data-analysis-agent',
    name: 'WDA Data Analysis Agent',
    summary:
      'Flagship planned autonomous agent that navigates WDA datasets, executes reproducible Python checks, classifies evidence strength, and routes findings for human approval before publication.',
    description:
      'Designed as the signature research product of WDA AI Labs. The agent will inspect CSV and JSON datasets inside the WDA repository, read provenance documentation, run verified statistical analyses in Python, identify candidate trends or anomalies, and send structured briefs to the owner for manual verification. It is currently in the information-architecture phase and has not yet been built or connected to live repositories.',
    category: 'AI Agents',
    labSlug: 'ai-agents',
    technologies: ['Python', 'LangGraph (planned)', 'Pandas / SciPy', 'D3.js Export', 'Webhook Approval Gate'],
    modelsUsed: ['Model-agnostic (TBD)'],
    status: 'Planned',
    visibility: 'public',
    dateCreated: '2026-12-22',
    architectureNotes: [
      'Strict read-only dataset discovery layer against verified WDA dataset manifests.',
      'Isolated Python analysis sandbox that saves exact script hashes and random seeds.',
      'Epistemic tagger enforcing distinction between Verified, Preliminary, Hypothesis, Correlation, Causal Claim, and Uncertain results.',
      'No direct auto-publication path: every candidate insight pauses at a human approval queue.',
    ],
    objectives: [
      'Accelerate rigorous discovery across growing DataStatViz and WDA Finance datasets.',
      'Preserve calculation accuracy and source provenance as the highest priority.',
      'Deliver reproducible notebooks and tables alongside every proposed summary.',
    ],
    limitations: [
      'Product showcase and architecture specification only in this initial website deployment.',
      'Live agent execution engine, dataset indexer, and DM notification channel are not yet implemented.',
    ],
    relatedSlugs: ['rag-research-assistant', 'multi-model-chatbot'],
    isFlagship: true,
  },
  {
    slug: 'multi-model-chatbot',
    name: 'Multi-Model Research Chatbot',
    summary:
      'Unified conversational prototype planned to route prompts across OpenAI, Anthropic, Google Gemini, and local Ollama backends with side-by-side comparison.',
    description:
      'An interface and adapter specification for experimenting with multiple LLM providers from a single laboratory workbench. Server-side adapters will keep API keys strictly off the client while logging prompt templates, temperature settings, and token usage to Supabase PostgreSQL.',
    category: 'LLM & Chatbots',
    labSlug: 'llm-studio',
    technologies: ['Next.js', 'TypeScript', 'Server API Adapters', 'Ollama', 'Supabase PostgreSQL (planned)'],
    modelsUsed: ['GPT family (planned)', 'Claude family (planned)', 'Gemini family (planned)', 'Llama / Qwen via Ollama'],
    status: 'Researching',
    visibility: 'public',
    dateCreated: '2026-12-22',
    architectureNotes: [
      'All model provider keys remain in server-side environment variables only.',
      'Normalized message schema so conversations can be replayed across different models.',
      'Token-budget and rate-limit middleware planned at the backend boundary.',
    ],
    objectives: [
      'Evaluate reasoning, citation discipline, and latency differences across providers.',
      'Support reproducible system-prompt templates for WDA research tasks.',
    ],
    limitations: [
      'LLM Studio currently renders a clearly labelled interface prototype with no connected model backend.',
    ],
    relatedSlugs: ['rag-research-assistant', 'wda-data-analysis-agent'],
    isChatbotExperiment: true,
    experimentCategory: 'Model Comparison',
  },
  {
    slug: 'rag-research-assistant',
    name: 'RAG-Based Research Assistant',
    summary:
      'Citation-grounded question-answering system planned over WDA documentation, dataset dictionaries, and technical notes using PostgreSQL pgvector.',
    description:
      'Explores retrieval-augmented generation focused on faithful source attribution. Documents are split with section-aware chunking, embedded into vectors stored in Supabase pgvector, and retrieved alongside lexical keyword matches before synthesis.',
    category: 'LLM & Chatbots',
    labSlug: 'llm-studio',
    technologies: ['PostgreSQL pgvector', 'LlamaIndex / LangChain (planned)', 'Embeddings', 'Hybrid Search'],
    modelsUsed: ['Embedding model (TBD)', 'Grounded synthesis LLM (TBD)'],
    status: 'Planned',
    visibility: 'public',
    dateCreated: '2026-12-22',
    architectureNotes: [
      'Mandatory inline citation mapping back to exact document chunk IDs and timestamps.',
      'Explicit abstention prompt when retrieval similarity falls below a verified threshold.',
    ],
    objectives: [
      'Prevent unsupported claims when querying internal WDA methodologies.',
      'Evaluate retrieval recall separately from generator phrasing quality.',
    ],
    limitations: [
      'Vector store ingestion pipeline and embedding worker have not yet been deployed.',
    ],
    relatedSlugs: ['multi-model-chatbot', 'wda-data-analysis-agent'],
    isChatbotExperiment: true,
    experimentCategory: 'RAG',
  },
  {
    slug: 'snake-playing-ai',
    name: 'Snake-Playing AI (Dual Track)',
    summary:
      'Reinforcement learning and neuroevolution benchmark implemented twice: browser TypeScript + TensorFlow.js for WDA Web Programs and desktop Python for deep training.',
    description:
      'A classic controlled environment for visually studying reward shaping, exploration versus exploitation, Q-learning, Deep Q-Networks, and genetic algorithms. Designed to serve as the first interactive AI game bridging WDA AI Labs and WDA Web Programs.',
    category: 'AI Games',
    labSlug: 'ai-games',
    technologies: ['TypeScript', 'TensorFlow.js', 'Python', 'PyTorch', 'Canvas / D3 Telemetry'],
    modelsUsed: ['Tabular Q-Learning', 'Deep Q-Network (DQN)', 'Genetic Algorithm'],
    status: 'Planned',
    visibility: 'public',
    dateCreated: '2026-12-22',
    architectureNotes: [
      'Shared state-observation schema across browser and desktop implementations.',
      'Browser build prioritizes interactive learning speed and live reward plots.',
      'Desktop Python build supports longer batch training and headless evaluation sweeps.',
    ],
    objectives: [
      'Compare sample efficiency across rule-based search, DQN, and evolutionary strategies.',
      'Export reproducible episode reward curves to D3.js components.',
    ],
    limitations: [
      'Simulation environment and model weights are not yet compiled into this initial site release.',
    ],
    relatedSlugs: ['browser-neural-network'],
  },
  {
    slug: 'ai-stock-research-assistant',
    name: 'AI Financial Document & Research Assistant',
    summary:
      'Educational research prototype exploring structured extraction, news classification, and sentiment indexing aligned with WDA Finance.',
    description:
      'Investigates how language models and classical NLP classifiers can summarize public filings and categorize financial news while flagging uncertainty and keeping raw source excerpts attached. Strictly an educational research project — never investment advice.',
    category: 'AI Finance',
    labSlug: 'ai-finance',
    technologies: ['Python', 'Scikit-learn', 'Structured Extraction', 'D3.js', 'WDA Finance Links'],
    modelsUsed: ['Classifier baseline (TBD)', 'LLM extractor (planned)'],
    status: 'Researching',
    visibility: 'public',
    dateCreated: '2026-12-22',
    architectureNotes: [
      'Clear separation between quoted source text and model-generated interpretation.',
      'Temporal split evaluation to prevent look-ahead leakage in forecasting experiments.',
    ],
    objectives: [
      'Benchmark simple statistical baselines before testing complex neural models.',
      'Document failure modes such as regime shifts and noisy sentiment labels.',
    ],
    limitations: [
      'Not connected to live financial feeds; educational scope only.',
    ],
    relatedSlugs: ['financial-doc-analyzer', 'rag-research-assistant'],
  },
  {
    slug: 'satellite-image-analysis',
    name: 'Satellite Image Analysis Model',
    summary:
      'Geospatial computer vision exploration for land-cover change, deforestation indicators, and urban expansion monitoring tied to DataStatViz themes.',
    description:
      'Connects WDA’s ecological and land pillars (green and brown) with deep visual segmentation. Explores patch-based classification and change-detection pipelines on open satellite imagery catalogs.',
    category: 'Computer Vision',
    labSlug: 'computer-vision',
    technologies: ['PyTorch', 'Vision Transformers (planned)', 'GeoTIFF / Rasterio', 'D3.js Maps'],
    modelsUsed: ['CNN / ViT segmentation backbone (TBD)'],
    status: 'Planned',
    visibility: 'public',
    dateCreated: '2026-12-22',
    architectureNotes: [
      'Cloud-masking and coordinate-reference verification required before metric aggregation.',
      'Output summaries designed as GeoJSON layers for WDA map visualizations.',
    ],
    objectives: [
      'Explore reproducible land-cover metrics suitable for environmental journalism.',
    ],
    limitations: [
      'GPU training environment and open imagery ingestion scripts are not yet provisioned.',
    ],
    relatedSlugs: ['custom-image-classifier'],
  },
  {
    slug: 'browser-neural-network',
    name: 'Browser-Based Neural Network Sandbox',
    summary:
      'Zero-backend educational experiment for inspecting perceptrons, activation functions, and gradient descent directly in TypeScript and D3.js.',
    description:
      'A planned interactive teaching tool where readers can adjust learning rate, layer width, and synthetic dataset separability to watch decision boundaries evolve without leaving the browser.',
    category: 'Machine Learning',
    labSlug: 'machine-learning',
    technologies: ['TypeScript', 'JavaScript', 'TensorFlow.js (planned)', 'D3.js'],
    modelsUsed: ['Small MLP (planned)'],
    status: 'Experimental',
    visibility: 'public',
    dateCreated: '2026-12-22',
    architectureNotes: [
      'Runs fully client-side with deterministic seeded synthetic datasets.',
      'Zero external API calls required.',
    ],
    objectives: [
      'Make backpropagation and overfitting visually tangible through D3.js plots.',
    ],
    limitations: [
      'Interactive trainer widget queued for the next laboratory iteration.',
    ],
    relatedSlugs: ['snake-playing-ai'],
  },
  {
    slug: 'custom-image-classifier',
    name: 'Custom Transfer-Learning Image Classifier',
    summary:
      'Structured computer vision template for fine-tuning lightweight classification heads with full confusion-matrix error audits.',
    description:
      'Establishes a repeatable workflow from curated dataset split through augmentation, training-curve logging, confusion matrix review, and misclassified-sample inspection.',
    category: 'Computer Vision',
    labSlug: 'computer-vision',
    technologies: ['PyTorch', 'Torchvision', 'Keras (alternative)', 'D3.js Confusion Matrix'],
    modelsUsed: ['EfficientNet / MobileNet / ViT-Small (planned)'],
    status: 'Planned',
    visibility: 'public',
    dateCreated: '2026-12-22',
    architectureNotes: [
      'Enforces stratified train/validation/test splits with dataset checksums.',
    ],
    objectives: [
      'Document reproducible baseline training recipes for compact visual tasks.',
    ],
    limitations: [
      'Template documentation only; no trained checkpoint uploaded yet.',
    ],
    relatedSlugs: ['satellite-image-analysis'],
  },
  {
    slug: 'financial-doc-analyzer',
    name: 'AI-Powered Financial Document Analyzer',
    summary:
      'Private research track investigating table extraction, OCR robustness, and ratio verification across long-form financial PDFs.',
    description:
      'Combines OCR, layout-aware parsing, and deterministic arithmetic verification so that extracted totals are mathematically cross-checked against printed statements before entering any summary.',
    category: 'AI Finance',
    labSlug: 'ai-finance',
    technologies: ['Python', 'OCR Pipeline (planned)', 'JSON Schema Validation', 'Supabase Storage (planned)'],
    modelsUsed: ['Layout OCR + verifier LLM (planned)'],
    status: 'Planned',
    visibility: 'private',
    dateCreated: '2026-12-22',
    architectureNotes: [
      'Private research scope — will require authenticated access once backend launches.',
      'Deterministic Python checksums verify balance-sheet identities automatically.',
    ],
    objectives: [
      'Eliminate silent numerical hallucinations in automated statement parsing.',
    ],
    limitations: [
      'Marked private for developer roadmap visibility; no private documents or secrets stored in frontend.',
    ],
    relatedSlugs: ['ai-stock-research-assistant'],
  },
  {
    slug: 'prompt-eval-harness',
    name: 'Prompt Versioning & Regression Suite',
    summary:
      'Internal LLM Studio experiment tracking structured prompt changes against repeatable edge-case assertions.',
    description:
      'Moves prompt engineering from ad-hoc chat tweaking to version-controlled specifications tested against schema conformance, refusal behavior, and citation completeness.',
    category: 'LLM & Chatbots',
    labSlug: 'llm-studio',
    technologies: ['TypeScript', 'JSON Schema', 'Supabase PostgreSQL (planned)'],
    modelsUsed: ['Provider-agnostic'],
    status: 'In Development',
    visibility: 'public',
    dateCreated: '2026-12-22',
    architectureNotes: [
      'Separates system instructions, few-shot examples, and assertion rubrics into immutable revisions.',
    ],
    objectives: [
      'Prevent prompt regressions when upgrading underlying language models.',
    ],
    limitations: [
      'Evaluation runner backend will activate once model API adapters are connected.',
    ],
    isChatbotExperiment: true,
    experimentCategory: 'Model Evaluation',
  },
  {
    slug: 'local-ollama-notes-bot',
    name: 'Local Ollama Lab Notes Assistant',
    summary:
      'Privacy-focused local chatbot experiment designed to run fully offline over personal research markdown notes.',
    description:
      'Tests quantized open-weight models running locally through Ollama so private drafts and early hypotheses never leave the researcher’s machine.',
    category: 'LLM & Chatbots',
    labSlug: 'llm-studio',
    technologies: ['Ollama', 'Local Embeddings', 'Markdown Chunking'],
    modelsUsed: ['Local open-weight models (planned)'],
    status: 'Experimental',
    visibility: 'public',
    dateCreated: '2026-12-22',
    architectureNotes: [
      'Zero external network egress when paired with local embedding models.',
    ],
    objectives: [
      'Measure practical response speeds on consumer hardware.',
    ],
    limitations: [
      'Requires local Ollama daemon; not hosted on the public frontend.',
    ],
    isChatbotExperiment: true,
    experimentCategory: 'Local LLMs',
  },
];
