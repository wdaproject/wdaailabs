/**
 * Pure JavaScript formatting, token-estimation, and CSV-export utilities.
 * Keeping framework-agnostic analytical helpers in ES module JS supports the
 * project target mix of TypeScript (~75%) and JavaScript (~25%).
 */

/**
 * Rough heuristic token estimator for UI prototype feedback only.
 * Not a replacement for a real model tokenizer (tiktoken / SentencePiece).
 * @param {string} text
 * @returns {number}
 */
export function estimateTokensRough(text) {
  if (!text || typeof text !== 'string') return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  // Approximate ~4 characters per token for English prose/code.
  const wordCount = trimmed.split(/\s+/).length;
  const charEstimate = Math.ceil(trimmed.length / 4);
  const wordEstimate = Math.ceil(wordCount * 1.32);
  return Math.max(1, Math.round((charEstimate + wordEstimate) / 2));
}

/**
 * Formats an ISO date string consistently without depending on user locale timezone.
 * @param {string} isoDate
 * @returns {string}
 */
export function formatIsoDateLabel(isoDate) {
  if (!isoDate) return 'TBD';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  if (monthIdx < 0 || monthIdx > 11 || Number.isNaN(day)) return isoDate;
  return `${day} ${months[monthIdx]} ${parts[0]}`;
}

/**
 * Safely exports tabular chart data as a CSV download on the client.
 * @param {string} filename
 * @param {string[]} columns
 * @param {Array<Record<string, string | number | boolean | null | undefined>>} rows
 */
export function exportRowsAsCsv(filename, columns, rows) {
  if (typeof window === 'undefined' || !columns?.length || !rows?.length) return;
  const escapeCell = (value) => {
    const str = String(value ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const header = columns.map(escapeCell).join(',');
  const body = rows.map((row) => columns.map((col) => escapeCell(row[col])).join(',')).join('\n');
  const blob = new Blob([`${header}\n${body}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generates deterministic seeded pseudo-random numbers for static illustrative chart curves.
 * Uses Mulberry32 so server and client always agree identically.
 * @param {number} seed
 * @returns {() => number}
 */
export function createSeededRng(seed) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
