import { expectFunction } from "./expectFunction.js";
import { visit } from "./visit.js";

export const forEachSeries = (fn) => visit(expectFunction(fn), 1, "each");
