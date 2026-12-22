import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Brain,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Eye,
  Gamepad2,
  Layers,
  LineChart,
  MessageSquareCode,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { NeuralNetworkDiagram } from '@/components/charts/NeuralNetworkDiagram';
import { TrainingCurvesChart } from '@/components/charts/TrainingCurvesChart';
import { NewsletterSignup } from '@/components/home/NewsletterSignup';
import { AccentPill, DemoBadge, SectionHeader, StatusBadge } from '@/components/ui/Primitives';
import { ProjectCard, PrototypeBanner } from '@/components/ui/ProjectCard';
import { ACCENT_TOKENS, BRAND, ECOSYSTEM_PLATFORMS } from '@/lib/constants/brand';
import { ARTICLES } from '@/lib/data/articles';
import { LABS, ML_FRAMEWORKS } from '@/lib/data/labs';
import { MODEL_CATALOG } from '@/lib/data/models';
import { PROJECTS } from '@/lib/data/projects';
import { formatIsoDateLabel } from '@/lib/utils/helpers';

const LAB_ICONS = {
  'llm-studio': MessageSquareCode,
  'generative-ai': Sparkles,
  'machine-learning': Brain,
  'ai-agents': Bot,
  'computer-vision': Eye,
  'ai-finance': LineChart,
  'ai-games': Gamepad2,
} as const;

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.visibility === 'public').slice(0, 6);
  const featuredArticles = ARTICLES.slice(0, 3);
  const featuredModels = MODEL_CATALOG.slice(0, 6);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section
        className="wda-lab-grid border-b py-12 sm:py-16 lg:py-20"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="wda-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <AccentPill label="WDA Ecosystem · Platform 04" accent="blue" />
              <DemoBadge label="Initial Lab Release" />
            </div>

            <h1
              className="font-editorial text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
              style={{ color: 'var(--ink)' }}
            >
              {BRAND.tagline}
            </h1>

            <p
              className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {BRAND.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/labs" className="wda-btn-primary">
                Explore AI Labs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/projects" className="wda-btn-secondary">
                Explore Projects
              </Link>
              <Link
                href="/ai-agents/data-analysis-agent"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold hover:underline"
                style={{ color: 'var(--ai-cyan-text)' }}
              >
                WDA Data Analysis Agent →
              </Link>
            </div>

            <dl className="mt-8 grid max-w-xl grid-cols-3 gap-4 border-t pt-5" style={{ borderColor: 'var(--border)' }}>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  AI Labs
                </dt>
                <dd className="font-editorial mt-0.5 text-2xl font-bold tabular-nums" style={{ color: 'var(--ink)' }}>
                  7
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  Planned Projects
                </dt>
                <dd className="font-editorial mt-0.5 text-2xl font-bold tabular-nums" style={{ color: 'var(--ink)' }}>
                  {PROJECTS.length}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  Chart Engine
                </dt>
                <dd className="font-editorial mt-0.5 text-2xl font-bold" style={{ color: 'var(--wda-green-text)' }}>
                  D3.js
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="wda-card p-4 sm:p-5" style={{ backgroundColor: 'var(--surface)' }}>
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-mono font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-secondary)' }}>
                  Interconnected Intelligence
                </span>
                <span className="font-mono text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
                  Interactive SVG
                </span>
              </div>
              <NeuralNetworkDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION */}
      <section className="wda-container py-12 sm:py-14">
        <PrototypeBanner
          title="Research-First Transparency"
          message={BRAND.prototypeNotice}
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em]" style={{ color: 'var(--wda-brown-text)' }}>
              About the Laboratory
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Built for understanding, experimenting, and verifying AI.
            </h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed sm:text-[0.95rem] lg:col-span-7" style={{ color: 'var(--ink-secondary)' }}>
            <p>
              WDA AI Labs is not a generic directory of AI tools or a single-model wrapper. It is an
              independent research and engineering laboratory designed to evolve over several years
              inside the <strong>World Data Analysis (WDA) Project</strong>.
            </p>
            <p>
              Its frontend stays decoupled from any single backend choice — ready to connect to
              either Python Django REST Framework or Node.js/Express with Supabase PostgreSQL — while
              isolating Python machine-learning services and enforcing strict source verification.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              icon: Layers,
              title: 'Independent Architecture',
              desc: 'Own frontend, planned backend API, and isolated Supabase PostgreSQL schema separate from other WDA platforms.',
              accent: 'blue' as const,
            },
            {
              icon: ShieldCheck,
              title: 'Accuracy Over Hype',
              desc: 'Distinguishes prototype UIs, illustrative D3 plots, preliminary hypotheses, and verified results transparently.',
              accent: 'green' as const,
            },
            {
              icon: Database,
              title: 'API & Secret Hygiene',
              desc: 'Zero provider secrets in browser bundles. Server-side proxy architecture prepared for commercial and local models.',
              accent: 'brown' as const,
            },
          ].map((item) => {
            const token = ACCENT_TOKENS[item.accent];
            const Icon = item.icon;
            return (
              <div key={item.title} className="wda-card p-5">
                <div
                  className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-md"
                  style={{ backgroundColor: token.soft, color: token.text }}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <h3 className="font-editorial text-base font-semibold" style={{ color: 'var(--ink)' }}>
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. FEATURED AI LABORATORIES */}
      <section className="border-y py-12 sm:py-14" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}>
        <div className="wda-container">
          <SectionHeader
            eyebrow="Laboratory Divisions"
            title="Seven specialized AI research labs"
            description="Each laboratory organizes its own experiments, methods, technology stack, and planned evaluation interfaces."
            action={
              <Link href="/labs" className="wda-btn-secondary">
                View All Labs &amp; Tracks
              </Link>
            }
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {LABS.map((lab) => {
              const Icon = LAB_ICONS[lab.slug];
              const token = ACCENT_TOKENS[lab.accent];
              return (
                <Link
                  key={lab.slug}
                  href={lab.href}
                  className="wda-card-interactive flex h-full flex-col p-5"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md"
                      style={{ backgroundColor: token.soft, color: token.text }}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span
                      className="rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--surface-inset)',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {lab.status}
                    </span>
                  </div>
                  <h3 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                    {lab.shortName}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {lab.tagline}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs font-semibold" style={{ color: token.text }}>
                    <span>Open laboratory</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. LLM & 5. GENERATIVE AI HIGHLIGHTS */}
      <section className="wda-container py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* LLM Experimentation */}
          <div className="wda-card flex flex-col p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <AccentPill label="LLM Studio" accent="violet" />
              <DemoBadge label="Prototype Workbench" />
            </div>
            <h2 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
              LLM experimentation &amp; chatbot architecture
            </h2>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Explore 14 structured categories spanning prompt engineering, RAG, embeddings,
              pgvector retrieval, local Ollama models, function calling, and evaluation harnesses.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {['Prompt Engineering', 'RAG', 'Embeddings', 'Fine-tuning', 'Local LLMs', 'Model Eval', 'Tool Calling'].map((tag) => (
                <span
                  key={tag}
                  className="rounded border px-2 py-0.5 text-[11px]"
                  style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)', backgroundColor: 'var(--surface-inset)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 pt-2">
              <Link href="/llm-studio" className="wda-btn-primary">
                Open LLM Studio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Generative AI */}
          <div className="wda-card flex flex-col p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <AccentPill label="Generative AI" accent="violet" />
              <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                5 Modalities
              </span>
            </div>
            <h2 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
              Image, video, audio, coding &amp; multimodal AI
            </h2>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Organized research catalog tracking diffusion pipelines, speech-to-text, code review
              assistants, and vision-language reasoning models as dedicated lab tracks.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
              {[
                { label: 'Image Gen', sub: 'Diffusion & editing' },
                { label: 'Video AI', sub: 'Synthesis & summary' },
                { label: 'Audio AI', sub: 'TTS, ASR & music' },
                { label: 'Coding AI', sub: 'Review & debug' },
                { label: 'Multimodal', sub: 'Vision & audio LLMs' },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded border px-2.5 py-2"
                  style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface-inset)' }}
                >
                  <span className="block font-semibold" style={{ color: 'var(--ink)' }}>{m.label}</span>
                  <span style={{ color: 'var(--ink-muted)' }}>{m.sub}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-2">
              <Link href="/generative-ai" className="wda-btn-secondary">
                Explore Generative AI Lab
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MACHINE LEARNING & DEEP LEARNING */}
      <section className="border-y py-12 sm:py-14" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}>
        <div className="wda-container grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeader
              accent="indigo"
              eyebrow="Machine Learning & Deep Learning"
              title="Diagnostic visualizations powered exclusively by D3.js"
              description="Reusable training-curve, confusion-matrix, feature-importance, and distribution templates ready to consume real PyTorch, TensorFlow, Keras, and Scikit-learn logs."
            />
            <div className="mb-6 flex flex-wrap gap-2">
              {ML_FRAMEWORKS.map((fw) => (
                <AccentPill key={fw.name} label={fw.name} accent={fw.accent} />
              ))}
            </div>
            <Link href="/machine-learning" className="wda-btn-secondary">
              Explore ML Laboratory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <TrainingCurvesChart defaultMetric="loss" />
          </div>
        </div>
      </section>

      {/* 7. AI AGENTS & 11. FUTURE WDA DATA ANALYSIS AGENT SHOWCASE */}
      <section className="wda-container py-12 sm:py-14">
        <div
          className="wda-card overflow-hidden"
          style={{ borderColor: 'var(--ai-cyan)' }}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3 text-xs"
            style={{
              backgroundColor: 'var(--ai-cyan-soft)',
              borderColor: 'var(--border)',
              color: 'var(--ai-cyan-text)',
            }}
          >
            <span className="inline-flex items-center gap-2 font-mono font-semibold uppercase tracking-wider">
              <Bot className="h-4 w-4" aria-hidden="true" />
              Flagship Planned Product · Showcase Only
            </span>
            <span className="wda-demo-pill">Not Built Yet</span>
          </div>

          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-editorial text-2xl font-bold sm:text-3xl" style={{ color: 'var(--ink)' }}>
                WDA Data Analysis Agent
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed sm:text-[0.95rem]" style={{ color: 'var(--ink-secondary)' }}>
                Our planned flagship autonomous research agent will navigate the WDA datasets
                repository, inspect CSV/JSON metadata, execute reproducible Python analyses, check
                calculations, tag evidence strength, and wait for human approval before anything is
                published.
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2" style={{ color: 'var(--ink-secondary)' }}>
                {[
                  'Dataset discovery & schema reading',
                  'Reproducible Python statistics & charts',
                  'Source provenance & calculation checks',
                  'Verified vs. hypothesis classification',
                  'Private owner DM review queue',
                  'Mandatory human approval gate',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--wda-green)' }} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/ai-agents/data-analysis-agent" className="wda-btn-primary">
                  View Full Architecture
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/ai-agents" className="wda-btn-secondary">
                  Explore AI Agents Lab
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="rounded-lg border p-4"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-inset)' }}
              >
                <p className="mb-3 font-mono text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  Epistemic Integrity Taxonomy
                </p>
                <div className="space-y-2 text-xs">
                  {[
                    { tag: 'Verified Finding', note: 'Reproduced & human-signed', accent: 'green' as const },
                    { tag: 'Preliminary Finding', note: 'Computed, awaiting cross-check', accent: 'blue' as const },
                    { tag: 'Hypothesis', note: 'Testable candidate idea', accent: 'indigo' as const },
                    { tag: 'Correlation', note: 'Observed co-movement only', accent: 'violet' as const },
                    { tag: 'Causal Claim', note: 'Requires formal identification', accent: 'brown' as const },
                    { tag: 'Uncertain Result', note: 'Sensitive to missing/outlier data', accent: 'cyan' as const },
                  ].map((row) => (
                    <div
                      key={row.tag}
                      className="flex items-center justify-between gap-2 rounded border px-3 py-2"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                    >
                      <AccentPill label={row.tag} accent={row.accent} />
                      <span className="text-right" style={{ color: 'var(--ink-muted)' }}>
                        {row.note}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FEATURED AI PROJECTS */}
      <section className="border-y py-12 sm:py-14" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}>
        <div className="wda-container">
          <SectionHeader
            eyebrow="Project Roadmap"
            title="Featured AI research projects"
            description="Public roadmap entries documenting objectives, intended stacks, status, and known limitations."
            action={
              <Link href="/projects" className="wda-btn-secondary">
                Browse All {PROJECTS.length} Projects
              </Link>
            }
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. RESEARCH & BLOG */}
      <section className="wda-container py-12 sm:py-14">
        <SectionHeader
          accent="brown"
          eyebrow="Research & Technical Notes"
          title="Latest from the laboratory notebook"
          description="Architectural decisions, evaluation checklists, and foundational guides supporting long-term AI research."
          action={
            <Link href="/research" className="wda-btn-secondary">
              View All Articles
            </Link>
          }
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredArticles.map((article) => (
            <article key={article.slug} className="wda-card-interactive flex h-full flex-col p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <AccentPill label={article.category} accent={article.accent} />
                <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                  {article.readingTimeMinutes} min read
                </span>
              </div>
              <h3 className="font-editorial text-lg font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                <Link href={`/research/${article.slug}`} className="hover:underline">
                  {article.title}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {article.excerpt}
              </p>
              <div
                className="mt-4 flex items-center justify-between border-t pt-3 text-xs"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
              >
                <span className="tabular-nums">{formatIsoDateLabel(article.publishedAt)}</span>
                <Link href={`/research/${article.slug}`} className="font-semibold hover:underline" style={{ color: 'var(--wda-blue-text)' }}>
                  Read note →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10. FEATURED MODELS & FRAMEWORKS */}
      <section className="border-y py-12 sm:py-14" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}>
        <div className="wda-container">
          <SectionHeader
            accent="violet"
            eyebrow="Models & Infrastructure"
            title="Models catalogue & target frameworks"
            description="Clear separation between third-party foundation models and future models planned by WDA AI Labs."
            action={
              <Link href="/models" className="wda-btn-secondary">
                Open Models Catalogue
              </Link>
            }
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredModels.map((model) => (
              <div key={model.id} className="wda-card flex flex-col p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                    {model.category === 'Coding Models' ? (
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {model.category}
                  </span>
                  <span className="wda-demo-pill">{model.origin === 'Third-Party' ? 'Third-Party' : 'WDA'}</span>
                </div>
                <h3 className="font-editorial text-base font-semibold" style={{ color: 'var(--ink)' }}>
                  {model.name}
                </h3>
                <p className="mt-1 flex-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {model.notes}
                </p>
                <div className="mt-3 flex items-center justify-between text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  <span>{model.provider}</span>
                  <StatusBadge status={model.integrationStatus === 'Not Started' ? 'Planned' : 'Researching'} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. WDA ECOSYSTEM INTEGRATION */}
      <section className="wda-container py-12 sm:py-14">
        <SectionHeader
          accent="green"
          eyebrow="WDA Ecosystem"
          title="One shared visual identity, five independent platforms"
          description="WDA AI Labs shares design tokens and analytical standards across the ecosystem while keeping its own application database."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ECOSYSTEM_PLATFORMS.map((platform) => {
            const token = ACCENT_TOKENS[platform.accent];
            return (
              <div
                key={platform.name}
                className="wda-card flex flex-col p-4"
                style={{
                  borderColor: platform.current ? token.color : 'var(--border)',
                  backgroundColor: platform.current ? token.soft : 'var(--surface)',
                }}
              >
                <span className="font-mono text-[11px] font-bold" style={{ color: token.text }}>
                  {platform.index}
                </span>
                <h3 className="font-editorial mt-1 text-base font-semibold" style={{ color: 'var(--ink)' }}>
                  {platform.name}
                </h3>
                <p className="text-[11px] font-medium" style={{ color: token.text }}>
                  {platform.role}
                </p>
                <p className="mt-2 flex-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {platform.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 13. RESEARCH UPDATES */}
      <section className="wda-container pb-4">
        <NewsletterSignup />
      </section>
    </div>
  );
}
