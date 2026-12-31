import { rejectIterator } from "./lazy.js";

export const prepend = (head) => (value) =>
  Array.isArray(value)
    ? [].concat(head, value)
    : `${head}${rejectIterator(value, "prepend")}`;
