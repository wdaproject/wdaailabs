import type { ResearchArticle } from '@/lib/types';

export const ARTICLES: ResearchArticle[] = [
  {
    slug: 'designing-wda-ai-labs-architecture',
    title: 'Designing WDA AI Labs as a Research Platform, Not a Tool Directory',
    excerpt:
      'Why the fourth platform in the World Data Analysis ecosystem keeps its frontend backend-agnostic, its database isolated, and its claims strictly verified.',
    category: 'WDA Documentation',
    tags: ['Architecture', 'WDA Ecosystem', 'Next.js', 'Governance'],
    author: 'WDA AI Labs Editorial',
    role: 'System Architecture',
    publishedAt: '2026-12-22',
    readingTimeMinutes: 6,
    accent: 'blue',
    status: 'Published Note',
    featured: true,
    blocks: [
      {
        type: 'paragraph',
        content:
          'Most AI websites begin as a list of trending links or a thin chat wrapper over a single API key. WDA AI Labs is structured differently: it is the fourth independent platform in the World Data Analysis Project ecosystem, built to support multi-year experimentation across language models, classical machine learning, autonomous agents, computer vision, finance, and games.',
      },
      {
        type: 'heading',
        level: 2,
        content: 'Architectural Boundaries',
      },
      {
        type: 'list',
        items: [
          'Independent application boundary: its own Next.js frontend, backend service, and Supabase PostgreSQL database.',
          'Backend-agnostic contract: the frontend API client works cleanly with either Django REST Framework or Node.js/Express.',
          'Separable Python ML runtime: heavy PyTorch, TensorFlow, and statistical workloads never block web rendering.',
          'Single visualization standard: D3.js powers every chart component across the WDA ecosystem.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        content: 'Visual Continuity with Selective AI Accents',
      },
      {
        type: 'paragraph',
        content:
          'The core palette retains the WDA Earth triad — green (growth and nature), brown (land and engineering rigor), and blue (water, sky, and computation). Violet, cyan, and indigo are introduced sparingly to distinguish language, vision/agent, and deep-learning interfaces without drifting into generic neon templates.',
      },
      {
        type: 'callout',
        tone: 'method',
        title: 'Strict Honesty Standard',
        content:
          'No live model response is faked, and no illustrative D3 curve is presented as a completed training run. Every prototype UI and demonstration dataset carries an explicit label until backed by reproducible code and verified outputs.',
      },
    ],
    relatedSlugs: ['epistemic-discipline-for-data-agents', 'rag-evaluation-checklist'],
  },
  {
    slug: 'epistemic-discipline-for-data-agents',
    title: 'Epistemic Discipline for the Planned WDA Data Analysis Agent',
    excerpt:
      'How an autonomous research agent must separate verified findings, correlations, hypotheses, and causal claims before a human ever approves publication.',
    category: 'Research Report',
    tags: ['AI Agents', 'Data Integrity', 'Verification', 'Human-in-the-Loop'],
    author: 'WDA AI Labs Research',
    role: 'Agent Safety & Methods',
    publishedAt: '2026-12-20',
    readingTimeMinutes: 7,
    accent: 'cyan',
    status: 'Draft Architecture',
    featured: true,
    blocks: [
      {
        type: 'paragraph',
        content:
          'Fluency is easy for modern language models; statistical honesty is hard. Before writing a single autonomous loop for the WDA Data Analysis Agent, we defined six epistemic categories that every candidate finding must carry.',
      },
      {
        type: 'table',
        headers: ['Label', 'Meaning', 'Required Evidence'],
        rows: [
          ['Verified Finding', 'Directly computed and reproduced from a cited dataset', 'Script hash, source ID, checksum, human sign-off'],
          ['Preliminary Finding', 'Computed cleanly but awaiting cross-source check', 'Code output plus stated caveats'],
          ['Hypothesis', 'Testable question generated during exploration', 'Proposed test design and null assumption'],
          ['Correlation', 'Co-movement observed between variables', 'Effect size, sample size, p-value / CI'],
          ['Causal Claim', 'Directed cause-and-effect assertion', 'Explicit identification strategy; never inferred from correlation alone'],
          ['Uncertain Result', 'Sensitive to missing values, outliers, or model choice', 'Sensitivity breakdown and open questions'],
        ],
      },
      {
        type: 'heading',
        level: 2,
        content: 'Mandatory Human Approval Gate',
      },
      {
        type: 'paragraph',
        content:
          'The planned workflow always halts prior to publication. Findings are transmitted to a private owner channel along with raw calculations, provenance links, and limitations. Publication only proceeds after explicit human review.',
      },
    ],
    relatedSlugs: ['designing-wda-ai-labs-architecture', 'rag-evaluation-checklist'],
  },
  {
    slug: 'rag-evaluation-checklist',
    title: 'Evaluating Retrieval-Augmented Generation Beyond "Looks Good"',
    excerpt:
      'A practical guide separating retrieval recall, citation faithfulness, and abstention discipline before trusting a RAG assistant on research documents.',
    category: 'LLM Research',
    tags: ['RAG', 'LLM Studio', 'Evaluation', 'Embeddings'],
    author: 'WDA AI Labs Editorial',
    role: 'LLM Engineering',
    publishedAt: '2026-12-18',
    readingTimeMinutes: 5,
    accent: 'violet',
    status: 'Living Guide',
    featured: true,
    blocks: [
      {
        type: 'paragraph',
        content:
          'When a RAG chatbot gives a wrong answer, blaming the language model often hides the real culprit. Effective debugging evaluates retrieval and generation independently.',
      },
      {
        type: 'math',
        content: 'Recall@k = |Relevant_Docs ∩ Top_k_Retrieved| / |Relevant_Docs|',
      },
      {
        type: 'code',
        language: 'python',
        content: `# Planned evaluation contract (pseudo-schema)
def check_grounded_response(answer_claims, retrieved_chunks):
    unsupported = [c for c in answer_claims if not c.chunk_ids]
    missing_refs = [
        ref for c in answer_claims for ref in c.chunk_ids
        if ref not in retrieved_chunks
    ]
    return {
        "has_unsupported_claims": len(unsupported) > 0,
        "invalid_citations": missing_refs,
    }`,
      },
      {
        type: 'list',
        items: [
          'Test abstention: ask questions absent from the corpus and verify the model declines cleanly.',
          'Version chunking parameters alongside embedding model identifiers.',
          'Track exact prompt and model versions so comparisons remain fair.',
        ],
      },
    ],
    relatedSlugs: ['designing-wda-ai-labs-architecture', 'classical-baselines-before-deep-learning'],
  },
  {
    slug: 'classical-baselines-before-deep-learning',
    title: 'Always Start with a Classical Baseline Before Training a Neural Net',
    excerpt:
      'Why logistic regression, gradient-boosted trees, and disciplined temporal splits remain essential reference points in ML and AI Finance research.',
    category: 'Machine Learning',
    tags: ['Scikit-learn', 'Baselines', 'AI Finance', 'Methodology'],
    author: 'WDA AI Labs Editorial',
    role: 'ML Research',
    publishedAt: '2026-12-15',
    readingTimeMinutes: 5,
    accent: 'indigo',
    status: 'Living Guide',
    blocks: [
      {
        type: 'paragraph',
        content:
          'Deep learning excels on unstructured images, audio, and language, yet tabular datasets and economic time series routinely expose overfitting. Starting with a fast Scikit-learn baseline establishes whether additional model complexity genuinely pays for itself.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Preventing Temporal Leakage',
        content:
          'Never use random k-fold splits on ordered financial or macroeconomic time series. Always hold out future windows strictly after the training cutoff.',
      },
      {
        type: 'math',
        content: 'MAE = (1 / n) · Σ |y_i − ŷ_i|     |     Brier = (1 / n) · Σ (p_i − o_i)²',
      },
    ],
    relatedSlugs: ['rag-evaluation-checklist', 'dual-track-snake-ai-notes'],
  },
  {
    slug: 'dual-track-snake-ai-notes',
    title: 'Planning the Dual-Track Snake AI: Browser TensorFlow.js vs Python RL',
    excerpt:
      'Design notes for building one game environment that trains efficiently in Python while running interactively in the browser for WDA Web Programs.',
    category: 'Technical Experiment',
    tags: ['AI Games', 'Reinforcement Learning', 'TensorFlow.js', 'Python'],
    author: 'WDA AI Labs Editorial',
    role: 'Game AI Notes',
    publishedAt: '2026-12-12',
    readingTimeMinutes: 4,
    accent: 'green',
    status: 'Draft Architecture',
    blocks: [
      {
        type: 'paragraph',
        content:
          'The Snake AI project pairs two complementary implementations under one shared observation vector: a lightweight browser agent built with TypeScript and TensorFlow.js, and a headless Python trainer for longer DQN or PPO sweeps.',
      },
      {
        type: 'code',
        language: 'typescript',
        content: `// Shared 11-feature state sketch (danger, heading, food delta)
export interface SnakeObservation {
  dangerStraight: 0 | 1;
  dangerRight: 0 | 1;
  dangerLeft: 0 | 1;
  heading: [number, number, number, number]; // L, R, U, D one-hot
  foodDelta: [number, number, number, number]; // relative food flags
}`,
      },
    ],
    relatedSlugs: ['classical-baselines-before-deep-learning'],
  },
];
