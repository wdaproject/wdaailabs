'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AccentPill } from '@/components/ui/Primitives';
import { EmptyState } from '@/components/ui/ProjectCard';
import type { ResearchArticle } from '@/lib/types';
import { formatIsoDateLabel } from '@/lib/utils/helpers';

export function ResearchListClient({ articles }: { articles: ResearchArticle[] }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (selectedCategory !== 'All' && a.category !== selectedCategory) return false;
      if (!q) return true;
      return [a.title, a.excerpt, a.category, ...a.tags].join(' ').toLowerCase().includes(q);
    });
  }, [articles, selectedCategory, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className="cursor-pointer rounded-md border px-2.5 py-1.5 text-xs font-medium"
              style={{
                borderColor: selectedCategory === cat ? 'var(--wda-blue)' : 'var(--border)',
                backgroundColor: selectedCategory === cat ? 'var(--wda-blue-soft)' : 'var(--surface)',
                color: selectedCategory === cat ? 'var(--wda-blue-text)' : 'var(--ink-secondary)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="md:w-72">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter articles by keyword..."
            className="wda-input text-xs"
            aria-label="Filter articles"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No articles match your filter"
          description="Clear the search keyword or select All categories."
          action={
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setQuery('');
              }}
              className="wda-btn-secondary"
            >
              Show All Articles
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article key={article.slug} className="wda-card-interactive flex h-full flex-col p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <AccentPill label={article.category} accent={article.accent} />
                <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                  {article.readingTimeMinutes} min
                </span>
              </div>
              <h2 className="font-editorial text-xl font-bold leading-snug" style={{ color: 'var(--ink)' }}>
                <Link href={`/research/${article.slug}`} className="hover:underline">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {article.excerpt}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {article.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded px-2 py-0.5 font-mono text-[10px]"
                    style={{ backgroundColor: 'var(--surface-inset)', color: 'var(--ink-muted)' }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <div
                className="mt-4 flex items-center justify-between border-t pt-3 text-xs"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
              >
                <span className="tabular-nums">
                  {article.author} · {formatIsoDateLabel(article.publishedAt)}
                </span>
                <Link href={`/research/${article.slug}`} className="font-semibold hover:underline" style={{ color: 'var(--wda-blue-text)' }}>
                  Read →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
