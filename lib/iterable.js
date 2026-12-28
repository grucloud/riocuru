import { isFunction } from "./isFunction.js";

export const iterable = (x) => isFunction(x?.[Symbol.iterator]);
