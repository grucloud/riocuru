import { isFunction } from "./isFunction.js";

export const has = (key) => (value) =>
  isFunction(value?.has) ? value.has(key) : Object.hasOwn(value ?? {}, key);
