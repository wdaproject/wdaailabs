import type { Metadata } from 'next';
import Link from 'next/link';
import { AudioLines, Code2, Film, Image as ImageIcon, Layers } from 'lucide-react';
import { AccentPill, PageHeader, SectionHeader } from '@/components/ui/Primitives';
import { PrototypeBanner } from '@/components/ui/ProjectCard';
import { ACCENT_TOKENS } from '@/lib/constants/brand';

export const metadata: Metadata = {
  title: 'Generative AI Laboratory',
  description:
    'Research structure for image generation, video generation, audio AI, coding AI, and multimodal reasoning models.',
};

const MODALITIES = [
  {
    id: 'image',
    title: 'Image Generation & Editing',
    icon: ImageIcon,
    accent: 'violet' as const,
    description:
      'Studying latent diffusion pipelines, conditioning controls, inpainting, and visual understanding models.',
    topics: [
      'Text-to-image',
      'Image-to-image',
      'Image editing',
      'Diffusion models',
      'Image understanding',
    ],
  },
  {
    id: 'video',
    title: 'Video Generation & Understanding',
    icon: Film,
    accent: 'cyan' as const,
    description:
      'Tracking temporal coherence, frame-level comprehension, and automated summarization workflows for research footage.',
    topics: [
      'Text-to-video',
      'Image-to-video',
      'Video understanding',
      'Video summarization',
    ],
  },
  {
    id: 'audio',
    title: 'Audio & Speech AI',
    icon: AudioLines,
    accent: 'green' as const,
    description:
      'Speech recognition for interview transcription, neural text-to-speech synthesis, music experiments, and acoustic classification.',
    topics: [
      'Text-to-speech',
      'Speech-to-text',
      'Music generation',
      'Audio classification',
    ],
  },
  {
    id: 'coding',
    title: 'Coding AI & Developer Assistants',
    icon: Code2,
    accent: 'blue' as const,
    description:
      'Evaluating code synthesis, explanation, root-cause debugging, automated review checklists, and safe repository editing.',
    topics: [
      'Code generation',
      'Code explanation',
      'Debugging',
      'Code review',
      'AI programming assistants',
    ],
  },
  {
    id: 'multimodal',
    title: 'Multimodal AI Systems',
    icon: Layers,
    accent: 'indigo' as const,
    description:
      'Cross-modal reasoning connecting charts, tables, screenshots, spoken audio, and video timelines inside unified models.',
    topics: [
      'Vision-language models',
      'Audio-language models',
      'Video understanding',
      'Multimodal reasoning',
    ],
  },
];

export default function GenerativeAIPage() {
  return (
    <div>
      <PageHeader
        eyebrow="AI Laboratory · Creative & Multimodal Synthesis"
        title="Generative AI Laboratory"
        description="Structured research coverage across image, video, audio, code generation, and multimodal intelligence — built with reusable experiment cards ready for future GPU workers and API integrations."
        accent="violet"
        badge="Architecture Ready"
        breadcrumbs={[{ label: 'AI Labs', href: '/labs' }, { label: 'Generative AI' }]}
        actions={
          <Link href="/models" className="wda-btn-secondary">
            View Model References
          </Link>
        }
      />

      <section className="wda-container py-10">
        <PrototypeBanner
          title="Compute-Gated Lab"
          message="Diffusion, video, and audio inference require external APIs or dedicated GPU environments. No generative media model is currently running on this initial website deployment."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MODALITIES.map((mod) => {
            const Icon = mod.icon;
            const token = ACCENT_TOKENS[mod.accent];
            return (
              <article key={mod.id} id={mod.id} className="wda-card flex h-full flex-col p-6">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md"
                    style={{ backgroundColor: token.soft, color: token.text }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <AccentPill label="Planned Track" accent={mod.accent} />
                </div>
                <h2 className="font-editorial text-xl font-bold" style={{ color: 'var(--ink)' }}>
                  {mod.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {mod.description}
                </p>
                <ul className="mt-4 space-y-1.5 border-t pt-3 text-xs" style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}>
                  {mod.topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: token.color }} aria-hidden="true" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="border-t py-12"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
      >
        <div className="wda-container">
          <SectionHeader
            accent="violet"
            eyebrow="Planned Output Gallery"
            title="Experiment listing template"
            description="When media generation experiments are executed and verified, outputs will be catalogued with exact prompts, model versions, seeds, and provenance."
          />
          <div className="wda-card overflow-x-auto">
            <table className="wda-table">
              <thead>
                <tr>
                  <th>Modality</th>
                  <th>Planned Experiment</th>
                  <th>Target Stack</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Image</td>
                  <td>Reproducible seed-locked prompt matrix</td>
                  <td className="font-mono text-xs">PyTorch / Diffusers</td>
                  <td>Planned</td>
                </tr>
                <tr>
                  <td>Audio</td>
                  <td>Research talk transcription &amp; timestamp indexing</td>
                  <td className="font-mono text-xs">Whisper (local target)</td>
                  <td>Planned</td>
                </tr>
                <tr>
                  <td>Coding</td>
                  <td>Automated diff-review checklist evaluation</td>
                  <td className="font-mono text-xs">LLM Studio Adapter</td>
                  <td>Researching</td>
                </tr>
                <tr>
                  <td>Multimodal</td>
                  <td>Chart &amp; table comprehension error audit</td>
                  <td className="font-mono text-xs">Vision-Language API</td>
                  <td>Planned</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
