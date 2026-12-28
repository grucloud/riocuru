import { expectFunction } from "./expectFunction.js";
import { visit } from "./visit.js";

export const mapSeries = (fn) => visit(expectFunction(fn), 1, "map");
