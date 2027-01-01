import { includes } from "./includes.js";
import { not } from "./not.js";

export const excludes = (item) => not(includes(item));
