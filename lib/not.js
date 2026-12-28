import { next } from "./next.js";
import { resolve } from "./resolve.js";

// A value is negated as is, like the operands of and, or and the comparisons: not(true)() is false.
export const not =
  (test) =>
  (...args) =>
    next(resolve(test, args), (value) => !value);
