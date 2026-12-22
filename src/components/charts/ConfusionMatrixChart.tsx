'use client';

import { useState } from 'react';
import { ILLUSTRATIVE_CONFUSION_MATRIX } from '@/lib/data/illustrativeCharts';
import { ChartContainer } from './ChartContainer';

export function ConfusionMatrixChart() {
  const { labels, matrix } = ILLUSTRATIVE_CONFUSION_MATRIX;
  const maxVal = 45;
  const [selected, setSelected] = useState<{ r: number; c: number } | null>(null);

  return (
    <ChartContainer
      title="Confusion Matrix Template"
      subtitle="Multi-class classification diagnostic built for future CV and tabular ML experiments."
    >
      <div className="wda-scroll-x">
        <div className="min-w-[290px]">
          <div className="mb-2 text-center font-mono text-[11px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            Predicted Class →
          </div>
          <div className="grid grid-cols-[72px_repeat(4,minmax(0,1fr))] gap-1.5">
            <div className="flex items-end justify-end pr-2 font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>
              Actual ↓
            </div>
            {labels.map((label) => (
              <div
                key={`h-${label}`}
                className="truncate text-center font-mono text-[11px] font-medium"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {label}
              </div>
            ))}

            {matrix.map((row, r) => (
              <div key={`row-${labels[r]}`} className="contents">
                <div
                  className="flex items-center justify-end pr-2 font-mono text-[11px] font-medium"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {labels[r]}
                </div>
                {row.map((val, c) => {
                  const intensity = Math.max(0.08, Math.min(1, val / maxVal));
                  const isDiagonal = r === c;
                  const isSelected = selected?.r === r && selected?.c === c;
                  const bg = isDiagonal
                    ? `color-mix(in srgb, var(--wda-blue) ${Math.round(intensity * 85)}%, var(--surface))`
                    : `color-mix(in srgb, var(--ai-violet) ${Math.round(intensity * 70)}%, var(--surface))`;
                  return (
                    <button
                      key={`cell-${r}-${c}`}
                      type="button"
                      onClick={() => setSelected({ r, c })}
                      className="flex aspect-[4/3] cursor-pointer items-center justify-center rounded border font-mono text-sm font-semibold tabular-nums"
                      style={{
                        backgroundColor: bg,
                        borderColor: isSelected ? 'var(--ink)' : 'var(--border)',
                        color: isDiagonal && intensity > 0.5 ? '#ffffff' : 'var(--ink)',
                      }}
                      aria-label={`Actual ${labels[r]}, predicted ${labels[c]}: ${val} illustrative samples`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
            {selected
              ? `Selected cell: Actual ${labels[selected.r]} predicted as ${labels[selected.c]} (${matrix[selected.r][selected.c]} synthetic samples).`
              : 'Click any cell to inspect actual vs. predicted counts.'}
          </p>
        </div>
      </div>
    </ChartContainer>
  );
}
