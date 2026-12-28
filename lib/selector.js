import { get } from "./get.js";
import { isFunction } from "./isFunction.js";

export const selector = (by) => (isFunction(by) ? by : get(by));
