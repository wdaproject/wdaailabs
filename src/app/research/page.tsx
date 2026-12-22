import type { Metadata } from 'next';
import { ResearchListClient } from '@/components/research/ResearchListClient';
import { PageHeader } from '@/components/ui/Primitives';
import { ARTICLES } from '@/lib/data/articles';

export const metadata: Metadata = {
  title: 'Research & Blog',
  description:
    'AI tutorials, LLM research notes, ML methodology guides, architecture specs, and technical experiments from WDA AI Labs.',
};

export default function ResearchPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Publications & Technical Notebook"
        title="Research & Blog"
        description="Structured technical writing covering architecture decisions, evaluation methodology, LLM research, reinforcement learning design notes, and WDA AI Labs documentation."
        accent="brown"
        breadcrumbs={[{ label: 'Research & Blog' }]}
      />
      <section className="wda-container py-10">
        <ResearchListClient articles={ARTICLES} />
      </section>
    </div>
  );
}
