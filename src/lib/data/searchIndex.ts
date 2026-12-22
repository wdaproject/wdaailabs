import { ARTICLES } from './articles';
import { LABS } from './labs';
import { MODEL_CATALOG } from './models';
import { PROJECTS } from './projects';
import { RESOURCES } from './resources';
import type { SearchDocument } from '@/lib/types';

export function buildSearchIndex(): SearchDocument[] {
  const labDocs: SearchDocument[] = LABS.map((lab) => ({
    id: `lab-${lab.slug}`,
    type: 'Lab',
    title: lab.name,
    subtitle: lab.tagline,
    href: lab.href,
    keywords: [...lab.focusAreas, ...lab.plannedStack, lab.shortName],
    badge: lab.status,
  }));

  const projectDocs: SearchDocument[] = PROJECTS.map((p) => ({
    id: `project-${p.slug}`,
    type: 'Project',
    title: p.name,
    subtitle: p.summary,
    href: `/projects/${p.slug}`,
    keywords: [p.category, ...p.technologies, ...p.modelsUsed, p.status],
    badge: p.status,
  }));

  const articleDocs: SearchDocument[] = ARTICLES.map((a) => ({
    id: `article-${a.slug}`,
    type: 'Article',
    title: a.title,
    subtitle: a.excerpt,
    href: `/research/${a.slug}`,
    keywords: [a.category, ...a.tags, a.author],
    badge: a.category,
  }));

  const modelDocs: SearchDocument[] = MODEL_CATALOG.map((m) => ({
    id: `model-${m.id}`,
    type: 'Model',
    title: m.name,
    subtitle: `${m.provider} · ${m.category} · ${m.contextOrSpecs}`,
    href: `/models#${m.id}`,
    keywords: [m.provider, m.category, m.origin, ...m.capabilities],
    badge: m.origin,
  }));

  const resourceDocs: SearchDocument[] = RESOURCES.map((r) => ({
    id: `resource-${r.id}`,
    type: 'Resource',
    title: r.title,
    subtitle: r.description,
    href: `/resources#${r.id}`,
    keywords: [r.category, ...r.tags, r.licenseOrAccess],
    badge: r.category,
  }));

  return [...labDocs, ...projectDocs, ...articleDocs, ...modelDocs, ...resourceDocs];
}
