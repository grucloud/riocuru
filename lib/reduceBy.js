import { next } from "./next.js";
import { reduce } from "./reduce.js";
import { selector } from "./selector.js";

// Evaluate the selector once per item and retain input order across async keys.
export const reduceBy = (by, step, initial) => {
  const keyOf = selector(by);
  const fallback = reduce(
    (state, item) => next(keyOf(item), (key) => step(state, item, key)),
    initial
  );
  function scan(source, state, i) {
    while (i < source.length) {
      const item = source[i++];
      const key = keyOf(item);
      if (typeof key?.then === "function")
        return resume(source, state, i, item, key);
      state = step(state, item, key);
    }
    return state;
  }

  async function resume(source, state, i, item, key) {
    return scan(source, step(state, item, await key), i);
  }

  return (source) =>
    Array.isArray(source) ? scan(source, initial(), 0) : fallback(source);
};
