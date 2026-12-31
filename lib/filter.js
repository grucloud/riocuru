import { filterDeep } from "./filterDeep.js";
import { expectFunction } from "./expectFunction.js";
import { isLazy, lazyFilter } from "./lazy.js";
import { visit } from "./visit.js";

const filterEach = (fn) => {
  const eager = visit(expectFunction(fn), 0, "filter");
  return (source) => (isLazy(source) ? lazyFilter(fn, source) : eager(source));
};

export const filter = /* @__PURE__ */ Object.assign(filterEach, {
  deep: filterDeep,
});
