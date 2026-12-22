'use client';

import { useState } from 'react';
import {
  Activity,
  BarChart3,
  BookMarked,
  Bot,
  Database,
  FileText,
  FlaskConical,
  FolderKanban,
  GitBranch,
  KeyRound,
  LayoutDashboard,
  Lock,
  Settings,
} from 'lucide-react';
import { AccentPill } from '@/components/ui/Primitives';
import { PrototypeBanner } from '@/components/ui/ProjectCard';

const DASHBOARD_MODULES = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, table: 'lab_summary_view', summary: 'Central workspace summarizing active experiments, pending agent reviews, and recent notebook edits.' },
  { id: 'experiments', label: 'My Experiments', icon: FlaskConical, table: 'experiments', summary: 'Create, tag, and track hypotheses, code commits, random seeds, and verification states.' },
  { id: 'chatbots', label: 'My Chatbots', icon: Bot, table: 'chatbot_configs', summary: 'Version-controlled system prompts, tool permissions, retrieval collections, and guardrails.' },
  { id: 'models', label: 'Model Configs', icon: Settings, table: 'model_configs', summary: 'Non-secret model parameters (temperature, top-p, max tokens, context limits) per environment.' },
  { id: 'training', label: 'Training Runs', icon: Activity, table: 'training_runs', summary: 'Epoch-level loss/accuracy logs ingested from separable Python PyTorch/TensorFlow workers.' },
  { id: 'evaluations', label: 'Evaluation Reports', icon: BarChart3, table: 'evaluations', summary: 'Structured benchmark rubrics, regression diffs, and abstention checks rendered in D3.js.' },
  { id: 'notes', label: 'Research Notes', icon: BookMarked, table: 'research_notes', summary: 'Private markdown research notebooks with optional promotion to the public Research & Blog section.' },
  { id: 'datasets', label: 'Datasets', icon: Database, table: 'dataset_metadata', summary: 'CSV/JSON provenance manifests, schema hashes, and revision tracking linked to WDA datasets.' },
  { id: 'versions', label: 'Model Versions', icon: GitBranch, table: 'model_versions', summary: 'Immutable checkpoint registry separating baseline, experimental, and approved WDA artifacts.' },
  { id: 'projects', label: 'Project Management', icon: FolderKanban, table: 'ai_projects', summary: 'Toggle public vs. private visibility, update status stages, and attach documentation links.' },
  { id: 'api', label: 'API Configuration', icon: KeyRound, table: 'server_env_refs', summary: 'Displays health/status flags only. Actual provider API keys never leave server-side env storage.' },
  { id: 'usage', label: 'Usage Statistics', icon: FileText, table: 'usage_ledger', summary: 'Token counts, latency percentiles, and rate-limit monitoring across configured backend adapters.' },
] as const;

export function DashboardPreviewClient() {
  const [activeId, setActiveId] = useState<string>('overview');
  const active = DASHBOARD_MODULES.find((m) => m.id === activeId) ?? DASHBOARD_MODULES[0];
  const ActiveIcon = active.icon;

  return (
    <div className="space-y-6">
      <PrototypeBanner
        title="Authentication Not Connected — Architecture Preview"
        message="This private developer dashboard route renders only structural frontend blueprints. Once the backend (Django REST or Node.js/Express) and Supabase authentication are deployed, all routes and API calls behind /dashboard will require verified session tokens. Zero private data, credentials, or secrets are stored here."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <div className="wda-card overflow-hidden">
            <div
              className="flex items-center justify-between border-b px-4 py-3 text-xs font-semibold"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)', color: 'var(--ink)' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" style={{ color: 'var(--ai-violet)' }} aria-hidden="true" />
                Planned Modules (12)
              </span>
              <span className="wda-demo-pill">Locked</span>
            </div>
            <nav aria-label="Planned dashboard modules" className="grid grid-cols-2 gap-1 p-2 lg:grid-cols-1">
              {DASHBOARD_MODULES.map((mod) => {
                const Icon = mod.icon;
                const isActive = mod.id === activeId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveId(mod.id)}
                    className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left text-xs font-medium"
                    style={{
                      backgroundColor: isActive ? 'var(--ai-violet-soft)' : 'transparent',
                      color: isActive ? 'var(--ai-violet-text)' : 'var(--ink-secondary)',
                    }}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{mod.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Workspace Preview */}
        <div className="lg:col-span-9 space-y-5">
          <div className="wda-card p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <AccentPill label="Planned Auth-Gated Workspace" accent="violet" />
              <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                Planned table: <code>{active.table}</code>
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md"
                style={{ backgroundColor: 'var(--ai-violet-soft)', color: 'var(--ai-violet-text)' }}
              >
                <ActiveIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
                  {active.label}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {active.summary}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { label: 'Auth Provider', value: 'Pending', sub: 'Supabase Auth / JWT' },
                { label: 'Database', value: 'Planned', sub: 'Isolated PostgreSQL' },
                { label: 'Backend Mode', value: 'Agnostic', sub: 'Django DRF or Express' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-md border p-4"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-inset)' }}
                >
                  <p className="font-mono text-[10.5px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                    {stat.label}
                  </p>
                  <p className="font-editorial mt-1 text-xl font-bold" style={{ color: 'var(--ink)' }}>
                    {stat.value}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    {stat.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="wda-card p-6">
            <h3 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
              Planned Security &amp; Access Controls
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2" style={{ color: 'var(--ink-secondary)' }}>
              <li>• Public visitors cannot access private projects or notes</li>
              <li>• Row-Level Security (RLS) enforced inside Supabase PostgreSQL</li>
              <li>• Server-side input validation &amp; rate limiting</li>
              <li>• Zero provider API secrets stored in client localStorage</li>
              <li>• Audit trail for WDA Data Analysis Agent approval clicks</li>
              <li>• Structured error handling &amp; redacted logging</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
