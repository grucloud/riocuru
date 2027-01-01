import { validateCount } from "./sequence.js";

export const tailSlice = (select) => (count) => {
  validateCount(count);
  return (source) => {
    if (typeof source?.slice !== "function")
      throw new TypeError("Expected an array, a string or a typed array");
    return select(source, Math.max(0, source.length - count));
  };
};
