import { compareKeys } from "./compareKeys.js";
import { next } from "./next.js";
import { reduce } from "./reduce.js";
import { selector } from "./selector.js";

export const minBy = (by) => {
  const keyOf = selector(by);
  const fallback = reduce(
    (best, item) =>
      next(keyOf(item), (key) =>
        !best || compareKeys(key, best.key) < 0 ? { key, item } : best
      ),
    null
  );

  async function resume(source, i, item, key, best, minimum) {
    key = await key;
    if (!i || compareKeys(key, minimum) < 0) {
      minimum = key;
      best = item;
    }
    return scan(source, i + 1, best, minimum);
  }

  function scan(source, start, best, minimum) {
    for (let i = start; i < source.length; i++) {
      const item = source[i];
      const key = keyOf(item);
      if (typeof key?.then === "function")
        return resume(source, i, item, key, best, minimum);
      if (!i || compareKeys(key, minimum) < 0) {
        minimum = key;
        best = item;
      }
    }
    return best;
  }

  return (source) =>
    Array.isArray(source)
      ? scan(source, 0)
      : next(fallback(source), (best) => best?.item);
};
