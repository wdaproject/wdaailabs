import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Bot, CheckCircle2, ShieldAlert } from 'lucide-react';
import { AccentPill, DemoBadge, PageHeader, SectionHeader } from '@/components/ui/Primitives';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { PROJECTS } from '@/lib/data/projects';

export const metadata: Metadata = {
  title: 'AI Agents Laboratory',
  description:
    'Autonomous agent architectures, multi-agent systems, tool calling, memory, evaluation, and the flagship WDA Data Analysis Agent showcase.',
};

const AGENT_CATEGORIES = [
  { name: 'Research Agents', desc: 'Iterative literature synthesis, cross-checking sources, and structured note drafting.' },
  { name: 'Coding Agents', desc: 'Bounded repository inspection, targeted diffs, test execution, and review checklists.' },
  { name: 'Data Analysis Agents', desc: 'Schema discovery, reproducible Python statistics, provenance checks, and verification.' },
  { name: 'Browser Agents', desc: 'Controlled web workflows with strict origin allowlists and human confirmation gates.' },
  { name: 'File-Processing Agents', desc: 'Batch parsing of CSV, JSON, Markdown, and PDFs with validation checksums.' },
  { name: 'Multi-Agent Systems', desc: 'Role-separated planner, executor, and independent critic/verifier topologies.' },
  { name: 'Autonomous Workflows', desc: 'Explicit state machines with stopping budgets, retries, and audit logs.' },
  { name: 'AI Memory', desc: 'Scoped working state and user-approved persistent notes.' },
  { name: 'Tool-Calling Systems', desc: 'Typed JSON schemas, argument sanitization, and read-only defaults.' },
  { name: 'Agent Evaluation', desc: 'Task-completion suites, citation checks, hallucination audits, and cost tracking.' },
];

export default function AIAgentsPage() {
  const agentProjects = PROJECTS.filter((p) => p.labSlug === 'ai-agents');

  return (
    <div>
      <PageHeader
        eyebrow="AI Laboratory · Autonomous & Tool-Using Systems"
        title="AI Agents Laboratory"
        description="Designing bounded, auditable, verification-first AI agents — anchored by our future flagship product, the WDA Data Analysis Agent."
        accent="cyan"
        badge="Architecture Ready"
        breadcrumbs={[{ label: 'AI Labs', href: '/labs' }, { label: 'AI Agents' }]}
        actions={
          <Link href="/ai-agents/data-analysis-agent" className="wda-btn-primary">
            Open Flagship Agent Showcase
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {/* Flagship Banner */}
      <section className="wda-container py-10">
        <div className="wda-card overflow-hidden" style={{ borderColor: 'var(--ai-cyan)' }}>
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3 text-xs"
            style={{ backgroundColor: 'var(--ai-cyan-soft)', borderColor: 'var(--border)', color: 'var(--ai-cyan-text)' }}
          >
            <span className="inline-flex items-center gap-2 font-mono font-semibold uppercase tracking-wider">
              <Bot className="h-4 w-4" aria-hidden="true" />
              Flagship Planned Product
            </span>
            <DemoBadge label="Showcase Only · Not Built Yet" />
          </div>
          <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 className="font-editorial text-2xl font-bold sm:text-3xl" style={{ color: 'var(--ink)' }}>
                WDA Data Analysis Agent
              </h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                A verification-first autonomous analyst designed to explore WDA datasets, execute
                reproducible Python calculations, preserve provenance, distinguish facts from
                hypotheses, and send candidate insights to the owner for human approval prior to
                publication.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" style={{ color: 'var(--wda-green)' }} aria-hidden="true" />
                  15 Defined Responsibilities
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldAlert className="h-3.5 w-3.5" style={{ color: 'var(--wda-brown)' }} aria-hidden="true" />
                  6 Epistemic Evidence Labels
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" style={{ color: 'var(--wda-blue)' }} aria-hidden="true" />
                  Mandatory Human Approval Gate
                </span>
              </div>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Link href="/ai-agents/data-analysis-agent" className="wda-btn-primary">
                Inspect Full Specification
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Agent Domains */}
      <section className="border-y py-12" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}>
        <div className="wda-container">
          <SectionHeader
            accent="cyan"
            eyebrow="Agent Taxonomy"
            title="Core agent research areas"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {AGENT_CATEGORIES.map((cat) => (
              <div key={cat.name} className="wda-card p-4">
                <AccentPill label="Research Track" accent="cyan" />
                <h3 className="font-editorial mt-2 text-base font-semibold" style={{ color: 'var(--ink)' }}>
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {cat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wda-container py-12">
        <SectionHeader accent="cyan" eyebrow="Roadmap" title="Agent projects" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {agentProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
