import type { Metadata } from 'next';
import { ExternalLink, ShieldAlert } from 'lucide-react';
import { TimeSeriesForecastChart } from '@/components/charts/TimeSeriesForecastChart';
import { AccentPill, PageHeader, SectionHeader } from '@/components/ui/Primitives';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { PROJECTS } from '@/lib/data/projects';

export const metadata: Metadata = {
  title: 'AI Finance Laboratory',
  description:
    'Educational AI finance research connecting WDA AI Labs with WDA Finance — sentiment analysis, anomaly detection, credit risk, and forecasting caveats.',
};

const FINANCE_TOPICS = [
  'Stock prediction research',
  'Cryptocurrency prediction research',
  'Financial sentiment analysis',
  'Financial news classification',
  'Fraud detection',
  'Credit-risk modelling',
  'Portfolio optimization',
  'Algorithmic trading research',
  'Financial anomaly detection',
  'Economic forecasting',
  'AI financial research assistants',
];

export default function AIFinancePage() {
  const finProjects = PROJECTS.filter((p) => p.labSlug === 'ai-finance');

  return (
    <div>
      <PageHeader
        eyebrow="AI Laboratory · Cross-Platform with WDA Finance"
        title="AI Finance Laboratory"
        description="Exploratory research investigating how machine learning and language models apply to financial documents, anomalies, and macroeconomic series — strictly educational and separated from validated financial products."
        accent="brown"
        badge="Educational Research"
        breadcrumbs={[{ label: 'AI Labs', href: '/labs' }, { label: 'AI Finance' }]}
        actions={
          <a
            href="https://finance.datastatviz.org"
            target="_blank"
            rel="noopener noreferrer"
            className="wda-btn-secondary"
          >
            Visit WDA Finance
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        }
      />

      <section className="wda-container py-10 space-y-10">
        {/* Strict educational disclaimer */}
        <div
          role="note"
          className="flex items-start gap-3 rounded-md border p-4 text-sm"
          style={{
            backgroundColor: 'var(--wda-brown-soft)',
            borderColor: 'var(--wda-brown)',
            color: 'var(--wda-brown-text)',
          }}
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <strong className="font-semibold">Educational Research Disclaimer:</strong> All topics
            and experiments in this laboratory are strictly educational and exploratory. Nothing on
            WDA AI Labs constitutes investment, trading, tax, or legal advice, and no model is
            presented as a validated market prediction engine.
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 wda-card p-6">
            <AccentPill label="Research Agenda" accent="brown" />
            <h2 className="font-editorial mt-2 text-2xl font-bold" style={{ color: 'var(--ink)' }}>
              11 exploratory finance tracks
            </h2>
            <p className="mt-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Evaluated with strict temporal train/test splits and simple classical baselines before
              testing deeper neural architectures.
            </p>
            <ul className="mt-4 space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {FINANCE_TOPICS.map((topic) => (
                <li key={topic} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: 'var(--wda-brown)' }} aria-hidden="true" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <TimeSeriesForecastChart />
          </div>
        </div>

        <div>
          <SectionHeader accent="brown" eyebrow="Roadmap" title="AI finance projects" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {finProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
