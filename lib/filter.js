import { expectFunction } from "./expectFunction.js";
import { visit } from "./visit.js";

export const filter = (fn) => visit(expectFunction(fn), 0, "filter");
