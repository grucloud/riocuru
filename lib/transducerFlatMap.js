import { next } from "./next.js";
import { operator } from "./operator.js";
import { pending } from "./pending.js";

// The items of flatMap are folded one at a time: an async reducer finishes before the next item.
function foldItems(reducer, accumulator, items, i) {
  for (; i < items.length; i++) {
    accumulator = reducer(accumulator, items[i]);
    if (pending(accumulator))
      return accumulator.then((acc) => foldItems(reducer, acc, items, i + 1));
  }
  return accumulator;
}

// Like flatMap: an array result is folded item by item, any other result is one item.
export const transducerFlatMap = /* @__PURE__ */ operator(
  (fn) =>
    (reducer) =>
    (accumulator, item, ...rest) =>
      next(fn(item, ...rest), (items) =>
        Array.isArray(items)
          ? foldItems(reducer, accumulator, items, 0)
          : reducer(accumulator, items, ...rest)
      )
);
