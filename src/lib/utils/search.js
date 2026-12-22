/**
 * Pure JavaScript lightweight client/server-agnostic filter and search helpers.
 */

/**
 * Filters a list of search documents by case-insensitive substring matching across
 * title, subtitle, type, and keywords.
 * @param {Array<{title: string, subtitle: string, type: string, keywords?: string[]}>} docs
 * @param {string} query
 * @param {string} [typeFilter]
 */
export function filterSearchDocs(docs, query, typeFilter = 'All') {
  const q = (query || '').trim().toLowerCase();
  return docs.filter((doc) => {
    if (typeFilter && typeFilter !== 'All' && doc.type !== typeFilter) return false;
    if (!q) return true;
    const haystack = [
      doc.title,
      doc.subtitle,
      doc.type,
      ...(Array.isArray(doc.keywords) ? doc.keywords : []),
    ]
      .join(' ')
      .toLowerCase();
    return q.split(/\s+/).every((term) => haystack.includes(term));
  });
}

/**
 * Groups an array of items by a string property name.
 * @template T
 * @param {T[]} items
 * @param {(item: T) => string} keyFn
 * @returns {Record<string, T[]>}
 */
export function groupByKey(items, keyFn) {
  const out = {};
  for (const item of items) {
    const key = keyFn(item);
    if (!out[key]) out[key] = [];
    out[key].push(item);
  }
  return out;
}
