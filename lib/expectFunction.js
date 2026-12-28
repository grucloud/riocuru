import { isFunction } from "./isFunction.js";

// A wrong argument throws when the stage is built, not later when it runs.
export const expectFunction = (fn) => {
  if (!isFunction(fn)) throw new TypeError("Expected a function");
  return fn;
};
