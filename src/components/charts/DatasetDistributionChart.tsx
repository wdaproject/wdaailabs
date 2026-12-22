'use client';

import { useMemo } from 'react';
import * as d3 from 'd3';
import { ILLUSTRATIVE_DISTRIBUTION_BINS } from '@/lib/data/illustrativeCharts';
import { ChartContainer } from './ChartContainer';
import { useContainerWidth } from './useContainerWidth';

interface BinRow {
  range: string;
  count: number;
}

export function DatasetDistributionChart() {
  const { ref, width } = useContainerWidth(560);
  const data = ILLUSTRATIVE_DISTRIBUTION_BINS as BinRow[];
  const height = 220;
  const margin = { top: 14, right: 14, bottom: 32, left: 40 };
  const innerW = Math.max(120, width - margin.left - margin.right);
  const innerH = height - margin.top - margin.bottom;

  const { xScale, yScale } = useMemo(() => {
    const x = d3
      .scaleBand()
      .domain(data.map((d) => d.range))
      .range([0, innerW])
      .padding(0.18);
    const y = d3.scaleLinear().domain([0, 95]).nice().range([innerH, 0]);
    return { xScale: x, yScale: y };
  }, [data, innerW, innerH]);

  return (
    <ChartContainer
      title="Dataset Distribution Histogram"
      subtitle="Distribution preview component designed for dataset profiling inside the WDA Data Analysis Agent."
    >
      <div ref={ref} className="w-full">
        <svg
          width="100%"
          height={height}
          viewBox={`0 0 ${Math.max(220, width)} ${height}`}
          role="img"
          aria-label="Illustrative dataset distribution histogram"
        >
          <g transform={`translate(${margin.left}, ${margin.top})`}>
            {yScale.ticks(4).map((t) => (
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

            {data.map((bin, idx) => {
              const xPos = xScale(bin.range) ?? 0;
              const bw = xScale.bandwidth();
              const yPos = yScale(bin.count);
              return (
                <g key={bin.range}>
                  <rect
                    x={xPos}
                    y={yPos}
                    width={bw}
                    height={Math.max(0, innerH - yPos)}
                    rx={2}
                    fill={idx >= 3 && idx <= 6 ? 'var(--wda-green)' : 'var(--ai-cyan)'}
                    fillOpacity={0.85}
                  />
                  {width > 360 || idx % 2 === 0 ? (
                    <text
                      x={xPos + bw / 2}
                      y={innerH + 18}
                      textAnchor="middle"
                      fill="var(--chart-text)"
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                    >
                      {bin.range}
                    </text>
                  ) : null}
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
