import { next } from "./next.js";
import { operator } from "./operator.js";

export const transducerForEach = /* @__PURE__ */ operator(
  (fn) =>
    (reducer) =>
    (accumulator, item, ...rest) =>
      next(fn(item, ...rest), () => reducer(accumulator, item, ...rest))
);
