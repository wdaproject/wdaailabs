import Link from 'next/link';
import { ArrowRight, Info, Lock } from 'lucide-react';
import type { AIProject } from '@/lib/types';
import { formatIsoDateLabel } from '@/lib/utils/helpers';
import { StatusBadge } from './Primitives';

export function ProjectCard({ project }: { project: AIProject }) {
  return (
    <article className="wda-card-interactive flex h-full flex-col p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span
          className="font-mono text-[11px] font-medium uppercase tracking-wider"
          style={{ color: 'var(--ink-muted)' }}
        >
          {project.experimentCategory || project.category}
        </span>
        <div className="flex items-center gap-1.5">
          {project.visibility === 'private' && (
            <span
              className="inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-semibold uppercase"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-secondary)',
                backgroundColor: 'var(--surface-inset)',
              }}
            >
              <Lock className="h-2.5 w-2.5" aria-hidden="true" />
              Private
            </span>
          )}
          <StatusBadge status={project.status} />
        </div>
      </div>

      <h3 className="font-editorial text-lg font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
        <Link href={`/projects/${project.slug}`} className="hover:underline">
          {project.name}
        </Link>
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
        {project.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="rounded border px-2 py-0.5 font-mono text-[10.5px]"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--surface-inset)',
              color: 'var(--ink-secondary)',
            }}
          >
            {tech}
          </span>
        ))}
      </div>

      <div
        className="mt-4 flex items-center justify-between border-t pt-3 text-xs"
        style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
      >
        <span className="truncate pr-2 tabular-nums">
          {project.modelsUsed[0]} · {formatIsoDateLabel(project.dateCreated)}
        </span>
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex shrink-0 items-center gap-1 font-semibold hover:underline"
          style={{ color: 'var(--wda-blue-text)' }}
        >
          Details
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function PrototypeBanner({
  title,
  message,
  compact = false,
}: {
  title?: string;
  message: string;
  compact?: boolean;
}) {
  return (
    <div
      role="note"
      className={`flex items-start gap-2.5 rounded-md border ${compact ? 'px-3 py-2 text-xs' : 'px-4 py-3 text-sm'}`}
      style={{
        backgroundColor: 'var(--demo-bg)',
        borderColor: 'var(--demo-border)',
        color: 'var(--demo-text)',
      }}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div>
        {title && <strong className="mr-1.5 font-semibold">{title}:</strong>}
        <span>{message}</span>
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div
      className="wda-card flex flex-col items-center justify-center px-6 py-12 text-center"
      style={{ backgroundColor: 'var(--bg-subtle)' }}
    >
      <h3 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
        {title}
      </h3>
      <p className="mt-1.5 max-w-md text-sm" style={{ color: 'var(--ink-secondary)' }}>
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
