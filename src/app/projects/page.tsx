import type { Metadata } from 'next';
import { ProjectsCatalogClient } from '@/components/projects/ProjectsCatalogClient';
import { PageHeader } from '@/components/ui/Primitives';
import { PROJECTS } from '@/lib/data/projects';

export const metadata: Metadata = {
  title: 'AI Projects Catalogue',
  description:
    'Browse planned, researching, experimental, and future AI projects across all WDA AI Labs divisions.',
};

export default function ProjectsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Roadmap & Experiment Catalogue"
        title="AI Projects"
        description="Structured directory of WDA AI Labs projects spanning autonomous agents, LLM systems, reinforcement learning games, computer vision, and AI finance research."
        accent="blue"
        breadcrumbs={[{ label: 'Projects' }]}
      />
      <section className="wda-container py-10">
        <ProjectsCatalogClient projects={PROJECTS} />
      </section>
    </div>
  );
}
