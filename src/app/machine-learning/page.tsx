import type { Metadata } from 'next';
import Link from 'next/link';
import { ConfusionMatrixChart } from '@/components/charts/ConfusionMatrixChart';
import { DatasetDistributionChart } from '@/components/charts/DatasetDistributionChart';
import { FeatureImportanceChart } from '@/components/charts/FeatureImportanceChart';
import { NeuralNetworkDiagram } from '@/components/charts/NeuralNetworkDiagram';
import { TrainingCurvesChart } from '@/components/charts/TrainingCurvesChart';
import { AccentPill, PageHeader, SectionHeader } from '@/components/ui/Primitives';
import { ProjectCard, PrototypeBanner } from '@/components/ui/ProjectCard';
import { ML_FRAMEWORKS } from '@/lib/data/labs';
import { PROJECTS } from '@/lib/data/projects';

export const metadata: Metadata = {
  title: 'Machine Learning & Deep Learning Lab',
  description:
    'Classical ML, deep learning, reinforcement learning, core frameworks, and reusable D3.js training diagnostic charts.',
};

const ML_DOMAINS = [
  { group: 'Learning Paradigms', items: ['Supervised learning', 'Unsupervised learning', 'Semi-supervised learning', 'Reinforcement learning'] },
  { group: 'Model Families', items: ['Classical machine learning', 'Deep learning', 'Neural networks', 'Recommendation systems'] },
  { group: 'Core Tasks', items: ['Classification', 'Regression', 'Clustering', 'Dimensionality reduction', 'Time-series forecasting', 'Anomaly detection'] },
];

export default function MachineLearningPage() {
  const mlProjects = PROJECTS.filter((p) => p.labSlug === 'machine-learning');

  return (
    <div>
      <PageHeader
        eyebrow="AI Laboratory · Statistical & Neural Modeling"
        title="Machine Learning & Deep Learning Lab"
        description="Structured coverage of classical learning, neural architectures, and training diagnostics — using reusable D3.js visualizations exclusively across the WDA ecosystem."
        accent="indigo"
        badge="Illustrative Charts"
        breadcrumbs={[{ label: 'AI Labs', href: '/labs' }, { label: 'Machine Learning' }]}
      />

      <section className="wda-container py-10 space-y-8">
        <PrototypeBanner
          title="Illustrative Visualization Templates"
          message="All D3.js curves, confusion matrix counts, feature rankings, and histogram bins below use deterministic synthetic preview data to validate chart layout and responsiveness. They are not outputs from completed model training runs."
        />

        {/* Core Domains */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {ML_DOMAINS.map((block) => (
            <div key={block.group} className="wda-card p-5">
              <h2 className="font-editorial text-lg font-bold" style={{ color: 'var(--ink)' }}>
                {block.group}
              </h2>
              <ul className="mt-3 space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {block.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--ai-indigo)' }} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Frameworks */}
        <div>
          <SectionHeader
            accent="indigo"
            eyebrow="Target Stack"
            title="Core ML & deep learning frameworks"
            description="Libraries are installed incrementally as experiments require them rather than bloating the web frontend."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ML_FRAMEWORKS.map((fw) => (
              <div key={fw.name} className="wda-card flex flex-col p-4">
                <AccentPill label={fw.role} accent={fw.accent} />
                <h3 className="font-editorial mt-2 text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                  {fw.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {fw.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D3.js Diagnostic Charts Suite */}
      <section
        className="border-y py-12"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
      >
        <div className="wda-container space-y-6">
          <SectionHeader
            accent="blue"
            eyebrow="D3.js Visualization Suite"
            title="Reusable experiment diagnostics"
            description="Responsive, theme-aware D3.js components prepared for future Python training pipelines."
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <TrainingCurvesChart defaultMetric="loss" />
            <TrainingCurvesChart defaultMetric="accuracy" />
            <ConfusionMatrixChart />
            <FeatureImportanceChart />
            <DatasetDistributionChart />
            <div className="wda-card flex flex-col justify-between p-5">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                    Conceptual Layer Topology
                  </h3>
                  <span className="wda-demo-pill">Interactive SVG</span>
                </div>
                <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
                  Interactive node-and-edge sketch for inspecting feed-forward connectivity.
                </p>
              </div>
              <div className="mt-3">
                <NeuralNetworkDiagram compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wda-container py-12">
        <SectionHeader
          accent="indigo"
          eyebrow="Lab Projects"
          title="Machine learning experiments"
          action={
            <Link href="/projects" className="wda-btn-secondary">
              Full Projects Catalogue
            </Link>
          }
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {mlProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
