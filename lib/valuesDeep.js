import { collectLeaves } from "./collectLeaves.js";

export const valuesDeep = () => (input) => collectLeaves(input);
