import { expectFunction } from "./expectFunction.js";
import { next } from "./next.js";
import { reduce } from "./reduce.js";

export const sumBy = (select) => {
  expectFunction(select);
  return reduce(
    (total, value, key, source) =>
      next(select(value, key, source), (amount) => {
        if (typeof amount !== "number")
          throw new TypeError("Expected a numeric amount");
        return total + amount;
      }),
    0
  );
};
