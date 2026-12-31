import { expectFunction } from "./expectFunction.js";
import { isLazy, lazyMap } from "./lazy.js";
import { visit } from "./visit.js";

export const mapEach = (fn) => {
  const eager = visit(expectFunction(fn), 0, "map");
  return (source) => (isLazy(source) ? lazyMap(fn, source) : eager(source));
};
