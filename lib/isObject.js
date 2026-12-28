import { isFunction } from "./isFunction.js";

export const isObject = (value) =>
  value != null && (typeof value === "object" || isFunction(value));
