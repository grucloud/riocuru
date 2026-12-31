import { iterable } from "./iterable.js";

export function entries(x) {
  if (x instanceof Map) return [...x];
  if (x instanceof Set) return [...x].map((v) => [v, v]);
  if (iterable(x)) return Array.from(x, (v, i) => [i, v]);
  // As Object.entries, which is slower for a small object
  const keys = Object.keys(x);
  const rows = new Array(keys.length);
  for (let i = 0; i < keys.length; i++) rows[i] = [keys[i], x[keys[i]]];
  return rows;
}
