'use client';

import { useMemo, useState } from 'react';
import { Columns2, Lock, RotateCcw, Send, SlidersHorizontal, Sparkles } from 'lucide-react';
import { estimateTokensRough } from '@/lib/utils/helpers';
import { PrototypeBanner } from '@/components/ui/ProjectCard';

const PLANNED_MODELS = [
  { id: 'openai-gpt', label: 'OpenAI GPT (Server Adapter Planned)', provider: 'OpenAI' },
  { id: 'anthropic-claude', label: 'Anthropic Claude (Server Adapter Planned)', provider: 'Anthropic' },
  { id: 'google-gemini', label: 'Google Gemini (Server Adapter Planned)', provider: 'Google' },
  { id: 'ollama-local', label: 'Local LLM via Ollama (Offline Target)', provider: 'Ollama' },
];

const PROMPT_TEMPLATES = [
  {
    name: 'Data Integrity Review',
    system:
      'You are a rigorous WDA research assistant. Separate verified calculations from hypotheses and never invent citations.',
    user: 'Outline checks needed before reporting a correlation between two country-level indicators.',
  },
  {
    name: 'RAG Citation Check',
    system:
      'Answer strictly from retrieved source passages. State "Insufficient evidence" if the context does not support a claim.',
    user: 'Summarize the retrieval recall formula and explain why abstention tests matter.',
  },
  {
    name: 'ML Baseline Audit',
    system:
      'Review machine learning experiment designs for temporal leakage, class imbalance, and missing baseline comparisons.',
    user: 'Critique a random 80/20 split applied to daily financial price data.',
  },
];

export function LLMPlaygroundPrototype() {
  const [selectedModel, setSelectedModel] = useState(PLANNED_MODELS[0].id);
  const [comparisonMode, setComparisonMode] = useState(false);
  const [secondaryModel, setSecondaryModel] = useState(PLANNED_MODELS[3].id);
  const [systemPrompt, setSystemPrompt] = useState(PROMPT_TEMPLATES[0].system);
  const [userPrompt, setUserPrompt] = useState(PROMPT_TEMPLATES[0].user);
  const [temperature, setTemperature] = useState(0.2);
  const [maxTokens, setMaxTokens] = useState(1024);
  const [topP, setTopP] = useState(0.9);
  const [stagedPayload, setStagedPayload] = useState<{
    timestampLabel: string;
    model: string;
    compareWith?: string;
    prompt: string;
    tokens: number;
  } | null>(null);

  const systemTokens = useMemo(() => estimateTokensRough(systemPrompt), [systemPrompt]);
  const userTokens = useMemo(() => estimateTokensRough(userPrompt), [userPrompt]);
  const totalInputTokens = systemTokens + userTokens;

  const handleStageRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userPrompt.trim()) return;
    setStagedPayload({
      timestampLabel: 'Staged locally (no network request sent)',
      model: PLANNED_MODELS.find((m) => m.id === selectedModel)?.label ?? selectedModel,
      compareWith: comparisonMode
        ? PLANNED_MODELS.find((m) => m.id === secondaryModel)?.label ?? secondaryModel
        : undefined,
      prompt: userPrompt.trim(),
      tokens: totalInputTokens,
    });
  };

  return (
    <div className="space-y-4">
      <PrototypeBanner
        title="Interface Prototype — No Live Model Connected"
        message="This workbench previews the future LLM Studio request builder, system prompt editor, parameter controls, and model-comparison layout. Submitting a prompt stages a local request preview only and never fabricates an AI answer."
      />

      <div className="wda-card overflow-hidden">
        {/* Toolbar */}
        <div
          className="flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--ink)' }}>
              <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--ai-violet)' }} aria-hidden="true" />
              LLM Studio Request Workbench
            </span>
            <span className="wda-demo-pill">Offline Preview</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setComparisonMode((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium"
              style={{
                borderColor: comparisonMode ? 'var(--ai-violet)' : 'var(--border-strong)',
                backgroundColor: comparisonMode ? 'var(--ai-violet-soft)' : 'var(--surface)',
                color: comparisonMode ? 'var(--ai-violet-text)' : 'var(--ink-secondary)',
              }}
            >
              <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
              {comparisonMode ? 'Comparison Layout On' : 'Enable Comparison Layout'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSystemPrompt(PROMPT_TEMPLATES[0].system);
                setUserPrompt('');
                setStagedPayload(null);
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Configuration sidebar */}
          <div
            className="space-y-4 border-b p-4 lg:col-span-4 lg:border-b-0 lg:border-r"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-inset)' }}
          >
            <div>
              <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Primary Target Model
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="wda-input text-xs"
              >
                {PLANNED_MODELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            {comparisonMode && (
              <div>
                <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                  Comparison Target Model
                </label>
                <select
                  value={secondaryModel}
                  onChange={(e) => setSecondaryModel(e.target.value)}
                  className="wda-input text-xs"
                >
                  {PLANNED_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <span className="mb-1.5 block text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                Prompt Templates
              </span>
              <div className="flex flex-wrap gap-1.5">
                {PROMPT_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.name}
                    type="button"
                    onClick={() => {
                      setSystemPrompt(tpl.system);
                      setUserPrompt(tpl.user);
                      setStagedPayload(null);
                    }}
                    className="cursor-pointer rounded border px-2 py-1 text-[11px] font-medium hover:bg-[var(--surface)]"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-secondary)',
                      backgroundColor: 'var(--bg-subtle)',
                    }}
                  >
                    {tpl.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
              <div>
                <div className="mb-1 flex justify-between text-xs tabular-nums">
                  <span style={{ color: 'var(--ink-secondary)' }}>Temperature</span>
                  <span className="font-mono font-semibold" style={{ color: 'var(--ink)' }}>
                    {temperature.toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1.5}
                  step={0.05}
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full accent-[var(--ai-violet)]"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs tabular-nums">
                  <span style={{ color: 'var(--ink-secondary)' }}>Top-P</span>
                  <span className="font-mono font-semibold" style={{ color: 'var(--ink)' }}>
                    {topP.toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.05}
                  value={topP}
                  onChange={(e) => setTopP(Number(e.target.value))}
                  className="w-full accent-[var(--ai-violet)]"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs tabular-nums">
                  <span style={{ color: 'var(--ink-secondary)' }}>Max Output Tokens</span>
                  <span className="font-mono font-semibold" style={{ color: 'var(--ink)' }}>
                    {maxTokens}
                  </span>
                </div>
                <input
                  type="range"
                  min={128}
                  max={4096}
                  step={128}
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(Number(e.target.value))}
                  className="w-full accent-[var(--wda-blue)]"
                />
              </div>
            </div>

            <div
              className="rounded-md border p-2.5 text-[11px] leading-relaxed"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-muted)',
              }}
            >
              <div className="mb-1 flex items-center gap-1.5 font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                <Lock className="h-3 w-3" aria-hidden="true" />
                API Key Boundary
              </div>
              Keys remain strictly on the backend server via environment variables — never stored in
              browser local storage or <code>NEXT_PUBLIC_*</code> vars.
            </div>
          </div>

          {/* Prompt + Staged Response Area */}
          <form onSubmit={handleStageRequest} className="flex flex-col gap-4 p-4 lg:col-span-8">
            <div>
              <div className="mb-1 flex items-center justify-between">
                <label htmlFor="sys-prompt" className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                  System Prompt
                </label>
                <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                  ~{systemTokens} est. tokens
                </span>
              </div>
              <textarea
                id="sys-prompt"
                rows={2}
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
                className="wda-input font-mono text-xs"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label htmlFor="user-prompt" className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                  Experiment Prompt
                </label>
                <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                  ~{userTokens} est. tokens
                </span>
              </div>
              <textarea
                id="user-prompt"
                rows={3}
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                placeholder="Write a test prompt to preview the request schema and rough token estimate..."
                className="wda-input text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-3 font-mono text-[11px] tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                <span>Input est.: <strong style={{ color: 'var(--ink)' }}>{totalInputTokens}</strong> tok</span>
                <span>Budget cap: <strong style={{ color: 'var(--ink)' }}>{maxTokens}</strong> tok</span>
                <span>History: <strong>Not persisted</strong></span>
              </div>
              <button type="submit" className="wda-btn-primary">
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Stage Request Payload
              </button>
            </div>

            {/* Output slots */}
            <div className={`grid gap-3 border-t pt-4 ${comparisonMode ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`} style={{ borderColor: 'var(--border-subtle)' }}>
              <div
                className="rounded-md border p-3.5"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
              >
                <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                    Primary Output Slot
                  </span>
                  <span className="font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                    Adapter Disconnected
                  </span>
                </div>
                {stagedPayload ? (
                  <pre className="wda-code-block whitespace-pre-wrap text-[11.5px]">
{JSON.stringify(
  {
    endpoint: '/api/v1/llm/invoke/ (planned)',
    model: selectedModel,
    temperature,
    top_p: topP,
    max_tokens: maxTokens,
    estimated_input_tokens: stagedPayload.tokens,
    status: 'STAGED_ONLY_NO_LIVE_MODEL',
  },
  null,
  2,
)}
                  </pre>
                ) : (
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    No live LLM is connected in this initial deployment. Click &ldquo;Stage Request
                    Payload&rdquo; to inspect the normalized JSON contract planned for the Django
                    REST / Node.js backend proxy.
                  </p>
                )}
              </div>

              {comparisonMode && (
                <div
                  className="rounded-md border p-3.5"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                      Comparison Output Slot
                    </span>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                      {secondaryModel}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    Side-by-side comparison slot ready for replaying the exact same prompt and
                    system instructions across a second provider or local Ollama model once backend
                    adapters are enabled.
                  </p>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
