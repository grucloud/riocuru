import { expectFunction } from "./expectFunction.js";
import { forEachSeries } from "./forEachSeries.js";
import { visit } from "./visit.js";

export const forEach = /* @__PURE__ */ Object.assign(
  (fn) => visit(expectFunction(fn), 0, "each"),
  { series: forEachSeries }
);
