'use client';

import { useMemo, useState } from 'react';
import { EmptyState } from '@/components/ui/ProjectCard';
import type { ModelCatalogEntry, ModelOrigin } from '@/lib/types';

export function ModelsCatalogClient({ models }: { models: ModelCatalogEntry[] }) {
  const [origin, setOrigin] = useState<'All' | ModelOrigin>('All');
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(models.map((m) => m.category)))],
    [models],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return models.filter((m) => {
      if (origin !== 'All' && m.origin !== origin) return false;
      if (category !== 'All' && m.category !== category) return false;
      if (!q) return true;
      return [m.name, m.provider, m.category, m.notes, ...m.capabilities]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [models, origin, category, query]);

  return (
    <div className="space-y-6">
      <div className="wda-card p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-5">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search models, providers, capabilities..."
              className="wda-input"
              aria-label="Search models"
            />
          </div>
          <div className="md:col-span-4">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="wda-input"
              aria-label="Filter by model category"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All Model Categories' : cat}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <select
              value={origin}
              onChange={(e) => setOrigin(e.target.value as 'All' | ModelOrigin)}
              className="wda-input"
              aria-label="Filter by model origin"
            >
              <option value="All">All Origins</option>
              <option value="Third-Party">Third-Party Models</option>
              <option value="WDA AI Labs (Planned)">WDA AI Labs (Planned)</option>
            </select>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching models"
          description="Adjust your origin, category, or keyword filter."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((model) => {
            const isWda = model.origin === 'WDA AI Labs (Planned)';
            return (
              <article
                key={model.id}
                id={model.id}
                className="wda-card flex h-full flex-col p-5"
                style={{ borderColor: isWda ? 'var(--wda-green)' : 'var(--border)' }}
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                    {model.category}
                  </span>
                  <span
                    className="rounded border px-2 py-0.5 text-[10px] font-semibold uppercase"
                    style={{
                      backgroundColor: isWda ? 'var(--wda-green-soft)' : 'var(--wda-blue-soft)',
                      color: isWda ? 'var(--wda-green-text)' : 'var(--wda-blue-text)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    {model.origin}
                  </span>
                </div>
                <h2 className="font-editorial text-lg font-bold" style={{ color: 'var(--ink)' }}>
                  {model.name}
                </h2>
                <p className="mt-0.5 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                  {model.provider} · {model.licenseType} · {model.contextOrSpecs}
                </p>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {model.notes}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {model.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="rounded border px-2 py-0.5 font-mono text-[10px]"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--surface-inset)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {cap}
                    </span>
                  ))}
                </div>
                <div
                  className="mt-4 flex items-center justify-between border-t pt-2.5 text-xs"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
                >
                  <span>Integration status:</span>
                  <span className="font-mono font-semibold" style={{ color: 'var(--ink)' }}>
                    {model.integrationStatus}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
