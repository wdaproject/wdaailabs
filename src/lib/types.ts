/**
 * Core TypeScript domain types for WDA AI Labs.
 * Designed to mirror the planned Supabase PostgreSQL schema and remain
 * backend-agnostic (compatible with Django REST Framework or Node/Express).
 */

export type BrandAccent = 'green' | 'brown' | 'blue' | 'violet' | 'cyan' | 'indigo';

export type ProjectStatus =
  | 'Planned'
  | 'Researching'
  | 'In Development'
  | 'Experimental'
  | 'Completed'
  | 'Published';

export type Visibility = 'public' | 'private';

export type DataLabel = 'demonstration' | 'illustrative' | 'prototype' | 'planned' | 'reference';

export type LabSlug =
  | 'llm-studio'
  | 'generative-ai'
  | 'machine-learning'
  | 'ai-agents'
  | 'computer-vision'
  | 'ai-finance'
  | 'ai-games';

export interface LabDefinition {
  slug: LabSlug;
  href: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  accent: BrandAccent;
  status: 'Active Structure' | 'Prototype UI' | 'Architecture Ready';
  focusAreas: string[];
  plannedStack: string[];
  experimentCount: number;
}

export interface ResearchTrack {
  id: string;
  title: string;
  description: string;
  tags: string[];
  accent: BrandAccent;
  status: ProjectStatus;
}

export interface AIProject {
  slug: string;
  name: string;
  summary: string;
  description: string;
  category:
    | 'LLM & Chatbots'
    | 'AI Agents'
    | 'Generative AI'
    | 'Machine Learning'
    | 'Computer Vision'
    | 'AI Finance'
    | 'AI Games'
    | 'Platform Infrastructure';
  labSlug: LabSlug | 'platform';
  technologies: string[];
  modelsUsed: string[];
  status: ProjectStatus;
  visibility: Visibility;
  dateCreated: string;
  githubUrl?: string;
  demoUrl?: string;
  architectureNotes: string[];
  objectives: string[];
  limitations: string[];
  relatedSlugs?: string[];
  isFlagship?: boolean;
  isChatbotExperiment?: boolean;
  experimentCategory?: string;
}

export interface ArticleBlock {
  type: 'heading' | 'paragraph' | 'list' | 'code' | 'math' | 'table' | 'callout';
  content?: string;
  level?: 2 | 3;
  language?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
  tone?: 'info' | 'warning' | 'method';
  title?: string;
}

export interface ResearchArticle {
  slug: string;
  title: string;
  excerpt: string;
  category:
    | 'AI Tutorial'
    | 'LLM Research'
    | 'Machine Learning'
    | 'Deep Learning'
    | 'Model Comparison'
    | 'Technical Experiment'
    | 'Research Report'
    | 'WDA Documentation';
  tags: string[];
  author: string;
  role: string;
  publishedAt: string;
  readingTimeMinutes: number;
  accent: BrandAccent;
  status: 'Published Note' | 'Draft Architecture' | 'Living Guide';
  featured?: boolean;
  blocks: ArticleBlock[];
  relatedSlugs?: string[];
}

export type ModelCategory =
  | 'Large Language Models'
  | 'Coding Models'
  | 'Image Generation'
  | 'Video Generation'
  | 'Audio Models'
  | 'Computer Vision'
  | 'Embedding Models'
  | 'Classical ML';

export type ModelOrigin = 'Third-Party' | 'WDA AI Labs (Planned)';

export interface ModelCatalogEntry {
  id: string;
  name: string;
  provider: string;
  category: ModelCategory;
  origin: ModelOrigin;
  licenseType: 'Open Weights' | 'Commercial API' | 'Open Source' | 'Internal (Planned)';
  contextOrSpecs: string;
  capabilities: string[];
  integrationStatus: 'Planned Adapter' | 'Local Target (Ollama)' | 'Research Reference' | 'Not Started';
  notes: string;
}

export interface ResourceEntry {
  id: string;
  title: string;
  category:
    | 'AI Frameworks'
    | 'Model Providers'
    | 'Research Papers'
    | 'Documentation'
    | 'Datasets'
    | 'Development Tools'
    | 'Open-Source Projects'
    | 'Learning Resources';
  description: string;
  url: string;
  licenseOrAccess: string;
  tags: string[];
}

export interface SearchDocument {
  id: string;
  type: 'Lab' | 'Project' | 'Article' | 'Model' | 'Resource';
  title: string;
  subtitle: string;
  href: string;
  keywords: string[];
  badge?: string;
}

/* Future Database Schema Preview Interfaces (Supabase PostgreSQL) */
export interface PlannedDatasetMeta {
  id: string;
  slug: string;
  sourcePlatform: 'datastatviz' | 'wdafinance' | 'external' | 'synthetic';
  format: 'CSV' | 'JSON' | 'Parquet';
  provenanceVerified: boolean;
  schemaSummary: string;
}

export interface PlannedExperimentRecord {
  id: string;
  projectSlug: string;
  modelName: string;
  hypothesis: string;
  verificationState: 'Verified' | 'Preliminary' | 'Hypothesis' | 'Uncertain';
  reproducible: boolean;
  createdAt: string;
}
