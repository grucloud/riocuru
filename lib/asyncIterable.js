import { isFunction } from "./isFunction.js";

export const asyncIterable = (x) => isFunction(x?.[Symbol.asyncIterator]);
