import { expectArray } from "./expectArray.js";

export const pairwise = (items) => {
  const length = expectArray(items).length;
  const pairs = new Array(Math.max(0, length - 1));
  for (let i = 1; i < length; i++) pairs[i - 1] = [items[i - 1], items[i]];
  return pairs;
};
