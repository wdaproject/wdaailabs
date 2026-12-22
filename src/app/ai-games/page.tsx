import type { Metadata } from 'next';
import { Cpu, Gamepad2, Globe } from 'lucide-react';
import { AccentPill, DemoBadge, PageHeader, SectionHeader } from '@/components/ui/Primitives';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { PROJECTS } from '@/lib/data/projects';

export const metadata: Metadata = {
  title: 'AI Games Laboratory',
  description:
    'Reinforcement learning, search algorithms, evolutionary methods, and the dual-track Snake AI roadmap bridging WDA AI Labs with WDA Web Programs.',
};

const GAMES = [
  { name: 'Snake AI', desc: 'Flagship dual-track RL & neuroevolution environment (Browser + Python).' },
  { name: 'Chess AI', desc: 'Search trees, evaluation heuristics, alpha-beta pruning, and MCTS studies.' },
  { name: 'Sudoku-Solving AI', desc: 'Constraint propagation, backtracking, and hybrid neural-symbolic solvers.' },
  { name: 'Tic-Tac-Toe AI', desc: 'Exact Minimax baseline for demonstrating optimal play and game trees.' },
  { name: 'Maze-Solving AI', desc: 'Pathfinding comparisons across BFS/A*, tabular Q-learning, and policy nets.' },
  { name: 'Racing Game AI', desc: 'Continuous control, raycast sensors, and evolutionary track adaptation.' },
  { name: 'Platform Game AI', desc: 'Sparse-reward exploration, curriculum design, and frame-stacked policies.' },
  { name: 'RL Sandbox Experiments', desc: 'Reward shaping, variance analysis, and episode return plotting in D3.js.' },
];

const ALGORITHMS = [
  'Minimax',
  'Alpha-beta pruning',
  'Monte Carlo Tree Search (MCTS)',
  'Q-learning',
  'Deep Q-Networks (DQN)',
  'Policy Gradient',
  'Proximal Policy Optimization (PPO)',
  'Genetic Algorithms',
  'Evolutionary Algorithms',
];

export default function AIGamesPage() {
  const gameProjects = PROJECTS.filter((p) => p.labSlug === 'ai-games');

  return (
    <div>
      <PageHeader
        eyebrow="AI Laboratory · Planning & Reinforcement Learning"
        title="AI Games Laboratory"
        description="Building agents that search, plan, evolve, and learn to play interactive games — designed to connect directly with WDA Web Programs (Platform 05)."
        accent="green"
        badge="Dual-Track Roadmap"
        breadcrumbs={[{ label: 'AI Labs', href: '/labs' }, { label: 'AI Games' }]}
      />

      <section className="wda-container py-10 space-y-10">
        {/* Dual-track Snake AI Spotlight */}
        <div className="wda-card overflow-hidden" style={{ borderColor: 'var(--wda-green)' }}>
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3 text-xs"
            style={{ backgroundColor: 'var(--wda-green-soft)', borderColor: 'var(--border)', color: 'var(--wda-green-text)' }}
          >
            <span className="inline-flex items-center gap-2 font-mono font-semibold uppercase tracking-wider">
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              Featured Future Project · Snake AI
            </span>
            <DemoBadge label="Planned Dual Implementation" />
          </div>
          <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
            <div className="rounded-md border p-5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-inset)' }}>
              <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold" style={{ color: 'var(--wda-blue-text)' }}>
                <Globe className="h-4 w-4" aria-hidden="true" />
                Track 1 · Browser Implementation
              </div>
              <h3 className="font-editorial text-lg font-bold" style={{ color: 'var(--ink)' }}>
                TypeScript + JavaScript + TensorFlow.js
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Interactive client-side simulation allowing visitors on WDA Web Programs to observe
                policy training, inspect state sensors, and visualize reward trends in D3.js with no
                backend compute required.
              </p>
            </div>
            <div className="rounded-md border p-5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-inset)' }}>
              <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold" style={{ color: 'var(--wda-green-text)' }}>
                <Cpu className="h-4 w-4" aria-hidden="true" />
                Track 2 · Desktop Research Engine
              </div>
              <h3 className="font-editorial text-lg font-bold" style={{ color: 'var(--ink)' }}>
                Python + PyTorch / RL Frameworks
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Headless batch trainer using the exact same observation vector for longer DQN, PPO,
                and evolutionary sweeps, reproducible seed tracking, and weight export.
              </p>
            </div>
          </div>
        </div>

        {/* Games grid */}
        <div>
          <SectionHeader accent="green" eyebrow="Environments" title="Game AI research tracks" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GAMES.map((game) => (
              <div key={game.name} className="wda-card p-4">
                <AccentPill label="Planned" accent="green" />
                <h3 className="font-editorial mt-2 text-base font-semibold" style={{ color: 'var(--ink)' }}>
                  {game.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {game.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Algorithms */}
        <div className="wda-card p-6">
          <SectionHeader
            accent="indigo"
            eyebrow="Methods"
            title="Core search, RL & evolutionary algorithms"
            description="Selected algorithm families studied inside the AI Games Laboratory."
          />
          <div className="flex flex-wrap gap-2">
            {ALGORITHMS.map((algo) => (
              <span
                key={algo}
                className="rounded-md border px-3 py-1.5 font-mono text-xs font-medium"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface-inset)',
                  color: 'var(--ink)',
                }}
              >
                {algo}
              </span>
            ))}
          </div>
        </div>

        <div>
          <SectionHeader accent="green" eyebrow="Related Project" title="Active roadmap entry" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {gameProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
