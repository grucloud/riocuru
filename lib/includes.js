import { isFunction } from "./isFunction.js";
import { values } from "./values.js";

export const includes = (item) => (value) =>
  isFunction(value?.includes)
    ? value.includes(item)
    : values(value).includes(item);
