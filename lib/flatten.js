import { asyncIterable } from "./asyncIterable.js";
import { flattenArray } from "./flattenArray.js";
import { iterable } from "./iterable.js";
import { next } from "./next.js";
import { rebuild } from "./rebuild.js";

export function flatten(x) {
  if (asyncIterable(x)) return next(Array.fromAsync(x), flatten);
  if (Array.isArray(x)) return flattenArray(x);
  if (x == null) return x;
  if (!iterable(x))
    return Object.fromEntries(Object.values(x).flatMap(Object.entries));
  return next(flattenArray([...x]), (flat) =>
    rebuild(
      x,
      flat.map((item, i) => [i, item])
    )
  );
}
