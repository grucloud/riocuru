import { expectFunction } from "./expectFunction.js";
import { mapEach } from "./mapEach.js";

export const mapCall = (fn, context) =>
  mapEach(expectFunction(fn).bind(context));
