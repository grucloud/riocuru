import { filterDeep } from "./filterDeep.js";
import { expectFunction } from "./expectFunction.js";
import { stagesOf } from "./stages.js";
import { visit } from "./visit.js";

const filterEach = (fn) => {
  const eager = visit(expectFunction(fn), 0, "filter");
  return (source) => {
    const lazyStages = stagesOf(source);
    return lazyStages ? lazyStages.filter(fn, source) : eager(source);
  };
};

export const filter = /* @__PURE__ */ Object.assign(filterEach, {
  deep: filterDeep,
});
