import { expectFunction } from "./expectFunction.js";
import { parallel } from "./parallel.js";

const generate = (fn) => {
  expectFunction(fn);
  return (count) => {
    if (!Number.isSafeInteger(count) || count < 0)
      throw new RangeError("Expected a non-negative integer count");
    // parallel only needs the length to supply indices. Avoid a separate range array.
    return parallel({ length: count }, (_, index) => fn(index));
  };
};

export function times(countOrFn, fn) {
  return arguments.length === 1 ? generate(countOrFn) : generate(fn)(countOrFn);
}
