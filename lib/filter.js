import { filterDeep } from "./filterDeep.js";
import { expectFunction } from "./expectFunction.js";
import { visit } from "./visit.js";

const filterEach = (fn) => visit(expectFunction(fn), 0, "filter");

export const filter = /* @__PURE__ */ Object.assign(filterEach, {
  deep: filterDeep,
});
