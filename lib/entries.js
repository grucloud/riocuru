import { iterable } from "./iterable.js";

export function entries(x) {
  if (x instanceof Map) return [...x];
  if (x instanceof Set) return [...x].map((v) => [v, v]);
  if (iterable(x)) return Array.from(x, (v, i) => [i, v]);
  return Object.entries(x);
}
