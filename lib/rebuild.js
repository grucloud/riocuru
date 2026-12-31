import { iterable } from "./iterable.js";
import { setOwn } from "./setOwn.js";

// Object.fromEntries, without its slower iteration
const fromRows = (rows) => {
  const out = {};
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    // It throws for a row which is not an entry
    if (row === null || typeof row !== "object")
      return Object.fromEntries(rows);
    setOwn(out, row[0], row[1]);
  }
  return out;
};

export function rebuild(x, rows) {
  if (x instanceof Map) return new Map(rows);
  if (!iterable(x)) return fromRows(rows);
  const items = rows.map((row) => row[1]);
  if (x instanceof Set) return new Set(items);
  if (typeof x === "string") return items.join("");
  if (ArrayBuffer.isView(x)) return new x.constructor(items);
  return items;
}
