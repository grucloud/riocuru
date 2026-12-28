import { isFunction } from "./isFunction.js";
import { next } from "./next.js";

export const trace = (...args) =>
  isFunction(args[0])
    ? (...input) => next(args[0](...input), trace)
    : (console.log(...args), args[0]);
