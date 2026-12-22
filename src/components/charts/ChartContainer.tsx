'use client';

import type { ReactNode } from 'react';
import { exportRowsAsCsv } from '@/lib/utils/helpers';

interface ChartContainerProps {
  title: string;
  subtitle?: string;
  badge?: string;
  sourceLabel?: string;
  controls?: ReactNode;
  csvFilename?: string;
  csvColumns?: string[];
  csvRows?: Record<string, string | number | boolean | null | undefined>[];
  children: ReactNode;
  className?: string;
}

export function ChartContainer({
  title,
  subtitle,
  badge = 'Illustrative Demo',
  sourceLabel = 'Deterministic synthetic preview data (not a completed training run)',
  controls,
  csvFilename,
  csvColumns,
  csvRows,
  children,
  className = '',
}: ChartContainerProps) {
  const canExport = Boolean(csvFilename && csvColumns?.length && csvRows?.length);

  return (
    <figure className={`wda-card flex flex-col p-4 sm:p-5 ${className}`}>
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className="font-editorial text-base font-semibold leading-snug sm:text-lg"
              style={{ color: 'var(--ink)' }}
            >
              {title}
            </h3>
            <span className="wda-demo-pill">{badge}</span>
          </div>
          {subtitle && (
            <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
              {subtitle}
            </p>
          )}
        </div>
        {controls && <div className="flex shrink-0 flex-wrap items-center gap-2">{controls}</div>}
      </div>

      <div className="relative w-full min-w-0 flex-1">{children}</div>

      <figcaption
        className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[11px]"
        style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
      >
        <span>
          <strong style={{ color: 'var(--ink-secondary)' }}>Note:</strong> {sourceLabel}
        </span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10.5px]">D3.js</span>
          {canExport && (
            <button
              type="button"
              onClick={() => exportRowsAsCsv(csvFilename!, csvColumns!, csvRows!)}
              className="cursor-pointer font-medium hover:underline"
              style={{ color: 'var(--wda-blue-text)' }}
            >
              Export CSV
            </button>
          )}
        </div>
      </figcaption>
    </figure>
  );
}

export function ChartTooltip({
  visible,
  x,
  y,
  containerWidth,
  title,
  children,
}: {
  visible: boolean;
  x: number;
  y: number;
  containerWidth: number;
  title?: string;
  children: ReactNode;
}) {
  if (!visible) return null;
  const flipLeft = x > containerWidth * 0.6;
  const clampedX = Math.max(8, Math.min(x, containerWidth - 8));

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none absolute z-20 rounded-md px-3 py-2 text-xs shadow-md"
      style={{
        left: flipLeft ? undefined : clampedX + 12,
        right: flipLeft ? Math.max(8, containerWidth - clampedX + 12) : undefined,
        top: Math.max(8, y - 14),
        maxWidth: '220px',
        backgroundColor: 'var(--chart-tooltip-bg)',
        color: 'var(--chart-tooltip-fg)',
      }}
    >
      {title && <div className="mb-1 font-semibold tabular-nums">{title}</div>}
      <div className="space-y-0.5 tabular-nums">{children}</div>
    </div>
  );
}
