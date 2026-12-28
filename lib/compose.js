import { isFunction } from "./isFunction.js";
import { pipe } from "./pipe.js";

export function compose(...stages) {
  if (!stages.length || !stages.every(isFunction))
    throw new TypeError("Expected variadic stages");
  return pipe(...stages.reverse());
}
