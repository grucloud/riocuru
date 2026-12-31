import { expectFunction } from "./expectFunction.js";
import { stagesOf } from "./stages.js";
import { visit } from "./visit.js";

export const mapEach = (fn) => {
  const eager = visit(expectFunction(fn), 0, "map");
  return (source) => {
    const lazyStages = stagesOf(source);
    return lazyStages ? lazyStages.map(fn, source) : eager(source);
  };
};
