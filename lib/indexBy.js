import { reduceBy } from "./reduceBy.js";

export const indexBy = (by) =>
  reduceBy(
    by,
    (index, item, key) => index.set(key, item),
    () => new Map()
  );
