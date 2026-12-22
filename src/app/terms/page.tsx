import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/Primitives';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Educational scope, prototype disclaimers, and usage terms for WDA AI Labs.',
};

export default function TermsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Governance"
        title="Terms of Use"
        description="Important scope statements regarding prototype interfaces, illustrative visualizations, and AI finance research."
        accent="brown"
        breadcrumbs={[{ label: 'Terms of Use' }]}
      />
      <section className="wda-container py-10">
        <div className="wda-card max-w-3xl space-y-5 p-6 sm:p-8 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          <div>
            <h2 className="font-editorial text-xl font-bold" style={{ color: 'var(--ink)' }}>
              Research &amp; Educational Purpose
            </h2>
            <p className="mt-1.5">
              Content published on WDA AI Labs is provided for research, education, and software
              experimentation. Nothing in the AI Finance Laboratory or elsewhere constitutes
              investment, financial, legal, or tax advice.
            </p>
          </div>
          <div>
            <h2 className="font-editorial text-xl font-bold" style={{ color: 'var(--ink)' }}>
              Prototype &amp; Illustrative Data Labels
            </h2>
            <p className="mt-1.5">
              Components marked &ldquo;Prototype UI&rdquo;, &ldquo;Illustrative Demo&rdquo;, or
              &ldquo;Planned&rdquo; demonstrate future interfaces and visualization layouts. They do
              not represent completed model training runs, verified benchmark scores, or live
              external API outputs.
            </p>
          </div>
          <div>
            <h2 className="font-editorial text-xl font-bold" style={{ color: 'var(--ink)' }}>
              Third-Party References
            </h2>
            <p className="mt-1.5">
              References to external AI models, open-source frameworks, papers, and documentation
              remain the property of their respective authors and organizations.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
