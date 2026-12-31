import { expectFunction } from "./expectFunction.js";
import { forEachSeries } from "./forEachSeries.js";
import { visit } from "./visit.js";

// The first promise and the next items. Observe earlier rejections even if a later call throws.
function resume(items, fn, i, first) {
  const results = [first];
  try {
    while (++i < items.length) results.push(fn(items[i], i, items));
  } catch (error) {
    Promise.allSettled(results);
    throw error;
  }
  return Promise.all(results).then(() => items);
}

// No array of results until a promise needs it
function forEachArray(items, fn) {
  for (let i = 0; i < items.length; i++) {
    const result = fn(items[i], i, items);
    if (typeof result?.then === "function") return resume(items, fn, i, result);
  }
  return items;
}

export const forEach = /* @__PURE__ */ Object.assign(
  (fn) => {
    const other = visit(expectFunction(fn), 0, "each");
    return (source) =>
      Array.isArray(source) ? forEachArray(source, fn) : other(source);
  },
  { series: forEachSeries }
);
