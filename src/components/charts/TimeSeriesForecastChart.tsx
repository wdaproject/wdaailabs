'use client';

import { useMemo } from 'react';
import * as d3 from 'd3';
import { buildIllustrativeForecastSeries } from '@/lib/data/illustrativeCharts';
import { ChartContainer } from './ChartContainer';
import { useContainerWidth } from './useContainerWidth';

interface ForecastPoint {
  step: number;
  label: string;
  actual: number | null;
  forecast: number | null;
  lower: number | null;
  upper: number | null;
}

export function TimeSeriesForecastChart() {
  const { ref, width } = useContainerWidth(600);
  const data = useMemo(() => buildIllustrativeForecastSeries() as ForecastPoint[], []);

  const height = 240;
  const margin = { top: 14, right: 18, bottom: 30, left: 44 };
  const innerW = Math.max(120, width - margin.left - margin.right);
  const innerH = height - margin.top - margin.bottom;

  const { xScale, yScale, actualPath, forecastPath, bandPath } = useMemo(() => {
    const x = d3.scaleLinear().domain([1, data.length]).range([0, innerW]);
    const y = d3.scaleLinear().domain([88, 155]).range([innerH, 0]);

    const actualPts = data.filter((d) => d.actual !== null);
    const forecastPts = data.filter((d) => d.forecast !== null);

    const aLine = d3
      .line<ForecastPoint>()
      .x((d) => x(d.step))
      .y((d) => y(d.actual ?? 0));

    const fLine = d3
      .line<ForecastPoint>()
      .x((d) => x(d.step))
      .y((d) => y(d.forecast ?? 0));

    const area = d3
      .area<ForecastPoint>()
      .x((d) => x(d.step))
      .y0((d) => y(d.lower ?? 0))
      .y1((d) => y(d.upper ?? 0));

    return {
      xScale: x,
      yScale: y,
      actualPath: aLine(actualPts) ?? '',
      forecastPath: fLine(forecastPts) ?? '',
      bandPath: area(forecastPts) ?? '',
    };
  }, [data, innerW, innerH]);

  return (
    <ChartContainer
      title="Time-Series Forecast Band Template"
      subtitle="Educational illustration showing historical window, forecast cutoff, and expanding uncertainty interval."
      sourceLabel="Synthetic random-walk preview — not a market forecast or trading signal"
    >
      <div ref={ref} className="w-full">
        <svg
          width="100%"
          height={height}
          viewBox={`0 0 ${Math.max(220, width)} ${height}`}
          role="img"
          aria-label="Illustrative time-series forecast chart with uncertainty band"
        >
          <g transform={`translate(${margin.left}, ${margin.top})`}>
            {yScale.ticks(4).map((t) => (
              <g key={t} transform={`translate(0, ${yScale(t)})`}>
                <line x1={0} x2={innerW} stroke="var(--chart-grid)" strokeDasharray="3,3" />
                <text
                  x={-8}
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

            {/* Forecast cutoff marker */}
            <line
              x1={xScale(16)}
              x2={xScale(16)}
              y1={0}
              y2={innerH}
              stroke="var(--wda-brown)"
              strokeDasharray="4,3"
            />
            <text
              x={xScale(16) + 5}
              y={12}
              fill="var(--wda-brown-text)"
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              Cutoff
            </text>

            <path d={bandPath} fill="var(--wda-blue)" fillOpacity={0.14} />
            <path d={actualPath} fill="none" stroke="var(--wda-green)" strokeWidth={2.2} />
            <path
              d={forecastPath}
              fill="none"
              stroke="var(--wda-blue)"
              strokeWidth={2.2}
              strokeDasharray="5,4"
            />

            <line x1={0} y1={innerH} x2={innerW} y2={innerH} stroke="var(--chart-axis)" />
            {[1, 8, 16, 24].map((step) => (
              <text
                key={step}
                x={xScale(step)}
                y={innerH + 18}
                textAnchor="middle"
                fill="var(--chart-text)"
                fontSize="10.5"
                fontFamily="var(--font-mono)"
              >
                T{step}
              </text>
            ))}
          </g>
        </svg>
        <div className="mt-1 flex flex-wrap gap-4 text-xs" style={{ color: 'var(--ink-secondary)' }}>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4" style={{ backgroundColor: 'var(--wda-green)' }} />
            Observed history
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 border-t-2 border-dashed" style={{ borderColor: 'var(--wda-blue)' }} />
            Forecast path &amp; uncertainty band
          </span>
        </div>
      </div>
    </ChartContainer>
  );
}
