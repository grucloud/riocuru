import { checkKey } from "./checkKey.js";
import { read } from "./read.js";
import { eachItem, selectionPath } from "./selectionPath.js";
import { update } from "./update.js";

// Compile each wildcard once. Each item can extend the selection at its index.
function select(path, nested = false) {
  const wildcard = path.indexOf(eachItem);
  if (wildcard !== -1) {
    const prefix = path.slice(0, wildcard);
    const child = select(path.slice(wildcard + 1), true);
    return (source, out) => {
      const items = prefix.reduce(read, source);
      if (!Array.isArray(items)) return out;
      const previous = prefix.reduce(read, out);
      const result = items.map((item, index) =>
        child(item, previous?.[index] ?? {})
      );
      return prefix.length ? update(out, prefix, result) : result;
    };
  }
  return (source, out) => {
    const value = path.reduce(read, source);
    if (value === undefined) return out;
    if (nested || path.length !== 1) return update(out, path, value);
    checkKey(path[0]);
    out[path[0]] = value;
    return out;
  };
}

export const pick = (...paths) => {
  const selected = paths.flat().map((path) => select(selectionPath(path)));
  return (source) =>
    selected.reduce((out, project) => project(source, out), {});
};
