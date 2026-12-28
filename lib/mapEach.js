import { expectFunction } from "./expectFunction.js";
import { visit } from "./visit.js";

export const mapEach = (fn) => visit(expectFunction(fn), 0, "map");
