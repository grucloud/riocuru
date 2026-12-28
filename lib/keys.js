import { isFunction } from "./isFunction.js";

export const keys = (value) =>
  isFunction(value?.keys) ? [...value.keys()] : Object.keys(value ?? {});
