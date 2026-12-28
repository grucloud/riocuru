import { expectFunction } from "./expectFunction.js";
import { visit } from "./visit.js";

export const mapPool = (limit, fn) => {
  if (!Number.isInteger(limit) || limit < 1)
    throw new RangeError("Expected positive concurrency");
  return visit(expectFunction(fn), limit, "map");
};
