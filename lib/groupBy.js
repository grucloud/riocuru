import { next } from "./next.js";
import { reduce } from "./reduce.js";
import { selector } from "./selector.js";

function addGroup(groups, key, value) {
  const bucket = groups.get(key);
  if (bucket !== undefined) bucket.push(value);
  else groups.set(key, [value]);
  return groups;
}

export const groupBy = (by) => {
  const keyOf = selector(by);
  const group = reduce(
    (groups, v) => next(keyOf(v), (k) => addGroup(groups, k, v)),
    () => new Map()
  );
  return (xs) => {
    if (!Array.isArray(xs)) return group(xs);
    const groups = new Map();
    for (let i = 0; i < xs.length; i++) {
      const value = xs[i];
      const key = keyOf(value);
      if (typeof key?.then === "function")
        return resumeGroups(xs, keyOf, groups, i, key, value);
      addGroup(groups, key, value);
    }
    return groups;
  };
};

async function resumeGroups(xs, keyOf, groups, i, key, value) {
  addGroup(groups, await key, value);
  while (++i < xs.length) {
    const item = xs[i];
    addGroup(groups, await keyOf(item), item);
  }
  return groups;
}
