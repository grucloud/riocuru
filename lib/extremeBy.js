import { next } from "./next.js";
import { reduce } from "./reduce.js";
import { selector } from "./selector.js";

// Keep the sync scans separate so V8 can inline each comparison.
export const extremeBy = (by, better) => {
  const keyOf = selector(by);
  const fallback = reduce(
    (best, item) =>
      next(keyOf(item), (key) =>
        !best || better(key, best.key) ? { key, item } : best
      ),
    null
  );

  async function resume(source, i, item, key, best, bestKey) {
    // Stay in one async loop once a key suspends, without re-selecting it.
    key = await key;
    while (true) {
      if (!i || better(key, bestKey)) {
        bestKey = key;
        best = item;
      }
      if (++i >= source.length) return best;
      item = source[i];
      key = keyOf(item);
      if (typeof key?.then === "function") key = await key;
    }
  }

  return {
    keyOf,
    resume,
    fromCollection: (source) => next(fallback(source), (best) => best?.item),
  };
};
