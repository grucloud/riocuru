import { expectFunction } from "./expectFunction.js";
import { next } from "./next.js";
import { parallel } from "./parallel.js";

// The keys which a copy of the source has too: neither inherited nor hidden, as the length of an array
const hasField = Object.prototype.propertyIsEnumerable;

export const evolve = (rules) => {
  const entries = Object.entries(rules);
  for (const [, fn] of entries) expectFunction(fn);
  return (source) => {
    if (source === null || typeof source !== "object") return source;
    const found = entries.filter(([key]) => hasField.call(source, key));
    if (!found.length) return source;
    return next(
      parallel(found, ([key, fn]) => fn(source[key])),
      (values) => {
        const out = Array.isArray(source) ? source.slice() : { ...source };
        for (let i = 0; i < found.length; i++) out[found[i][0]] = values[i];
        return out;
      }
    );
  };
};
