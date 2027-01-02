import { asyncIterable } from "./asyncIterable.js";
import { entries } from "./entries.js";
import { filterArray } from "./filterArray.js";
import { next } from "./next.js";
import { parallel } from "./parallel.js";
import { pool } from "./pool.js";
import { rebuild } from "./rebuild.js";

export const visit = (fn, limit, mode) => (x) => {
  if (asyncIterable(x)) {
    const result = next(
      Array.fromAsync(x),
      visit((value, index) => fn(value, index, x), limit, mode)
    );
    return mode === "each" ? next(result, () => x) : result;
  }
  if (Array.isArray(x)) {
    if (mode === "filter") return filterArray(x, fn);
    const work = limit ? pool(x, limit, fn) : parallel(x, fn);
    return mode === "map" ? work : next(work, () => x);
  }
  if (x == null) return x;
  const rows = entries(x);
  const invoke = ([key, value]) => fn(value, key, x);
  const results = limit ? pool(rows, limit, invoke) : parallel(rows, invoke);
  return next(results, (items) => {
    if (mode === "each") return x;
    if (mode === "filter")
      return rebuild(
        x,
        rows.filter((_, i) => items[i])
      );
    return rebuild(
      x,
      rows.map(([k], i) => [k, items[i]])
    );
  });
};
