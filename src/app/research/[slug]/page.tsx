import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { AccentPill, Breadcrumbs } from '@/components/ui/Primitives';
import { ARTICLES } from '@/lib/data/articles';
import { formatIsoDateLabel } from '@/lib/utils/helpers';

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: 'Article Not Found' };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = ARTICLES.filter((a) => article.relatedSlugs?.includes(a.slug));

  return (
    <article className="wda-container py-10 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs items={[{ label: 'Research & Blog', href: '/research' }, { label: article.category }]} />

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <AccentPill label={article.category} accent={article.accent} />
          <span className="wda-demo-pill">{article.status}</span>
        </div>

        <h1 className="font-editorial text-3xl font-bold tracking-tight sm:text-4xl lg:leading-[1.15]" style={{ color: 'var(--ink)' }}>
          {article.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-secondary)' }}>
          {article.excerpt}
        </p>

        <div
          className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y py-3 text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
        >
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" aria-hidden="true" />
            <strong style={{ color: 'var(--ink-secondary)' }}>{article.author}</strong> ({article.role})
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {formatIsoDateLabel(article.publishedAt)}
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {article.readingTimeMinutes} min read
          </span>
        </div>

        {/* Article Blocks */}
        <div className="mt-8 space-y-5 text-[0.98rem] leading-[1.72]" style={{ color: 'var(--ink-secondary)' }}>
          {article.blocks.map((block, idx) => {
            if (block.type === 'heading') {
              return block.level === 3 ? (
                <h3 key={idx} className="font-editorial pt-3 text-xl font-semibold" style={{ color: 'var(--ink)' }}>
                  {block.content}
                </h3>
              ) : (
                <h2 key={idx} className="font-editorial pt-4 text-2xl font-bold" style={{ color: 'var(--ink)' }}>
                  {block.content}
                </h2>
              );
            }
            if (block.type === 'paragraph') {
              return <p key={idx}>{block.content}</p>;
            }
            if (block.type === 'list' && block.items) {
              return (
                <ul key={idx} className="list-disc space-y-1.5 pl-6">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            if (block.type === 'math') {
              return (
                <div key={idx} className="wda-math-block">
                  {block.content}
                </div>
              );
            }
            if (block.type === 'code') {
              return (
                <div key={idx}>
                  {block.language && (
                    <span className="mb-1 inline-block font-mono text-[10.5px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                      {block.language}
                    </span>
                  )}
                  <pre className="wda-code-block">{block.content}</pre>
                </div>
              );
            }
            if (block.type === 'table' && block.headers && block.rows) {
              return (
                <div key={idx} className="wda-card overflow-x-auto">
                  <table className="wda-table">
                    <thead>
                      <tr>
                        {block.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={cIdx === 0 ? 'font-semibold whitespace-nowrap' : ''}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            if (block.type === 'callout') {
              const isWarning = block.tone === 'warning';
              return (
                <div
                  key={idx}
                  className="rounded-md border p-4 text-sm"
                  style={{
                    backgroundColor: isWarning ? 'var(--wda-brown-soft)' : 'var(--wda-green-soft)',
                    borderColor: isWarning ? 'var(--wda-brown)' : 'var(--wda-green)',
                    color: isWarning ? 'var(--wda-brown-text)' : 'var(--wda-green-text)',
                  }}
                >
                  {block.title && <strong className="mr-1.5 font-semibold">{block.title}:</strong>}
                  <span>{block.content}</span>
                </div>
              );
            }
            return null;
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border px-2.5 py-0.5 font-mono text-xs"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-inset)', color: 'var(--ink-secondary)' }}
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="mt-10 border-t pt-6" style={{ borderColor: 'var(--border)' }}>
          <Link href="/research" className="wda-btn-secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Research &amp; Blog
          </Link>
        </div>

        {related.length > 0 && (
          <div className="mt-10">
            <h2 className="font-editorial mb-4 text-xl font-bold" style={{ color: 'var(--ink)' }}>
              Related reading
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link key={item.slug} href={`/research/${item.slug}`} className="wda-card-interactive p-4">
                  <AccentPill label={item.category} accent={item.accent} />
                  <h3 className="font-editorial mt-2 text-base font-semibold" style={{ color: 'var(--ink)' }}>
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {item.readingTimeMinutes} min read
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
