'use client';

import { useMemo } from 'react';
import * as d3 from 'd3';
import { ILLUSTRATIVE_FEATURE_IMPORTANCE } from '@/lib/data/illustrativeCharts';
import { ChartContainer } from './ChartContainer';
import { useContainerWidth } from './useContainerWidth';

interface FeatureRow {
  feature: string;
  importance: number;
  group: string;
}

const GROUP_COLOR: Record<string, string> = {
  Temporal: 'var(--chart-series-1)',
  Activity: 'var(--chart-series-2)',
  Quality: 'var(--chart-series-3)',
  Provenance: 'var(--chart-series-4)',
  Structure: 'var(--chart-series-5)',
};

export function FeatureImportanceChart() {
  const { ref, width } = useContainerWidth(560);
  const data = ILLUSTRATIVE_FEATURE_IMPORTANCE as FeatureRow[];
  const margin = { top: 8, right: 44, bottom: 26, left: width < 420 ? 130 : 168 };
  const rowH = 30;
  const innerH = data.length * rowH;
  const height = innerH + margin.top + margin.bottom;
  const innerW = Math.max(80, width - margin.left - margin.right);

  const { xScale, yScale } = useMemo(() => {
    const x = d3.scaleLinear().domain([0, 0.32]).range([0, innerW]);
    const y = d3
      .scaleBand()
      .domain(data.map((d) => d.feature))
      .range([0, innerH])
      .padding(0.28);
    return { xScale: x, yScale: y };
  }, [data, innerW, innerH]);

  return (
    <ChartContainer
      title="Feature Importance Ranking"
      subtitle="D3.js horizontal bar template for explainable tabular and SHAP attribution views."
      csvFilename="illustrative-feature-importance"
      csvColumns={['feature', 'importance', 'group']}
      csvRows={data as unknown as Record<string, string | number>[]}
    >
      <div ref={ref} className="w-full">
        <svg
          width="100%"
          height={height}
          viewBox={`0 0 ${Math.max(240, width)} ${height}`}
          role="img"
          aria-label="Illustrative feature importance horizontal bar chart"
        >
          <g transform={`translate(${margin.left}, ${margin.top})`}>
            {[0, 0.1, 0.2, 0.3].map((t) => (
              <g key={t} transform={`translate(${xScale(t)}, 0)`}>
                <line y1={0} y2={innerH} stroke="var(--chart-grid)" strokeDasharray="3,3" />
                <text
                  y={innerH + 17}
                  textAnchor="middle"
                  fill="var(--chart-text)"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                >
                  {Math.round(t * 100)}%
                </text>
              </g>
            ))}

            {data.map((row) => {
              const yPos = yScale(row.feature) ?? 0;
              const barH = yScale.bandwidth();
              const barW = Math.max(0, xScale(row.importance));
              return (
                <g key={row.feature}>
                  <text
                    x={-8}
                    y={yPos + barH / 2}
                    dy="0.34em"
                    textAnchor="end"
                    fill="var(--ink-secondary)"
                    fontSize={width < 420 ? '9.5' : '11'}
                    fontFamily="var(--font-mono)"
                  >
                    {row.feature}
                  </text>
                  <rect
                    x={0}
                    y={yPos}
                    width={barW}
                    height={barH}
                    rx={3}
                    fill={GROUP_COLOR[row.group] ?? 'var(--chart-series-1)'}
                  />
                  <text
                    x={barW + 6}
                    y={yPos + barH / 2}
                    dy="0.34em"
                    fill="var(--ink-muted)"
                    fontSize="10.5"
                    fontFamily="var(--font-mono)"
                  >
                    {(row.importance * 100).toFixed(0)}%
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </ChartContainer>
  );
}
