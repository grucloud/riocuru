import { iterable } from "./iterable.js";

export function rebuild(x, rows) {
  if (x instanceof Map) return new Map(rows);
  if (!iterable(x)) return Object.fromEntries(rows);
  const items = rows.map((row) => row[1]);
  if (x instanceof Set) return new Set(items);
  if (typeof x === "string") return items.join("");
  if (ArrayBuffer.isView(x)) return new x.constructor(items);
  return items;
}
