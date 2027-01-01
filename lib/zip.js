import { expectArray } from "./expectArray.js";

export const zip = (left) => {
  expectArray(left);
  return (right) => {
    const length = Math.min(left.length, expectArray(right).length);
    const pairs = new Array(length);
    for (let i = 0; i < length; i++) pairs[i] = [left[i], right[i]];
    return pairs;
  };
};
