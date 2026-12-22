import type { Metadata } from 'next';
import Link from 'next/link';
import { AccentPill, PageHeader, SectionHeader } from '@/components/ui/Primitives';
import { ACCENT_TOKENS, ECOSYSTEM_PLATFORMS } from '@/lib/constants/brand';

export const metadata: Metadata = {
  title: 'About WDA AI Labs',
  description:
    'Mission, architecture principles, backend compatibility, security stance, and role of WDA AI Labs within the World Data Analysis Project ecosystem.',
};

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="World Data Analysis Project · Platform 04"
        title="About WDA AI Labs"
        description="An independent artificial intelligence research, experimentation, development, and innovation platform — engineered to grow steadily over years without hype."
        accent="green"
        breadcrumbs={[{ label: 'About' }]}
      />

      <section className="wda-container py-12 space-y-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4 text-sm leading-relaxed sm:text-[0.98rem]" style={{ color: 'var(--ink-secondary)' }}>
            <h2 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
              Research Laboratory Philosophy
            </h2>
            <p>
              WDA AI Labs exists to make artificial intelligence deeply understood, carefully
              tested, and responsibly applied across data analysis, finance, software engineering,
              computer vision, and interactive games.
            </p>
            <p>
              Rather than chasing every short-lived AI trend, the platform emphasizes reproducible
              experiments, clear epistemic labelling, classical baselines before deep architectures,
              and honest disclosure whenever a capability is still a prototype or planned roadmap item.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="wda-card p-6 space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                Planned Platform Stack
              </h3>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-2">
                  <dt style={{ color: 'var(--ink-muted)' }}>Frontend</dt>
                  <dd className="font-medium text-right" style={{ color: 'var(--ink)' }}>Next.js, React, TS/JS, Tailwind, D3.js</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt style={{ color: 'var(--ink-muted)' }}>Backend (Choice)</dt>
                  <dd className="font-medium text-right" style={{ color: 'var(--ink)' }}>Django DRF or Node.js / Express</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt style={{ color: 'var(--ink-muted)' }}>Database</dt>
                  <dd className="font-medium text-right" style={{ color: 'var(--ink)' }}>Supabase PostgreSQL (isolated)</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt style={{ color: 'var(--ink-muted)' }}>ML Runtime</dt>
                  <dd className="font-medium text-right" style={{ color: 'var(--ink)' }}>Separable Python worker services</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt style={{ color: 'var(--ink-muted)' }}>Hosting</dt>
                  <dd className="font-medium text-right" style={{ color: 'var(--ink)' }}>Vercel + Render + GitHub</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Brand Triad */}
        <div>
          <SectionHeader
            accent="green"
            eyebrow="Visual Identity"
            title="Inherited WDA color pillars + selective AI accents"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: 'WDA Green', accent: 'green' as const, desc: 'Vegetation, nature, growth, experimentation, and verification.' },
              { name: 'WDA Brown', accent: 'brown' as const, desc: 'Land, soil, engineering rigor, finance research, and grounding.' },
              { name: 'WDA Blue', accent: 'blue' as const, desc: 'Water bodies, sky, computation, statistical clarity, and trust.' },
            ].map((p) => (
              <div key={p.name} className="wda-card p-5">
                <AccentPill label={p.name} accent={p.accent} />
                <p className="mt-2.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Ecosystem */}
        <div>
          <SectionHeader
            accent="blue"
            eyebrow="Ecosystem Context"
            title="The five WDA Project platforms"
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ECOSYSTEM_PLATFORMS.map((p) => {
              const token = ACCENT_TOKENS[p.accent];
              return (
                <div key={p.name} className="wda-card p-5" style={{ borderColor: p.current ? token.color : 'var(--border)' }}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold" style={{ color: token.text }}>{p.index}</span>
                    {p.current && <AccentPill label="Current Site" accent={p.accent} />}
                  </div>
                  <h3 className="font-editorial mt-2 text-lg font-bold" style={{ color: 'var(--ink)' }}>{p.name}</h3>
                  <p className="text-xs font-medium" style={{ color: token.text }}>{p.role}</p>
                  <p className="mt-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>{p.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="wda-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-editorial text-xl font-bold" style={{ color: 'var(--ink)' }}>
              Explore the roadmap or review our flagship agent design
            </h3>
            <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
              See every planned project, model reference, and security convention.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/projects" className="wda-btn-primary">Projects Catalogue</Link>
            <Link href="/ai-agents/data-analysis-agent" className="wda-btn-secondary">Data Analysis Agent</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
