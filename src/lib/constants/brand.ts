import type { BrandAccent, ProjectStatus } from '@/lib/types';

export const BRAND = {
  name: 'WDA AI Labs',
  shortName: 'wdaailabs',
  parentName: 'World Data Analysis Project',
  acronym: 'WDA',
  tagline: 'Explore Intelligence. Build the Future.',
  subtitle:
    'An artificial intelligence research and development laboratory for exploring language models, building intelligent systems, experimenting with machine learning and discovering new possibilities in AI.',
  prototypeNotice:
    'Initial Platform Release: This deployment establishes the WDA AI Labs website, information architecture, and interface prototypes. Live model APIs, training pipelines, authentication, and the Supabase PostgreSQL backend are planned for subsequent phases.',
  illustrativeChartNotice:
    'Illustrative Demonstration Data — visual layout preview only. Not a completed training run or verified benchmark result.',
} as const;

export const ECOSYSTEM_PLATFORMS = [
  {
    index: '01',
    name: 'DataStatViz',
    role: 'Flagship Platform',
    description:
      'Global data journalism, interactive dashboards, country profiles, and research datasets.',
    url: 'https://datastatviz.org',
    accent: 'green' as BrandAccent,
    current: false,
  },
  {
    index: '02',
    name: 'WDA Charts Database',
    role: 'Visualization Library',
    description:
      'Dedicated repository of reusable D3.js charts, statistical graphics, and visual templates.',
    url: 'https://charts.datastatviz.org',
    accent: 'brown' as BrandAccent,
    current: false,
  },
  {
    index: '03',
    name: 'WDA Finance',
    role: 'Financial Intelligence',
    description:
      'Markets, equities, digital assets, quantitative tools, calculators, and financial education.',
    url: 'https://finance.datastatviz.org',
    accent: 'blue' as BrandAccent,
    current: false,
  },
  {
    index: '04',
    name: 'WDA AI Labs',
    role: 'AI Research & R&D',
    description:
      'Artificial intelligence experimentation, LLM systems, ML research, autonomous agents, and future WDA AI products.',
    url: '/',
    accent: 'violet' as BrandAccent,
    current: true,
  },
  {
    index: '05',
    name: 'WDA Web Programs',
    role: 'Interactive Applications',
    description:
      'Games, calculators, clocks, and browser-based programs — future host for interactive AI game demos.',
    url: 'https://programs.datastatviz.org',
    accent: 'cyan' as BrandAccent,
    current: false,
  },
] as const;

export const ACCENT_TOKENS: Record<
  BrandAccent,
  { color: string; soft: string; text: string; label: string }
> = {
  green: {
    color: 'var(--wda-green)',
    soft: 'var(--wda-green-soft)',
    text: 'var(--wda-green-text)',
    label: 'Growth & Nature',
  },
  brown: {
    color: 'var(--wda-brown)',
    soft: 'var(--wda-brown-soft)',
    text: 'var(--wda-brown-text)',
    label: 'Land & Engineering',
  },
  blue: {
    color: 'var(--wda-blue)',
    soft: 'var(--wda-blue-soft)',
    text: 'var(--wda-blue-text)',
    label: 'Data & Computation',
  },
  violet: {
    color: 'var(--ai-violet)',
    soft: 'var(--ai-violet-soft)',
    text: 'var(--ai-violet-text)',
    label: 'Language & GenAI',
  },
  cyan: {
    color: 'var(--ai-cyan)',
    soft: 'var(--ai-cyan-soft)',
    text: 'var(--ai-cyan-text)',
    label: 'Agents & Vision',
  },
  indigo: {
    color: 'var(--ai-indigo)',
    soft: 'var(--ai-indigo-soft)',
    text: 'var(--ai-indigo-text)',
    label: 'Deep Learning',
  },
};

export const STATUS_STYLES: Record<ProjectStatus, { bg: string; text: string; border: string }> = {
  Planned: {
    bg: 'var(--bg-subtle)',
    text: 'var(--ink-secondary)',
    border: 'var(--border-strong)',
  },
  Researching: {
    bg: 'var(--ai-indigo-soft)',
    text: 'var(--ai-indigo-text)',
    border: 'var(--ai-indigo)',
  },
  'In Development': {
    bg: 'var(--wda-blue-soft)',
    text: 'var(--wda-blue-text)',
    border: 'var(--wda-blue)',
  },
  Experimental: {
    bg: 'var(--ai-violet-soft)',
    text: 'var(--ai-violet-text)',
    border: 'var(--ai-violet)',
  },
  Completed: {
    bg: 'var(--wda-green-soft)',
    text: 'var(--wda-green-text)',
    border: 'var(--wda-green)',
  },
  Published: {
    bg: 'var(--wda-green-soft)',
    text: 'var(--wda-green-text)',
    border: 'var(--wda-green)',
  },
};

export const PRIMARY_NAV = [
  { href: '/', label: 'Home' },
  { href: '/labs', label: 'AI Labs', dropdown: 'labs' as const },
  { href: '/research', label: 'Research & Blog' },
  { href: '/projects', label: 'Projects' },
  { href: '/models', label: 'Models' },
  { href: '/resources', label: 'Resources' },
  { href: '/about', label: 'About' },
] as const;

export const LAB_NAV_LINKS = [
  { href: '/labs', label: 'All AI Labs', desc: 'Overview of all 7 active laboratory divisions', accent: 'blue' as BrandAccent },
  { href: '/llm-studio', label: 'LLM Studio', desc: 'Chatbots, RAG, prompt engineering & playground UI', accent: 'violet' as BrandAccent },
  { href: '/generative-ai', label: 'Generative AI', desc: 'Image, video, audio, coding & multimodal AI', accent: 'violet' as BrandAccent },
  { href: '/machine-learning', label: 'Machine Learning', desc: 'Classical ML, deep learning, RL & D3 curves', accent: 'indigo' as BrandAccent },
  { href: '/ai-agents', label: 'AI Agents', desc: 'Autonomous workflows & WDA Data Analysis Agent', accent: 'cyan' as BrandAccent },
  { href: '/computer-vision', label: 'Computer Vision', desc: 'Detection, segmentation, OCR & satellite AI', accent: 'cyan' as BrandAccent },
  { href: '/ai-finance', label: 'AI Finance', desc: 'Research links with WDA Finance (educational)', accent: 'brown' as BrandAccent },
  { href: '/ai-games', label: 'AI Games', desc: 'Snake AI, search algorithms & RL environments', accent: 'green' as BrandAccent },
] as const;

export const ALL_MOBILE_NAV = [
  { href: '/', label: 'Home' },
  { href: '/labs', label: 'AI Labs Overview' },
  { href: '/llm-studio', label: 'LLM Studio' },
  { href: '/generative-ai', label: 'Generative AI' },
  { href: '/machine-learning', label: 'Machine Learning' },
  { href: '/ai-agents', label: 'AI Agents' },
  { href: '/ai-agents/data-analysis-agent', label: 'Data Analysis Agent' },
  { href: '/computer-vision', label: 'Computer Vision' },
  { href: '/ai-finance', label: 'AI Finance' },
  { href: '/ai-games', label: 'AI Games' },
  { href: '/research', label: 'Research & Blog' },
  { href: '/projects', label: 'Projects' },
  { href: '/models', label: 'Models' },
  { href: '/resources', label: 'Resources' },
  { href: '/dashboard', label: 'Developer Dashboard' },
  { href: '/about', label: 'About' },
] as const;
