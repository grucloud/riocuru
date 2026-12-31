import { next } from "./next.js";
import { operator } from "./operator.js";

// The items of flatMap are folded one at a time: an async reducer finishes before the next item.
function foldItems(reducer, accumulator, items, i) {
  for (; i < items.length; i++) {
    accumulator = reducer(accumulator, items[i]);
    if (typeof accumulator?.then === "function")
      return accumulator.then(foldFrom(reducer, items, i + 1));
  }
  return accumulator;
}

const foldFrom = (reducer, items, i) => (accumulator) =>
  foldItems(reducer, accumulator, items, i);

const reduceItems = (reducer, accumulator, key, collection) => (items) =>
  Array.isArray(items)
    ? foldItems(reducer, accumulator, items, 0)
    : reducer(accumulator, items, key, collection);

// Like flatMap: an array result is folded item by item, any other result is one item.
export const transducerFlatMap = /* @__PURE__ */ operator(
  (fn) => (reducer) => (accumulator, item, key, collection) => {
    const items = fn(item, key, collection);
    return Array.isArray(items)
      ? foldItems(reducer, accumulator, items, 0)
      : next(items, reduceItems(reducer, accumulator, key, collection));
  }
);
