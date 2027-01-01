import { not } from "./not.js";
import { some } from "./some.js";

export const none = (test) => not(some(test));
