import type { Metadata } from 'next';
import { ModelsCatalogClient } from '@/components/models/ModelsCatalogClient';
import { PageHeader } from '@/components/ui/Primitives';
import { PrototypeBanner } from '@/components/ui/ProjectCard';
import { MODEL_CATALOG } from '@/lib/data/models';

export const metadata: Metadata = {
  title: 'Models Catalogue',
  description:
    'Catalogue distinguishing third-party foundation models from planned models developed or configured by WDA AI Labs.',
};

export default function ModelsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Model Registry Preview"
        title="Models Catalogue"
        description="Structured catalog covering language, coding, image, video, audio, computer vision, embedding, and classical ML models — explicitly separating third-party systems from WDA AI Labs models."
        accent="violet"
        breadcrumbs={[{ label: 'Models' }]}
      />
      <section className="wda-container py-10 space-y-6">
        <PrototypeBanner
          title="Origin Distinction"
          message="Third-party provider models require server-side API keys or local Ollama runtimes. Entries labelled 'WDA AI Labs (Planned)' represent future research targets — no trained WDA checkpoints are published yet."
        />
        <ModelsCatalogClient models={MODEL_CATALOG} />
      </section>
    </div>
  );
}
