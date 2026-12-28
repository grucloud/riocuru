import { finishPool } from "./finishPool.js";

// A synchronous prefix needs no scheduling. Start workers on the first promise.
export function pool(items, limit, fn) {
  const out = new Array(items.length);
  let i = 0;
  for (; i < items.length; i++) {
    const value = fn(items[i], i, items);
    if (typeof value?.then === "function")
      return finishPool(items, limit, fn, out, i, value);
    out[i] = value;
  }
  out.length = i;
  return out;
}
