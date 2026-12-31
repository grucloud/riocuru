import { rejectIterator } from "./lazy.js";

export const size = (value) =>
  value == null
    ? 0
    : typeof value === "string" ||
      Array.isArray(value) ||
      ArrayBuffer.isView(value)
    ? value.length
    : value instanceof Set || value instanceof Map
    ? value.size
    : Object.keys(rejectIterator(value, "size")).length;
