import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/lib/data/articles';
import { PROJECTS } from '@/lib/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ai.datastatviz.org';
  const staticRoutes = [
    '',
    '/labs',
    '/llm-studio',
    '/generative-ai',
    '/machine-learning',
    '/ai-agents',
    '/ai-agents/data-analysis-agent',
    '/computer-vision',
    '/ai-finance',
    '/ai-games',
    '/research',
    '/projects',
    '/models',
    '/resources',
    '/about',
    '/search',
    '/privacy',
    '/terms',
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1 : 0.8,
    })),
    ...PROJECTS.filter((p) => p.visibility === 'public').map((p) => ({
      url: `${baseUrl}/projects/${p.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...ARTICLES.map((a) => ({
      url: `${baseUrl}/research/${a.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
