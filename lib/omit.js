import { checkKey } from "./checkKey.js";
import { isPlainObject } from "./isPlainObject.js";
import { eachItem, selectionPath } from "./selectionPath.js";

const isOrdinary = (source) =>
  Object.getPrototypeOf(source) === Object.prototype;

const copy = (source) => {
  if (Array.isArray(source)) return source.slice();
  return isOrdinary(source)
    ? { ...source }
    : Object.setPrototypeOf({ ...source }, Object.getPrototypeOf(source));
};

const withoutKey = (source, key) => {
  const { [key]: _, ...rest } = source;
  return rest;
};

// Copying the other keys is faster than deleting from a copy, which also gives an object slow to read
const withoutKeys = (source, names) => {
  const out = {};
  for (const key of Object.keys(source)) {
    if (names.includes(key)) continue;
    // Assigning an inherited name, as __proto__, would not always add it
    if (key in out)
      Object.defineProperty(out, key, {
        value: source[key],
        enumerable: true,
        configurable: true,
        writable: true,
      });
    else out[key] = source[key];
  }
  return out;
};

// Without the keys, the value is kept as it is: a null, a string or a date does not become an object.
const removeKeys = (keys) => {
  const names = keys.map((key) =>
    typeof key === "symbol" ? key : String(key)
  );
  return (source) => {
    keys.forEach(checkKey);
    if (source === null || typeof source !== "object") return source;
    if (!Array.isArray(source)) {
      if (isOrdinary(source)) {
        if (names.length === 1) return withoutKey(source, names[0]);
        if (!Object.getOwnPropertySymbols(source).length)
          return withoutKeys(source, names);
      }
      if (
        !isPlainObject(source) &&
        !names.some((name) => Object.hasOwn(source, name))
      )
        return source;
    }
    const out = copy(source);
    for (const name of names) delete out[name];
    return out;
  };
};

const removeInside = (remove, key) =>
  key === eachItem
    ? (source) =>
        Array.isArray(source) ? source.map((item) => remove(item)) : source
    : (source) => {
        checkKey(key);
        if (source === null || typeof source !== "object") return source;
        const found = Object.hasOwn(source, key);
        if (!found && !Array.isArray(source) && !isPlainObject(source))
          return source;
        const out = copy(source);
        if (found && Object.hasOwn(out, key)) out[key] = remove(out[key]);
        return out;
      };

export const omit = (...paths) => {
  const steps = [];
  let keys;
  for (const path of paths.flat().map(selectionPath)) {
    // Neighbouring keys of the root are removed with a single copy
    if (path.length === 1 && keys) keys.push(path[0]);
    else {
      const last = [path.at(-1)];
      keys = path.length === 1 ? last : undefined;
      steps.push({ parents: path.slice(0, -1), last });
    }
  }
  const removers = steps.map(({ parents, last }) =>
    parents.reduceRight(removeInside, removeKeys(last))
  );
  return (source) => removers.reduce((out, remove) => remove(out), source);
};
