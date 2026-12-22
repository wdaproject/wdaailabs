import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, FileCheck2, Lock, ShieldCheck, UserCheck } from 'lucide-react';
import { MetricComparisonChart } from '@/components/charts/MetricComparisonChart';
import { AccentPill, PageHeader, SectionHeader } from '@/components/ui/Primitives';
import { PrototypeBanner } from '@/components/ui/ProjectCard';

export const metadata: Metadata = {
  title: 'WDA Data Analysis Agent — Product Showcase',
  description:
    'Product showcase and information architecture for the future flagship WDA Data Analysis Agent. Accuracy is the highest priority.',
};

const RESPONSIBILITIES = [
  'Navigating the WDA datasets repository',
  'Discovering relevant datasets automatically',
  'Understanding CSV and JSON structures and schemas',
  'Reading dataset metadata, dictionaries, and documentation',
  'Performing reproducible statistical analyses',
  'Identifying candidate trends, patterns, and anomalies',
  'Generating Python analysis scripts and visualizations',
  'Identifying potentially interesting variable relationships',
  'Producing evidence-backed candidate data insights',
  'Cross-checking calculation accuracy independently',
  'Recording complete dataset provenance and source IDs',
  'Preparing structured, concise research summaries',
  'Sending findings to the owner’s private DM or approved channel',
  'Waiting for explicit human verification before next steps',
  'Preparing approved findings for editorial publication',
];

const EPISTEMIC_LABELS = [
  {
    label: 'Verified Finding',
    accent: 'green' as const,
    rule: 'Exact calculation reproduced from cited dataset, verified by independent script check, and approved by a human reviewer.',
  },
  {
    label: 'Preliminary Finding',
    accent: 'blue' as const,
    rule: 'Initial clean computation completed, awaiting cross-source validation or edge-case audit.',
  },
  {
    label: 'Hypothesis',
    accent: 'indigo' as const,
    rule: 'Testable question proposed for further study — never worded as an established conclusion.',
  },
  {
    label: 'Correlation',
    accent: 'violet' as const,
    rule: 'Statistical co-movement observed between variables, with sample size and uncertainty explicitly reported.',
  },
  {
    label: 'Causal Claim',
    accent: 'brown' as const,
    rule: 'Cause-and-effect claim. Strictly forbidden from correlation alone; requires explicit identification design.',
  },
  {
    label: 'Uncertain Result',
    accent: 'cyan' as const,
    rule: 'Results sensitive to missing data, outliers, definitions, or modeling choices — clearly flagged.',
  },
];

const WORKFLOW_STAGES = [
  {
    step: '01',
    icon: FileCheck2,
    title: 'Discover & Read Metadata',
    detail: 'Inspect read-only WDA dataset manifests, CSV/JSON headers, and provenance documentation.',
  },
  {
    step: '02',
    icon: ShieldCheck,
    title: 'Analyze & Cross-Check',
    detail: 'Execute isolated Python scripts, log seeds and hashes, and independently verify totals and stats.',
  },
  {
    step: '03',
    icon: Lock,
    title: 'Private Owner Delivery',
    detail: 'Send evidence packet (code, citations, epistemic tags, caveats) to private owner DM/notification channel.',
  },
  {
    step: '04',
    icon: UserCheck,
    title: 'Human Verification Gate',
    detail: 'Workflow halts until a human reviews calculations and approves, revises, or rejects publication.',
  },
];

export default function DataAnalysisAgentPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Flagship Future Product · Information Architecture"
        title="WDA Data Analysis Agent"
        description="The planned signature product of WDA AI Labs: an evidence-driven research agent built around reproducible Python analysis, strict epistemic labelling, provenance tracking, and mandatory human approval."
        accent="cyan"
        badge="Showcase Only — Not Built Yet"
        breadcrumbs={[
          { label: 'AI Labs', href: '/labs' },
          { label: 'AI Agents', href: '/ai-agents' },
          { label: 'WDA Data Analysis Agent' },
        ]}
        actions={
          <Link href="/ai-agents" className="wda-btn-secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to AI Agents Lab
          </Link>
        }
      />

      <section className="wda-container py-10 space-y-10">
        <PrototypeBanner
          title="Scope Notice"
          message="Today's deployment presents only the product showcase and information architecture for the WDA Data Analysis Agent. No autonomous execution loop, dataset scanner, or private notification webhook has been built yet."
        />

        {/* Core Principle Callout */}
        <div
          className="wda-card border-l-4 p-6"
          style={{ borderLeftColor: 'var(--wda-green)', backgroundColor: 'var(--surface)' }}
        >
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--wda-green-text)' }}>
            Non-Negotiable Principle
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-bold" style={{ color: 'var(--ink)' }}>
            Accuracy is the highest priority.
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            The agent must never present an unverified observation as an established fact. Every
            proposed insight must carry supporting evidence, exact source references, methodology,
            reproducible calculations, and explicit caveats — and human sign-off is strictly
            required before publication.
          </p>
        </div>

        {/* 4-Stage Pipeline */}
        <div>
          <SectionHeader
            accent="cyan"
            eyebrow="Approval Workflow"
            title="Human-in-the-loop execution architecture"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <div key={stage.step} className="wda-card flex flex-col p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs font-bold" style={{ color: 'var(--ai-cyan-text)' }}>
                      STAGE {stage.step}
                    </span>
                    <Icon className="h-4.5 w-4.5" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
                  </div>
                  <h3 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {stage.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 15 Intended Responsibilities */}
        <div>
          <SectionHeader
            accent="blue"
            eyebrow="Functional Scope"
            title="15 intended agent responsibilities"
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {RESPONSIBILITIES.map((item, idx) => (
              <div key={item} className="wda-card flex items-start gap-3 p-4">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded font-mono text-[11px] font-bold"
                  style={{ backgroundColor: 'var(--wda-blue-soft)', color: 'var(--wda-blue-text)' }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-sm leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Epistemic Taxonomy + Design Rubric Chart */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-3">
            <SectionHeader
              accent="green"
              eyebrow="Evidence Classification"
              title="Mandatory epistemic distinctions"
              description="Every claim surfaced by the agent must declare exactly how strong its supporting evidence is."
            />
            {EPISTEMIC_LABELS.map((item) => (
              <div key={item.label} className="wda-card flex flex-col gap-1.5 p-4 sm:flex-row sm:items-start sm:gap-4">
                <div className="sm:w-44 shrink-0">
                  <AccentPill label={item.label} accent={item.accent} />
                </div>
                <p className="text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {item.rule}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <MetricComparisonChart />
            <div className="wda-card p-5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              <h3 className="font-editorial text-base font-semibold" style={{ color: 'var(--ink)' }}>
                Required Evidence Packet Fields
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm">
                {[
                  'Dataset identifier, version & checksum',
                  'Exact source URL / attribution record',
                  'Methodology & statistical assumptions',
                  'Reproducible Python script & seed',
                  'Sensitivity notes & known missing values',
                  'Human reviewer approval timestamp',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--wda-green)' }} aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
