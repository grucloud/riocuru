import { next } from "./next.js";
import { operator } from "./operator.js";

// Apart from the step, which would otherwise allocate its scope for each item
const reduceWith = (reducer, accumulator, key, collection) => (value) =>
  reducer(accumulator, value, key, collection);

export const transducerMap = /* @__PURE__ */ operator(
  (fn) => (reducer) => (accumulator, item, key, collection) => {
    const value = fn(item, key, collection);
    return typeof value?.then === "function"
      ? next(value, reduceWith(reducer, accumulator, key, collection))
      : reducer(accumulator, value, key, collection);
  }
);
