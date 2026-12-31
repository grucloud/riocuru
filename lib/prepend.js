import { rejectIterator } from "./lazy.js";
import { listOf } from "./listOf.js";

export const prepend = (head) => {
  const list = listOf(head);
  return (value) =>
    Array.isArray(value)
      ? [].concat(list, value)
      : `${head}${rejectIterator(value, "prepend")}`;
};
