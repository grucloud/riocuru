import { filter } from "./filter.js";
import { isIn } from "./isIn.js";

export const intersection = (allowed) => filter(isIn(allowed));
