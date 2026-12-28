import { isFunction } from "./isFunction.js";

export const values = (value) =>
  isFunction(value?.values) ? [...value.values()] : Object.values(value ?? {});
