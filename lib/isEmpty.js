import { isPlainObject } from "./isPlainObject.js";
import { rejectIterator } from "./lazy.js";

// Whether a value has no elements: null, undefined, an empty string, array, Map, Set or plain object. A value that
// is not a collection, such as a number, a boolean or a date, is not empty.
// The keys of a plain object are data, whatever their names: { size: 0 } is not empty.
export const isEmpty = (value) =>
  value == null
    ? true
    : typeof value === "string" || Array.isArray(value)
    ? value.length === 0
    : isPlainObject(rejectIterator(value, "isEmpty")) ||
      value.constructor === Object
    ? Object.keys(value).length === 0
    : (value.length ?? value.size) === 0;
