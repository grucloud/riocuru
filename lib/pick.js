import { checkKey } from "./checkKey.js";
import { parts } from "./parts.js";
import { read } from "./read.js";
import { update } from "./update.js";

export const pick = (...paths) => {
  const selected = paths.flat().map(parts);
  return (source) => {
    let out = {};
    for (const path of selected) {
      const value = path.reduce(read, source);
      if (value === undefined) continue;
      if (path.length === 1) {
        checkKey(path[0]);
        out[path[0]] = value;
      } else out = update(out, path, value);
    }
    return out;
  };
};
