'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Search } from 'lucide-react';
import { EmptyState } from '@/components/ui/ProjectCard';
import { buildSearchIndex } from '@/lib/data/searchIndex';
import { filterSearchDocs } from '@/lib/utils/search';
import type { SearchDocument } from '@/lib/types';

const TYPES: Array<'All' | SearchDocument['type']> = [
  'All',
  'Lab',
  'Project',
  'Article',
  'Model',
  'Resource',
];

export function SearchPageClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [typeFilter, setTypeFilter] = useState<'All' | SearchDocument['type']>('All');

  const allDocs = useMemo(() => buildSearchIndex(), []);
  const results = useMemo(
    () => filterSearchDocs(allDocs, query, typeFilter) as SearchDocument[],
    [allDocs, query, typeFilter],
  );

  return (
    <div className="space-y-6">
      <div className="wda-card p-5 space-y-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
            style={{ color: 'var(--ink-muted)' }}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search across all labs, projects, research notes, models, and resources..."
            className="wda-input pl-10 py-2.5 text-base"
            aria-label="Global search query"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className="cursor-pointer rounded border px-2.5 py-1 text-xs font-medium"
              style={{
                borderColor: typeFilter === t ? 'var(--wda-blue)' : 'var(--border)',
                backgroundColor: typeFilter === t ? 'var(--wda-blue-soft)' : 'var(--surface)',
                color: typeFilter === t ? 'var(--wda-blue-text)' : 'var(--ink-secondary)',
              }}
            >
              {t}
            </button>
          ))}
        </div>
        <p className="font-mono text-xs tabular-nums" style={{ color: 'var(--ink-muted)' }}>
          {results.length} result{results.length === 1 ? '' : 's'}
          {query.trim() ? ` for "${query.trim()}"` : ''}
        </p>
      </div>

      {results.length === 0 ? (
        <EmptyState
          title="No matches found"
          description="Try a broader keyword such as RAG, Snake, PyTorch, or Agent."
        />
      ) : (
        <div className="space-y-3">
          {results.map((doc) => (
            <Link
              key={doc.id}
              href={doc.href}
              className="wda-card-interactive flex items-start justify-between gap-4 p-4"
            >
              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span
                    className="rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface-inset)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {doc.type}
                  </span>
                  {doc.badge && (
                    <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {doc.badge}
                    </span>
                  )}
                </div>
                <h2 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                  {doc.title}
                </h2>
                <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {doc.subtitle}
                </p>
              </div>
              <ArrowRight className="mt-2 h-4 w-4 shrink-0" style={{ color: 'var(--wda-blue-text)' }} aria-hidden="true" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
