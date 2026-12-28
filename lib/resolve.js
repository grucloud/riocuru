import { invoke } from "./invoke.js";
import { isFunction } from "./isFunction.js";

export const resolve = (value, args) =>
  isFunction(value) ? invoke(value, args) : value;
