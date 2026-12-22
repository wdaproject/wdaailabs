import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, PlusCircle } from 'lucide-react';
import { AccentPill, PageHeader, SectionHeader, StatusBadge } from '@/components/ui/Primitives';
import { ACCENT_TOKENS } from '@/lib/constants/brand';
import { ADDITIONAL_RESEARCH_AREAS, LABS } from '@/lib/data/labs';

export const metadata: Metadata = {
  title: 'AI Labs Overview',
  description:
    'Explore all seven active WDA AI Labs research divisions plus ten extensible future AI research tracks.',
};

export default function LabsOverviewPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Laboratory Directory"
        title="WDA AI Research Laboratories"
        description="A modular research platform organized into seven core laboratories — with an extensible schema built to add emerging fields like Robotics, Geospatial AI, and TinyML without redesigning the application."
        accent="blue"
        breadcrumbs={[{ label: 'AI Labs' }]}
      />

      <section className="wda-container py-12">
        <SectionHeader
          eyebrow="Core Divisions"
          title="Active laboratory structure"
          description="Select any division to explore focus areas, planned frameworks, prototype interfaces, and associated roadmap projects."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LABS.map((lab) => {
            const token = ACCENT_TOKENS[lab.accent];
            return (
              <article key={lab.slug} className="wda-card-interactive flex h-full flex-col p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <AccentPill label={lab.shortName} accent={lab.accent} />
                  <span className="font-mono text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
                    {lab.status}
                  </span>
                </div>
                <h2 className="font-editorial text-xl font-bold" style={{ color: 'var(--ink)' }}>
                  {lab.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {lab.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {lab.focusAreas.slice(0, 4).map((area) => (
                    <span
                      key={area}
                      className="rounded border px-2 py-0.5 text-[11px]"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--surface-inset)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {area}
                    </span>
                  ))}
                  {lab.focusAreas.length > 4 && (
                    <span className="px-1 py-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      +{lab.focusAreas.length - 4} more
                    </span>
                  )}
                </div>

                <div
                  className="mt-5 flex items-center justify-between border-t pt-3 text-xs font-semibold"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span style={{ color: 'var(--ink-muted)' }}>
                    {lab.plannedStack.slice(0, 2).join(' · ')}
                  </span>
                  <Link href={lab.href} className="inline-flex items-center gap-1 hover:underline" style={{ color: token.text }}>
                    Enter Lab
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="border-t py-12"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
      >
        <div className="wda-container">
          <SectionHeader
            accent="green"
            eyebrow="Extensible Architecture"
            title="Additional & future research areas"
            description="New AI tracks plug directly into the shared data definitions and navigation schema as research priorities expand."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {ADDITIONAL_RESEARCH_AREAS.map((area) => (
              <div key={area.id} className="wda-card flex flex-col p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <PlusCircle className="h-4 w-4 shrink-0" style={{ color: ACCENT_TOKENS[area.accent].color }} aria-hidden="true" />
                  <StatusBadge status={area.status} />
                </div>
                <h3 className="font-editorial text-base font-semibold" style={{ color: 'var(--ink)' }}>
                  {area.title}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {area.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {area.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded px-1.5 py-0.5 font-mono text-[10px]"
                      style={{ backgroundColor: 'var(--surface-inset)', color: 'var(--ink-muted)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
