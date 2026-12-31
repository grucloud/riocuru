import { asyncIterable } from "./asyncIterable.js";
import { isIterator, syncIterator } from "./lazy.js";

// Leaving the loop closes the source
const firstAsync = async (source) => {
  for await (const item of source) return item;
};

export const first = (value) =>
  isIterator(value)
    ? syncIterator(value).find(() => true)
    : asyncIterable(value)
    ? firstAsync(value)
    : value?.[0];
