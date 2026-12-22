'use client';

import { useMemo } from 'react';
import * as d3 from 'd3';
import { ILLUSTRATIVE_ARCHITECTURE_WEIGHTS } from '@/lib/data/illustrativeCharts';
import { ChartContainer } from './ChartContainer';
import { useContainerWidth } from './useContainerWidth';

interface WeightRow {
  category: string;
  score: number;
  axis: string;
}

const AXIS_COLORS: Record<string, string> = {
  Verification: 'var(--wda-green)',
  Engineering: 'var(--wda-blue)',
  Operations: 'var(--wda-brown)',
  Governance: 'var(--ai-violet)',
};

export function MetricComparisonChart() {
  const { ref, width } = useContainerWidth(560);
  const data = ILLUSTRATIVE_ARCHITECTURE_WEIGHTS as WeightRow[];
  const height = 225;
  const margin = { top: 14, right: 16, bottom: 42, left: 40 };
  const innerW = Math.max(120, width - margin.left - margin.right);
  const innerH = height - margin.top - margin.bottom;

  const { xScale, yScale } = useMemo(() => {
    const x = d3
      .scaleBand()
      .domain(data.map((d) => d.category))
      .range([0, innerW])
      .padding(0.28);
    const y = d3.scaleLinear().domain([0, 105]).range([innerH, 0]);
    return { xScale: x, yScale: y };
  }, [data, innerW, innerH]);

  return (
    <ChartContainer
      title="Evaluation Design Priority Weights"
      subtitle="Conceptual architecture priorities for WDA AI Labs pipelines (not model benchmark scores)."
      badge="Design Rubric"
      sourceLabel="Editorial engineering rubric weights (0–100 priority scale)"
    >
      <div ref={ref} className="w-full">
        <svg
          width="100%"
          height={height}
          viewBox={`0 0 ${Math.max(220, width)} ${height}`}
          role="img"
          aria-label="Design priority weights bar chart"
        >
          <g transform={`translate(${margin.left}, ${margin.top})`}>
            {[0, 25, 50, 75, 100].map((t) => (
              <g key={t} transform={`translate(0, ${yScale(t)})`}>
                <line x1={0} x2={innerW} stroke="var(--chart-grid)" strokeDasharray="3,3" />
                <text
                  x={-7}
                  dy="0.32em"
                  textAnchor="end"
                  fill="var(--chart-text)"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                >
                  {t}
                </text>
              </g>
            ))}

            {data.map((d) => {
              const xPos = xScale(d.category) ?? 0;
              const bw = xScale.bandwidth();
              const yPos = yScale(d.score);
              return (
                <g key={d.category}>
                  <rect
                    x={xPos}
                    y={yPos}
                    width={bw}
                    height={Math.max(0, innerH - yPos)}
                    rx={3}
                    fill={AXIS_COLORS[d.axis] ?? 'var(--wda-blue)'}
                  />
                  <text
                    x={xPos + bw / 2}
                    y={yPos - 5}
                    textAnchor="middle"
                    fill="var(--ink-secondary)"
                    fontSize="10.5"
                    fontFamily="var(--font-mono)"
                  >
                    {d.score}
                  </text>
                  <text
                    x={xPos + bw / 2}
                    y={innerH + 16}
                    textAnchor="middle"
                    fill="var(--chart-text)"
                    fontSize={width < 480 ? '8.5' : '10'}
                    fontFamily="var(--font-sans)"
                  >
                    {d.category.split(' ')[0]}
                  </text>
                  <text
                    x={xPos + bw / 2}
                    y={innerH + 28}
                    textAnchor="middle"
                    fill="var(--ink-muted)"
                    fontSize={width < 480 ? '8' : '9.5'}
                    fontFamily="var(--font-sans)"
                  >
                    {d.category.split(' ').slice(1).join(' ')}
                  </text>
                </g>
              );
            })}
            <line x1={0} y1={innerH} x2={innerW} y2={innerH} stroke="var(--chart-axis)" />
          </g>
        </svg>
      </div>
    </ChartContainer>
  );
}
