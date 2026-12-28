import { next } from "./next.js";
import { operator } from "./operator.js";

export const transducerMap = /* @__PURE__ */ operator(
  (fn) =>
    (reducer) =>
    (accumulator, item, ...rest) =>
      next(fn(item, ...rest), (value) => reducer(accumulator, value, ...rest))
);
