import { isFunction } from "./isFunction.js";

export const pending = (value) => isFunction(value?.then);
