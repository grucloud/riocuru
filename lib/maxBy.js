import { compareKeys, compareNumbers } from "./compareKeys.js";
import { extremeBy } from "./extremeBy.js";

const greater = (key, best) => compareKeys(key, best) > 0;

export const maxBy = (by) => {
  const { keyOf, resume, fromCollection } = extremeBy(by, greater);

  return (source) => {
    if (!Array.isArray(source)) return fromCollection(source);
    let best, bestKey;
    for (let i = 0; i < source.length; i++) {
      const item = source[i];
      const key = keyOf(item);
      if (typeof key === "number" && typeof bestKey === "number") {
        if (compareNumbers(key, bestKey) <= 0) continue;
      } else {
        if (typeof key?.then === "function")
          return resume(source, i, item, key, best, bestKey);
        if (i && !greater(key, bestKey)) continue;
      }
      bestKey = key;
      best = item;
    }
    return best;
  };
};
