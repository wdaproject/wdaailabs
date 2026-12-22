import type { Metadata } from 'next';
import { UploadCloud } from 'lucide-react';
import { ConfusionMatrixChart } from '@/components/charts/ConfusionMatrixChart';
import { AccentPill, PageHeader, SectionHeader } from '@/components/ui/Primitives';
import { ProjectCard, PrototypeBanner } from '@/components/ui/ProjectCard';
import { PROJECTS } from '@/lib/data/projects';

export const metadata: Metadata = {
  title: 'Computer Vision Laboratory',
  description:
    'Image classification, object detection, segmentation, OCR, video analysis, tracking, and satellite geospatial vision.',
};

const CV_TOPICS = [
  { name: 'Image Classification', desc: 'Single and multi-label recognition using CNNs and Vision Transformers.' },
  { name: 'Object Detection', desc: 'Bounding-box localization and counting across real-world scenes.' },
  { name: 'Image Segmentation', desc: 'Semantic and instance masks for precise region measurement.' },
  { name: 'Optical Character Recognition (OCR)', desc: 'Extracting structured text and tables from scanned research documents.' },
  { name: 'Image Similarity', desc: 'Visual embeddings and nearest-neighbor retrieval for dataset curation.' },
  { name: 'Video Analysis', desc: 'Frame sampling, action recognition, and temporal event indexing.' },
  { name: 'Object Tracking', desc: 'Persistent ID association across consecutive video frames.' },
  { name: 'Satellite Image Analysis', desc: 'Land-cover classification and environmental change indicators.' },
  { name: 'Geospatial Computer Vision', desc: 'Coordinate-aware raster pipelines supporting DataStatViz mapping.' },
];

export default function ComputerVisionPage() {
  const cvProjects = PROJECTS.filter((p) => p.labSlug === 'computer-vision');

  return (
    <div>
      <PageHeader
        eyebrow="AI Laboratory · Visual & Geospatial Perception"
        title="Computer Vision Laboratory"
        description="Research tracks connecting deep visual models with document OCR, object tracking, and Earth-observation satellite analysis aligned with the DataStatViz platform."
        accent="cyan"
        badge="Planned Inference"
        breadcrumbs={[{ label: 'AI Labs', href: '/labs' }, { label: 'Computer Vision' }]}
      />

      <section className="wda-container py-10 space-y-10">
        <PrototypeBanner
          title="Demo Upload Slot Reserved"
          message="No computer vision inference server is connected yet. Image uploads are disabled until a sandboxed Python vision worker and strict file-validation middleware are deployed."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CV_TOPICS.map((t) => (
            <div key={t.name} className="wda-card p-5">
              <AccentPill label="Vision Track" accent="cyan" />
              <h2 className="font-editorial mt-2 text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                {t.name}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {t.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Future upload zone placeholder + confusion matrix preview */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div
              className="wda-card flex h-full flex-col items-center justify-center border-dashed p-8 text-center"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface-inset)' }}
            >
              <UploadCloud className="mb-3 h-10 w-10" style={{ color: 'var(--ai-cyan)' }} aria-hidden="true" />
              <h3 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                Future Image Experiment Workspace
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Reserved UI slot for uploading test images or GeoTIFF patches for classification,
                OCR, or segmentation once backend GPU workers are configured.
              </p>
              <span className="wda-demo-pill mt-4">Uploads Disabled in Preview</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ConfusionMatrixChart />
          </div>
        </div>

        <div>
          <SectionHeader accent="cyan" eyebrow="Lab Projects" title="Computer vision roadmap" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {cvProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
