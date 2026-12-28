import { next } from "./next.js";
import { operator } from "./operator.js";

export const transducerFilter = /* @__PURE__ */ operator(
  (test) =>
    (reducer) =>
    (accumulator, item, ...rest) =>
      next(test(item, ...rest), (yes) =>
        yes ? reducer(accumulator, item, ...rest) : accumulator
      )
);
