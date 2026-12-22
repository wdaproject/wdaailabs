import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';
import { AccentPill, PageHeader, SectionHeader } from '@/components/ui/Primitives';
import { RESOURCES } from '@/lib/data/resources';
import { groupByKey } from '@/lib/utils/search';
import type { ResourceEntry } from '@/lib/types';

export const metadata: Metadata = {
  title: 'AI Resources',
  description:
    'Curated frameworks, model providers, foundational research papers, datasets, documentation, and learning resources used by WDA AI Labs.',
};

export default function ResourcesPage() {
  const grouped = groupByKey(RESOURCES, (r: ResourceEntry) => r.category) as Record<
    string,
    ResourceEntry[]
  >;
  const categoryNames = Object.keys(grouped);

  return (
    <div>
      <PageHeader
        eyebrow="Reference Library"
        title="AI Resources"
        description="Core frameworks, primary documentation, model providers, foundational papers, datasets, and open-source tools informing WDA AI Labs research."
        accent="green"
        breadcrumbs={[{ label: 'Resources' }]}
      />

      <section className="wda-container py-10 space-y-12">
        <div className="flex flex-wrap gap-2">
          {categoryNames.map((cat) => (
            <a
              key={cat}
              href={`#${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              className="rounded-md border px-3 py-1.5 text-xs font-medium hover:bg-[var(--bg-subtle)]"
              style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)', backgroundColor: 'var(--surface)' }}
            >
              {cat} ({grouped[cat].length})
            </a>
          ))}
        </div>

        {categoryNames.map((cat) => {
          const anchor = cat.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          return (
            <div key={cat} id={anchor}>
              <SectionHeader accent="green" eyebrow="Category" title={cat} />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {grouped[cat].map((res) => (
                  <article key={res.id} id={res.id} className="wda-card flex h-full flex-col p-5">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <AccentPill label={res.licenseOrAccess} accent="green" />
                    </div>
                    <h3 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                      {res.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {res.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {res.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded px-2 py-0.5 font-mono text-[10px]"
                          style={{ backgroundColor: 'var(--surface-inset)', color: 'var(--ink-muted)' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                        style={{ color: 'var(--wda-blue-text)' }}
                      >
                        Open external reference
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
