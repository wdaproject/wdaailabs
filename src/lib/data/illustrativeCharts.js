/**
 * Pure JavaScript generator for explicitly labelled ILLUSTRATIVE demonstration
 * datasets used inside D3.js visualization components on WDA AI Labs.
 *
 * IMPORTANT: None of these arrays represent real model benchmarks or completed
 * training runs. Every component rendering them displays an explicit
 * "Illustrative Demo" badge.
 */

import { createSeededRng } from '../utils/helpers.js';

/**
 * Illustrative training loss and validation accuracy curve across epochs.
 * Demonstrates the D3.js TrainingCurvesChart component layout.
 */
export function buildIllustrativeTrainingCurves(epochs = 28) {
  const rng = createSeededRng(4207);
  const rows = [];
  for (let epoch = 1; epoch <= epochs; epoch++) {
    const progress = epoch / epochs;
    const trainLoss = Number(
      (2.15 * Math.exp(-3.1 * progress) + 0.24 + (rng() - 0.5) * 0.05).toFixed(3),
    );
    const valLoss = Number(
      (2.22 * Math.exp(-2.6 * progress) + 0.36 + (rng() - 0.5) * 0.07 + Math.max(0, progress - 0.72) * 0.22).toFixed(3),
    );
    const trainAcc = Number(
      Math.min(0.97, 0.38 + 0.57 * (1 - Math.exp(-3.4 * progress)) + (rng() - 0.5) * 0.015).toFixed(3),
    );
    const valAcc = Number(
      Math.min(0.92, 0.36 + 0.51 * (1 - Math.exp(-2.9 * progress)) + (rng() - 0.5) * 0.02 - Math.max(0, progress - 0.78) * 0.04).toFixed(3),
    );
    rows.push({ epoch, trainLoss, valLoss, trainAcc, valAcc });
  }
  return rows;
}

/**
 * Illustrative 4-class confusion matrix for layout verification only.
 */
export const ILLUSTRATIVE_CONFUSION_MATRIX = {
  labels: ['Class A', 'Class B', 'Class C', 'Class D'],
  matrix: [
    [42, 4, 2, 2],
    [3, 39, 5, 3],
    [1, 4, 41, 4],
    [2, 2, 3, 43],
  ],
};

/**
 * Illustrative feature importance ranking for tabular ML demo view.
 */
export const ILLUSTRATIVE_FEATURE_IMPORTANCE = [
  { feature: 'rolling_volatility_30d', importance: 0.28, group: 'Temporal' },
  { feature: 'log_volume_delta', importance: 0.21, group: 'Activity' },
  { feature: 'missing_value_ratio', importance: 0.16, group: 'Quality' },
  { feature: 'seasonal_index_q4', importance: 0.13, group: 'Temporal' },
  { feature: 'cross_source_lag_days', importance: 0.11, group: 'Provenance' },
  { feature: 'category_entropy', importance: 0.07, group: 'Structure' },
  { feature: 'record_revision_count', importance: 0.04, group: 'Provenance' },
];

/**
 * Illustrative time-series forecast band for ML & AI Finance demo layouts.
 */
export function buildIllustrativeForecastSeries() {
  const rng = createSeededRng(1337);
  const points = [];
  let value = 100;
  for (let t = 1; t <= 24; t++) {
    const isForecast = t > 16;
    const drift = isForecast ? 1.15 : 0.9;
    value = Number((value + drift + (rng() - 0.45) * 4.5).toFixed(2));
    const spread = isForecast ? (t - 16) * 2.8 : 0;
    points.push({
      step: t,
      label: `T${t}`,
      actual: isForecast ? null : value,
      forecast: t >= 16 ? value : null,
      lower: t >= 16 ? Number((value - spread).toFixed(2)) : null,
      upper: t >= 16 ? Number((value + spread).toFixed(2)) : null,
    });
  }
  return points;
}

/**
 * Illustrative dataset distribution histogram bins (for dataset explorer previews).
 */
export const ILLUSTRATIVE_DISTRIBUTION_BINS = [
  { range: '0–10', count: 14 },
  { range: '10–20', count: 29 },
  { range: '20–30', count: 48 },
  { range: '30–40', count: 67 },
  { range: '40–50', count: 82 },
  { range: '50–60', count: 71 },
  { range: '60–70', count: 45 },
  { range: '70–80', count: 26 },
  { range: '80–90', count: 12 },
  { range: '90–100', count: 6 },
];

/**
 * Illustrative architecture comparison bar chart (e.g., planned evaluation axes).
 * Represents abstract rubric weights — NOT model benchmark scores.
 */
export const ILLUSTRATIVE_ARCHITECTURE_WEIGHTS = [
  { category: 'Accuracy Check', score: 95, axis: 'Verification' },
  { category: 'Provenance', score: 90, axis: 'Verification' },
  { category: 'Reproducibility', score: 88, axis: 'Engineering' },
  { category: 'Latency Target', score: 74, axis: 'Engineering' },
  { category: 'Cost Discipline', score: 82, axis: 'Operations' },
  { category: 'Human Oversight', score: 100, axis: 'Governance' },
];
