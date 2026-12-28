import { parts } from "./parts.js";
import { resolve } from "./resolve.js";
import { update } from "./update.js";

export const set = (path, value) => {
  const keys = parts(path);
  return (source) => {
    const result = resolve(value, [source]);
    return typeof result?.then === "function"
      ? Promise.resolve(result).then((v) => update(source, keys, v))
      : update(source, keys, result);
  };
};
