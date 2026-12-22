'use client';

import { useMemo, useState } from 'react';
import * as d3 from 'd3';
import { buildIllustrativeTrainingCurves } from '@/lib/data/illustrativeCharts';
import { ChartContainer, ChartTooltip } from './ChartContainer';
import { useContainerWidth } from './useContainerWidth';

interface TrainingPoint {
  epoch: number;
  trainLoss: number;
  valLoss: number;
  trainAcc: number;
  valAcc: number;
}

export function TrainingCurvesChart({ defaultMetric = 'loss' }: { defaultMetric?: 'loss' | 'accuracy' }) {
  const [metric, setMetric] = useState<'loss' | 'accuracy'>(defaultMetric);
  const { ref, width } = useContainerWidth(600);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const data = useMemo(() => buildIllustrativeTrainingCurves(28) as TrainingPoint[], []);
  const height = 260;
  const margin = { top: 18, right: 20, bottom: 34, left: 46 };
  const innerW = Math.max(120, width - margin.left - margin.right);
  const innerH = height - margin.top - margin.bottom;

  const { xScale, yScale, trainPath, valPath, yTicks } = useMemo(() => {
    const x = d3
      .scaleLinear()
      .domain([1, data.length])
      .range([0, innerW]);

    const y =
      metric === 'loss'
        ? d3.scaleLinear().domain([0, 2.4]).nice().range([innerH, 0])
        : d3.scaleLinear().domain([0.3, 1.0]).range([innerH, 0]);

    const lineTrain = d3
      .line<TrainingPoint>()
      .x((d) => x(d.epoch))
      .y((d) => y(metric === 'loss' ? d.trainLoss : d.trainAcc))
      .curve(d3.curveMonotoneX);

    const lineVal = d3
      .line<TrainingPoint>()
      .x((d) => x(d.epoch))
      .y((d) => y(metric === 'loss' ? d.valLoss : d.valAcc))
      .curve(d3.curveMonotoneX);

    return {
      xScale: x,
      yScale: y,
      trainPath: lineTrain(data) ?? '',
      valPath: lineVal(data) ?? '',
      yTicks: y.ticks(5),
    };
  }, [data, innerW, innerH, metric]);

  const active = hoverIdx !== null ? data[hoverIdx] : null;
  const hoverX = active ? margin.left + xScale(active.epoch) : 0;
  const hoverY = active
    ? margin.top + yScale(metric === 'loss' ? active.valLoss : active.valAcc)
    : 0;

  return (
    <ChartContainer
      title={metric === 'loss' ? 'Training vs. Validation Loss' : 'Training vs. Validation Accuracy'}
      subtitle="Reusable D3.js template ready for future PyTorch, TensorFlow, and Keras experiment logs."
      csvFilename={`illustrative-${metric}-curve`}
      csvColumns={['epoch', 'trainLoss', 'valLoss', 'trainAcc', 'valAcc']}
      csvRows={data as unknown as Record<string, number>[]}
      controls={
        <div
          className="inline-flex rounded-md border p-0.5 text-xs font-medium"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-inset)' }}
        >
          {(['loss', 'accuracy'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMetric(m)}
              className="cursor-pointer rounded px-2.5 py-1 capitalize"
              style={{
                backgroundColor: metric === m ? 'var(--surface)' : 'transparent',
                color: metric === m ? 'var(--ink)' : 'var(--ink-muted)',
              }}
            >
              {m}
            </button>
          ))}
        </div>
      }
    >
      <div ref={ref} className="relative w-full">
        <svg
          width="100%"
          height={height}
          viewBox={`0 0 ${Math.max(200, width)} ${height}`}
          role="img"
          aria-label={`Illustrative ${metric} curve across 28 epochs`}
          onMouseLeave={() => setHoverIdx(null)}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = e.clientX - rect.left - margin.left;
            const epoch = Math.round(xScale.invert(relX));
            const idx = Math.max(0, Math.min(data.length - 1, epoch - 1));
            setHoverIdx(idx);
          }}
        >
          <g transform={`translate(${margin.left}, ${margin.top})`}>
            {yTicks.map((tick) => (
              <g key={tick} transform={`translate(0, ${yScale(tick)})`}>
                <line x1={0} x2={innerW} stroke="var(--chart-grid)" strokeDasharray="3,3" />
                <text
                  x={-8}
                  dy="0.32em"
                  textAnchor="end"
                  fill="var(--chart-text)"
                  fontSize="11"
                  fontFamily="var(--font-mono)"
                >
                  {metric === 'loss' ? tick.toFixed(1) : `${Math.round(tick * 100)}%`}
                </text>
              </g>
            ))}

            <line x1={0} y1={innerH} x2={innerW} y2={innerH} stroke="var(--chart-axis)" />
            {[1, 7, 14, 21, 28].map((ep) => (
              <text
                key={ep}
                x={xScale(ep)}
                y={innerH + 20}
                textAnchor="middle"
                fill="var(--chart-text)"
                fontSize="11"
                fontFamily="var(--font-mono)"
              >
                E{ep}
              </text>
            ))}

            <path d={trainPath} fill="none" stroke="var(--chart-series-1)" strokeWidth={2.2} />
            <path
              d={valPath}
              fill="none"
              stroke="var(--chart-series-4)"
              strokeWidth={2.2}
              strokeDasharray="6,4"
            />

            {active && (
              <>
                <line
                  x1={xScale(active.epoch)}
                  x2={xScale(active.epoch)}
                  y1={0}
                  y2={innerH}
                  stroke="var(--border-strong)"
                />
                <circle
                  cx={xScale(active.epoch)}
                  cy={yScale(metric === 'loss' ? active.trainLoss : active.trainAcc)}
                  r={4}
                  fill="var(--chart-series-1)"
                />
                <circle
                  cx={xScale(active.epoch)}
                  cy={yScale(metric === 'loss' ? active.valLoss : active.valAcc)}
                  r={4}
                  fill="var(--chart-series-4)"
                />
              </>
            )}
          </g>
        </svg>

        <div className="mt-1 flex flex-wrap gap-4 text-xs" style={{ color: 'var(--ink-secondary)' }}>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4" style={{ backgroundColor: 'var(--chart-series-1)' }} />
            Training {metric}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-0.5 w-4 border-t-2 border-dashed"
              style={{ borderColor: 'var(--chart-series-4)' }}
            />
            Validation {metric}
          </span>
        </div>

        <ChartTooltip
          visible={Boolean(active)}
          x={hoverX}
          y={hoverY}
          containerWidth={width}
          title={active ? `Epoch ${active.epoch} (Illustrative)` : ''}
        >
          {active && (
            <>
              <div>
                Train:{' '}
                <strong>
                  {metric === 'loss'
                    ? active.trainLoss.toFixed(3)
                    : `${(active.trainAcc * 100).toFixed(1)}%`}
                </strong>
              </div>
              <div>
                Validation:{' '}
                <strong>
                  {metric === 'loss'
                    ? active.valLoss.toFixed(3)
                    : `${(active.valAcc * 100).toFixed(1)}%`}
                </strong>
              </div>
            </>
          )}
        </ChartTooltip>
      </div>
    </ChartContainer>
  );
}
