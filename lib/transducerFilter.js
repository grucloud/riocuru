import { next } from "./next.js";
import { operator } from "./operator.js";

const reduceIf = (reducer, accumulator, item, key, collection) => (yes) =>
  yes ? reducer(accumulator, item, key, collection) : accumulator;

export const transducerFilter = /* @__PURE__ */ operator(
  (test) => (reducer) => (accumulator, item, key, collection) => {
    const yes = test(item, key, collection);
    if (!yes) return accumulator;
    return typeof yes.then === "function"
      ? next(yes, reduceIf(reducer, accumulator, item, key, collection))
      : reducer(accumulator, item, key, collection);
  }
);
