import { next } from "./next.js";
import { reduce } from "./reduce.js";
import { selector } from "./selector.js";

// Not one loop for minBy and maxBy: V8 would no longer inline the comparison, and both would be slower.
export const maxBy = (by) => {
  const keyOf = selector(by);
  const fallback = reduce(
    (best, item) =>
      next(keyOf(item), (key) =>
        !best || key > best.key ? { key, item } : best
      ),
    null
  );

  async function resume(source, i, item, key, best, maximum) {
    key = await key;
    if (!i || key > maximum) {
      maximum = key;
      best = item;
    }
    return scan(source, i + 1, best, maximum);
  }

  function scan(source, start, best, maximum) {
    for (let i = start; i < source.length; i++) {
      const item = source[i];
      const key = keyOf(item);
      if (typeof key?.then === "function")
        return resume(source, i, item, key, best, maximum);
      if (!i || key > maximum) {
        maximum = key;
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
