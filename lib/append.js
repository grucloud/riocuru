import { rejectIterator } from "./lazy.js";
import { listOf } from "./listOf.js";

// An array gets the item, any other value is joined as text, like a template literal.
export const append = (tail) => {
  const list = listOf(tail);
  return (value) =>
    Array.isArray(value)
      ? value.concat(list)
      : `${rejectIterator(value, "append")}${tail}`;
};
