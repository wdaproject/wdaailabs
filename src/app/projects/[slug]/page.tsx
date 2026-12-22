import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Info, Lock } from 'lucide-react';
import { AccentPill, PageHeader, StatusBadge } from '@/components/ui/Primitives';
import { ProjectCard, PrototypeBanner } from '@/components/ui/ProjectCard';
import { PROJECTS } from '@/lib/data/projects';
import { formatIsoDateLabel } from '@/lib/utils/helpers';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.name,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = PROJECTS.filter((p) => project.relatedSlugs?.includes(p.slug));

  return (
    <div>
      <PageHeader
        eyebrow={project.category}
        title={project.name}
        description={project.summary}
        accent="blue"
        badge={project.visibility === 'private' ? 'Private Roadmap Metadata' : undefined}
        breadcrumbs={[{ label: 'Projects', href: '/projects' }, { label: project.name }]}
        actions={
          <div className="flex flex-wrap gap-2">
            {project.isFlagship && (
              <Link href="/ai-agents/data-analysis-agent" className="wda-btn-primary">
                Open Flagship Showcase
              </Link>
            )}
            <Link href="/projects" className="wda-btn-secondary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Projects
            </Link>
          </div>
        }
      />

      <section className="wda-container py-10 space-y-8">
        {project.visibility === 'private' && (
          <PrototypeBanner
            title="Private Project Boundary"
            message="Only high-level roadmap metadata is shown publicly. Internal documentation, datasets, and configurations will require authenticated access once the backend launches."
          />
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="wda-card p-6">
              <h2 className="font-editorial text-xl font-bold" style={{ color: 'var(--ink)' }}>
                Overview
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed sm:text-[0.95rem]" style={{ color: 'var(--ink-secondary)' }}>
                {project.description}
              </p>
            </div>

            <div className="wda-card p-6">
              <h2 className="font-editorial text-xl font-bold" style={{ color: 'var(--ink)' }}>
                Objectives
              </h2>
              <ul className="mt-3 space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {project.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--wda-green)' }} aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="wda-card p-6">
              <h2 className="font-editorial text-xl font-bold" style={{ color: 'var(--ink)' }}>
                Architecture &amp; Engineering Notes
              </h2>
              <ul className="mt-3 space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {project.architectureNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: 'var(--wda-blue)' }} aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="wda-card p-6" style={{ backgroundColor: 'var(--surface-inset)' }}>
              <h2 className="flex items-center gap-2 font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                <Info className="h-4 w-4" style={{ color: 'var(--demo-text)' }} aria-hidden="true" />
                Current Limitations &amp; Status Honesty
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {project.limitations.map((lim) => (
                  <li key={lim}>• {lim}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <div className="wda-card p-5 space-y-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                Project Metadata
              </h3>
              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <dt style={{ color: 'var(--ink-muted)' }}>Status</dt>
                  <dd><StatusBadge status={project.status} /></dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt style={{ color: 'var(--ink-muted)' }}>Visibility</dt>
                  <dd className="inline-flex items-center gap-1 font-medium capitalize" style={{ color: 'var(--ink)' }}>
                    {project.visibility === 'private' && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
                    {project.visibility}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt style={{ color: 'var(--ink-muted)' }}>Date Logged</dt>
                  <dd className="tabular-nums font-medium" style={{ color: 'var(--ink)' }}>
                    {formatIsoDateLabel(project.dateCreated)}
                  </dd>
                </div>
              </dl>

              <div className="border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                <p className="mb-2 text-xs font-semibold" style={{ color: 'var(--ink)' }}>Target Technologies</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border px-2 py-0.5 font-mono text-[10.5px]"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-inset)', color: 'var(--ink-secondary)' }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                <p className="mb-2 text-xs font-semibold" style={{ color: 'var(--ink)' }}>Models Used / Planned</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.modelsUsed.map((m) => (
                    <AccentPill key={m} label={m} accent="violet" />
                  ))}
                </div>
              </div>

              <div className="border-t pt-4 text-xs" style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}>
                GitHub repository &amp; live demo links will appear here once each project reaches active release.
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="border-t pt-10" style={{ borderColor: 'var(--border)' }}>
            <h2 className="font-editorial mb-4 text-2xl font-bold" style={{ color: 'var(--ink)' }}>
              Related projects
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
