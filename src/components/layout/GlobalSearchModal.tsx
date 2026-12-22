'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import { buildSearchIndex } from '@/lib/data/searchIndex';
import { filterSearchDocs } from '@/lib/utils/search';
import type { SearchDocument } from '@/lib/types';

const TYPE_OPTIONS: Array<'All' | SearchDocument['type']> = [
  'All',
  'Lab',
  'Project',
  'Article',
  'Model',
  'Resource',
];

export function GlobalSearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | SearchDocument['type']>('All');
  const inputRef = useRef<HTMLInputElement>(null);

  const allDocs = useMemo(() => buildSearchIndex(), []);
  const results = useMemo(
    () => filterSearchDocs(allDocs, query, typeFilter).slice(0, 14) as SearchDocument[],
    [allDocs, query, typeFilter],
  );

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }
    return undefined;
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
      style={{ backgroundColor: 'rgba(15, 20, 25, 0.58)' }}
      onClick={onClose}
    >
      <div
        className="wda-card w-full max-w-2xl overflow-hidden shadow-xl"
        style={{ backgroundColor: 'var(--surface)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-2.5 border-b px-4 py-3"
          style={{ borderColor: 'var(--border)' }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search labs, projects, articles, models, resources..."
            className="w-full bg-transparent text-sm focus:outline-none"
            style={{ color: 'var(--ink)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="cursor-pointer rounded p-1"
            style={{ color: 'var(--ink-muted)' }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          className="flex flex-wrap gap-1.5 border-b px-4 py-2"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-subtle)' }}
        >
          {TYPE_OPTIONS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className="cursor-pointer rounded border px-2 py-0.5 text-[11px] font-medium"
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

        <div className="max-h-[380px] overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
              No matching records for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-0.5">
              {results.map((doc) => (
                <li key={doc.id}>
                  <Link
                    href={doc.href}
                    onClick={onClose}
                    className="flex items-start justify-between gap-3 rounded-md px-3 py-2.5 hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase"
                          style={{
                            borderColor: 'var(--border)',
                            color: 'var(--ink-muted)',
                            backgroundColor: 'var(--surface-inset)',
                          }}
                        >
                          {doc.type}
                        </span>
                        <span className="truncate text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                          {doc.title}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                        {doc.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-2 text-[11px]"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
        >
          <span>Press Esc to close</span>
          <Link href={`/search${query ? `?q=${encodeURIComponent(query)}` : ''}`} onClick={onClose} className="font-medium hover:underline" style={{ color: 'var(--wda-blue-text)' }}>
            Open full search page →
          </Link>
        </div>
      </div>
    </div>
  );
}
