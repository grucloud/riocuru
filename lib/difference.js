import { filterOut } from "./filterOut.js";
import { isIn } from "./isIn.js";

export const difference = (excluded) => filterOut(isIn(excluded));
