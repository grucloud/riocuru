import { asyncIterable } from "./asyncIterable.js";
import { flatten } from "./flatten.js";
import { flattenArray } from "./flattenArray.js";
import { iterable } from "./iterable.js";
import { isLazy, markLazy, syncResult } from "./lazy.js";
import { map } from "./map.js";
import { next } from "./next.js";
import { operator } from "./operator.js";
import { parallel } from "./parallel.js";
import { rebuild } from "./rebuild.js";

export const flatMap = /* @__PURE__ */ operator((fn) => (x) => {
  if (isLazy(x))
    return markLazy(
      x.flatMap((value, index) => {
        const item = syncResult(fn(value, index, x));
        return Array.isArray(item) ? item.values() : [item];
      })
    );
  if (asyncIterable(x)) return next(Array.fromAsync(x), flatMap(fn));
  if (Array.isArray(x)) return next(parallel([...x], fn), flattenArray);
  if (!iterable(x)) return next(map(fn)(x), flatten);
  return next(map(fn)([...x]), (items) =>
    next(flattenArray(items), (flat) =>
      rebuild(
        x,
        flat.map((item, i) => [i, item])
      )
    )
  );
});
