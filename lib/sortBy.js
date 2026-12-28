import { compareKeys } from "./compareKeys.js";
import { next } from "./next.js";
import { reduceBy } from "./reduceBy.js";

export const sortBy = (by) => {
  const collect = reduceBy(
    by,
    (rows, item, key) => {
      rows.push({ item, key });
      return rows;
    },
    () => []
  );
  return (source) => next(collect(source), sortRows);
};

// Stable counting sort bounds extra storage by the input size.
function sortRows(rows) {
  let low = Infinity,
    high = -Infinity;
  for (const { key } of rows) {
    if (!Number.isSafeInteger(key)) return comparisonSort(rows);
    low = Math.min(low, key);
    high = Math.max(high, key);
    if (high - low >= rows.length * 2) return comparisonSort(rows);
  }
  if (!rows.length) return [];
  const offsets = new Uint32Array(high - low + 1);
  for (const { key } of rows) offsets[key - low]++;
  for (let i = 1; i < offsets.length; i++) offsets[i] += offsets[i - 1];
  const sorted = new Array(rows.length);
  for (let i = rows.length - 1; i >= 0; i--) {
    const { item, key } = rows[i];
    sorted[--offsets[key - low]] = item;
  }
  return sorted;
}

function comparisonSort(rows) {
  return rows
    .sort((left, right) => compareKeys(left.key, right.key))
    .map(({ item }) => item);
}
