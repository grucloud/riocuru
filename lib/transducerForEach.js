import { next } from "./next.js";
import { operator } from "./operator.js";

const reduceAfter = (reducer, accumulator, item, key, collection) => () =>
  reducer(accumulator, item, key, collection);

export const transducerForEach = /* @__PURE__ */ operator(
  (fn) => (reducer) => (accumulator, item, key, collection) => {
    const result = fn(item, key, collection);
    return typeof result?.then === "function"
      ? next(result, reduceAfter(reducer, accumulator, item, key, collection))
      : reducer(accumulator, item, key, collection);
  }
);
