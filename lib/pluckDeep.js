import { collectLeaves } from "./collectLeaves.js";

export const pluckDeep = (name) => {
  if (typeof name !== "string") throw new TypeError("Expected a field name");
  return (input) => collectLeaves(input, name);
};
