'use client';

import { useMemo, useState } from 'react';
import { useContainerWidth } from './useContainerWidth';

interface LayerNode {
  id: string;
  layer: number;
  x: number;
  y: number;
  color: string;
  label: string;
}

const LAYER_META = [
  { name: 'Inputs', count: 4, color: 'var(--wda-green)' },
  { name: 'Hidden A', count: 5, color: 'var(--wda-blue)' },
  { name: 'Hidden B', count: 5, color: 'var(--ai-indigo)' },
  { name: 'Outputs', count: 3, color: 'var(--ai-violet)' },
];

export function NeuralNetworkDiagram({ compact = false }: { compact?: boolean }) {
  const { ref, width } = useContainerWidth(460);
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const height = compact ? 220 : Math.min(310, Math.max(220, Math.round(width * 0.62)));

  const { nodes, edges } = useMemo(() => {
    const padX = 48;
    const padY = 30;
    const innerW = Math.max(180, width - padX * 2);
    const innerH = height - padY * 2 - 20;

    const computedNodes: LayerNode[] = [];
    const layerBuckets: LayerNode[][] = [];

    LAYER_META.forEach((layer, lIdx) => {
      const x = padX + (innerW / (LAYER_META.length - 1)) * lIdx;
      const bucket: LayerNode[] = [];
      for (let i = 0; i < layer.count; i++) {
        const step = layer.count === 1 ? 0 : innerH / (layer.count - 1);
        const yOffset = layer.count === 1 ? innerH / 2 : i * step;
        const node: LayerNode = {
          id: `L${lIdx}-N${i}`,
          layer: lIdx,
          x,
          y: padY + yOffset,
          color: layer.color,
          label: `${layer.name} · Unit ${i + 1}`,
        };
        computedNodes.push(node);
        bucket.push(node);
      }
      layerBuckets.push(bucket);
    });

    const computedEdges: Array<{ id: string; from: LayerNode; to: LayerNode }> = [];
    for (let l = 0; l < layerBuckets.length - 1; l++) {
      for (const from of layerBuckets[l]) {
        for (const to of layerBuckets[l + 1]) {
          computedEdges.push({ id: `${from.id}-${to.id}`, from, to });
        }
      }
    }

    return { nodes: computedNodes, edges: computedEdges };
  }, [width, height]);

  return (
    <div ref={ref} className="w-full select-none">
      <svg
        width="100%"
        height={height}
        viewBox={`0 0 ${Math.max(280, width)} ${height}`}
        role="img"
        aria-label="Conceptual layered neural network architecture diagram"
        className="overflow-visible"
      >
        {/* Connections */}
        <g>
          {edges.map((edge) => {
            const isHighlighted =
              activeNode && (edge.from.id === activeNode || edge.to.id === activeNode);
            return (
              <line
                key={edge.id}
                x1={edge.from.x}
                y1={edge.from.y}
                x2={edge.to.x}
                y2={edge.to.y}
                stroke={isHighlighted ? edge.from.color : 'var(--border-strong)'}
                strokeOpacity={activeNode ? (isHighlighted ? 0.85 : 0.16) : 0.45}
                strokeWidth={isHighlighted ? 1.6 : 0.9}
              />
            );
          })}
        </g>

        {/* Nodes */}
        <g>
          {nodes.map((node) => {
            const isSelected = activeNode === node.id;
            return (
              <g
                key={node.id}
                className="cursor-pointer"
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
                onClick={() => setActiveNode((prev) => (prev === node.id ? null : node.id))}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isSelected ? 11 : 8}
                  fill="var(--surface)"
                  stroke={node.color}
                  strokeWidth={isSelected ? 2.8 : 2}
                />
                <circle cx={node.x} cy={node.y} r={3} fill={node.color} />
              </g>
            );
          })}
        </g>

        {/* Layer labels */}
        <g>
          {LAYER_META.map((layer, lIdx) => {
            const padX = 48;
            const innerW = Math.max(180, width - padX * 2);
            const x = padX + (innerW / (LAYER_META.length - 1)) * lIdx;
            return (
              <text
                key={layer.name}
                x={x}
                y={height - 6}
                textAnchor="middle"
                fill="var(--ink-muted)"
                fontSize="10.5"
                fontFamily="var(--font-mono)"
              >
                {layer.name}
              </text>
            );
          })}
        </g>
      </svg>
      <p className="mt-1 text-center font-mono text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
        {activeNode
          ? `Inspecting connections for ${nodes.find((n) => n.id === activeNode)?.label ?? activeNode}`
          : 'Hover or tap any node to inspect conceptual layer connections'}
      </p>
    </div>
  );
}
