import { isPlainObject } from "./isPlainObject.js";
import { next } from "./next.js";
import { operator } from "./operator.js";
import { parallel } from "./parallel.js";

export const mapKeys = /* @__PURE__ */ operator((fn) => (source) => {
  const isMap = source instanceof Map;
  if (!isMap && !isPlainObject(source))
    throw new TypeError("Expected a plain object or Map");
  const entries = isMap ? [...source] : Object.entries(source);
  return next(
    parallel(entries, ([key, value]) =>
      next(fn(key, value, source), (mapped) => [mapped, value])
    ),
    (rows) => (isMap ? new Map(rows) : Object.fromEntries(rows))
  );
});
