import { expectFunction } from "./expectFunction.js";

// An operator whose first argument is its callback.
export const operator =
  (build) =>
  (fn, ...rest) =>
    build(expectFunction(fn), ...rest);
