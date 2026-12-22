'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { EmptyState, ProjectCard } from '@/components/ui/ProjectCard';
import type { AIProject, ProjectStatus } from '@/lib/types';

const STATUS_OPTIONS: Array<'All' | ProjectStatus> = [
  'All',
  'Planned',
  'Researching',
  'In Development',
  'Experimental',
  'Completed',
  'Published',
];

export function ProjectsCatalogClient({ projects }: { projects: AIProject[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [status, setStatus] = useState<'All' | ProjectStatus>('All');
  const [visibility, setVisibility] = useState<'all' | 'public' | 'private'>('all');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (status !== 'All' && p.status !== status) return false;
      if (visibility !== 'all' && p.visibility !== visibility) return false;
      if (!q) return true;
      return [p.name, p.summary, p.category, ...p.technologies, ...p.modelsUsed]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [projects, query, category, status, visibility]);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="wda-card p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--ink-muted)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, models, or tech..."
              className="wda-input pl-9"
              aria-label="Search projects"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="wda-input"
              aria-label="Filter by category"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as 'All' | ProjectStatus)}
              className="wda-input"
              aria-label="Filter by status"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All Statuses' : s}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as 'all' | 'public' | 'private')}
              className="wda-input"
              aria-label="Filter by visibility"
            >
              <option value="all">Public &amp; Private</option>
              <option value="public">Public Only</option>
              <option value="private">Private Roadmap</option>
            </select>
          </div>
        </div>
        <p className="mt-2.5 font-mono text-[11px] tabular-nums" style={{ color: 'var(--ink-muted)' }}>
          Showing {filtered.length} of {projects.length} project entries (private items display roadmap metadata only — never internal configs or secrets).
        </p>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching projects"
          description="Try clearing one of the category, status, or search filters."
          action={
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setStatus('All');
                setVisibility('all');
              }}
              className="wda-btn-secondary"
            >
              Reset Filters
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
