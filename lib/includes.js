import { isPlainObject } from "./isPlainObject.js";
import { isFunction } from "./isFunction.js";
import { rejectIterator } from "./lazy.js";
import { values } from "./values.js";

export const includes = (item) => (value) =>
  isPlainObject(value)
    ? Object.values(rejectIterator(value, "includes")).includes(item)
    : isFunction(value?.includes)
    ? value.includes(item)
    : values(rejectIterator(value, "includes")).includes(item);
