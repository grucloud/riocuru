import { next } from "./next.js";
import { reduceBy } from "./reduceBy.js";

export const countBy = (by) => {
  const collect = reduceBy(
    by,
    (counts, item, key) => {
      const entry = counts.get(key);
      if (entry) entry.count++;
      else counts.set(key, { count: 1 });
      return counts;
    },
    () => new Map()
  );
  return (source) =>
    next(collect(source), (counts) => {
      counts.forEach(({ count }, key) => counts.set(key, count));
      return counts;
    });
};
