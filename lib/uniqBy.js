import { next } from "./next.js";
import { reduceBy } from "./reduceBy.js";

export const uniqBy = (by) => {
  const collect = reduceBy(
    by,
    (seen, item, key) => {
      if (!seen.has(key)) seen.set(key, item);
      return seen;
    },
    () => new Map()
  );
  return (source) => next(collect(source), (seen) => [...seen.values()]);
};
