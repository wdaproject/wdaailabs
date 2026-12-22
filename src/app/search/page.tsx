import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SearchPageClient } from '@/components/search/SearchPageClient';
import { PageHeader } from '@/components/ui/Primitives';

export const metadata: Metadata = {
  title: 'Global Search',
  description: 'Search laboratories, projects, research articles, models, and AI resources across WDA AI Labs.',
};

export default function SearchPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Discovery"
        title="Global Search"
        description="Filter across all WDA AI Labs divisions, planned projects, technical notes, models, and curated references."
        accent="blue"
        breadcrumbs={[{ label: 'Search' }]}
      />
      <section className="wda-container py-10">
        <Suspense
          fallback={
            <div className="wda-card p-8 text-sm" style={{ color: 'var(--ink-muted)' }}>
              Loading search index...
            </div>
          }
        >
          <SearchPageClient />
        </Suspense>
      </section>
    </div>
  );
}
