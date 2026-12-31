import { expectFunction } from "./expectFunction.js";
import { visit } from "./visit.js";

async function resume(items, fn, i, result) {
  await result;
  while (++i < items.length) {
    result = fn(items[i], i, items);
    if (typeof result?.then === "function") await result;
  }
  return items;
}

function forEachArray(items, fn) {
  for (let i = 0; i < items.length; i++) {
    const result = fn(items[i], i, items);
    if (typeof result?.then === "function") return resume(items, fn, i, result);
  }
  return items;
}

export const forEachSeries = (fn) => {
  const other = visit(expectFunction(fn), 1, "each");
  return (source) =>
    Array.isArray(source) ? forEachArray(source, fn) : other(source);
};
