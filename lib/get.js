import { parts } from "./parts.js";
import { read } from "./read.js";
import { resolve } from "./resolve.js";

// The fallback replaces undefined and null, like ??. Without a fallback, a null is returned as is.
export const get = (path, fallback) => {
  const keys = parts(path);
  return (value) => {
    let result = value;
    for (let i = 0; i < keys.length; i++) result = read(result, keys[i]);
    return result === undefined || (result === null && fallback !== undefined)
      ? resolve(fallback, [value])
      : result;
  };
};
