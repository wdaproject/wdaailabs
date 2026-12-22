import type { Metadata } from 'next';
import Link from 'next/link';
import { LLMPlaygroundPrototype } from '@/components/llm/LLMPlaygroundPrototype';
import { PageHeader, SectionHeader } from '@/components/ui/Primitives';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { LLM_CATEGORIES } from '@/lib/data/labs';
import { PROJECTS } from '@/lib/data/projects';

export const metadata: Metadata = {
  title: 'LLM Studio & Laboratory',
  description:
    'Explore LLM fundamentals, chatbot experiments, RAG, embeddings, local LLMs, model evaluation, and an explicitly labelled LLM playground prototype.',
};

export default function LLMStudioPage() {
  const llmProjects = PROJECTS.filter(
    (p) => p.labSlug === 'llm-studio' || p.isChatbotExperiment,
  );

  return (
    <div>
      <PageHeader
        eyebrow="AI Laboratory · Language Models"
        title="LLM Studio & Laboratory"
        description="A structured workspace for exploring large language models, designing grounded chatbots, comparing open and commercial backends, and preparing reproducible prompt and RAG evaluation workflows."
        accent="violet"
        badge="Prototype Workbench"
        breadcrumbs={[{ label: 'AI Labs', href: '/labs' }, { label: 'LLM Studio' }]}
        actions={
          <Link href="/models" className="wda-btn-secondary">
            Browse Model Catalogue
          </Link>
        }
      />

      {/* Prototype Playground */}
      <section className="wda-container py-10 sm:py-12">
        <SectionHeader
          accent="violet"
          eyebrow="Interactive Interface Prototype"
          title="LLM Playground & Comparison Layout"
          description="Test prompt structure, parameter controls, and approximate token counts locally before server-side provider adapters are connected."
        />
        <LLMPlaygroundPrototype />
      </section>

      {/* 14 LLM Categories */}
      <section
        className="border-y py-12"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
      >
        <div className="wda-container">
          <SectionHeader
            accent="violet"
            eyebrow="Curriculum & Research Taxonomy"
            title="14 LLM Laboratory Categories"
            description="Every major engineering discipline required to build reliable, verifiable language-model systems."
          />
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {LLM_CATEGORIES.map((cat, idx) => (
              <div key={cat.name} className="wda-card p-4">
                <span className="font-mono text-[10.5px] font-semibold" style={{ color: 'var(--ai-violet-text)' }}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-editorial mt-1 text-base font-semibold" style={{ color: 'var(--ink)' }}>
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {cat.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chatbot & LLM Project Catalogue */}
      <section className="wda-container py-12">
        <SectionHeader
          accent="blue"
          eyebrow="Experiment Catalogue"
          title="Chatbot & LLM experiments"
          description="Planned and experimental projects tracking target models, technologies, categories, and current status."
          action={
            <Link href="/projects" className="wda-btn-secondary">
              All Projects
            </Link>
          }
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {llmProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
