import { checkKey } from "./checkKey.js";
import { isPlainObject } from "./isPlainObject.js";
import { parts } from "./parts.js";

// Without the key, the value is kept as it is: a null, a string or a date does not become an object.
function remove(source, keys, i = 0) {
  const key = keys[i];
  checkKey(key);
  if (source === null || typeof source !== "object") return source;
  const isArray = Array.isArray(source);
  if (!Object.hasOwn(source, key) && !isArray && !isPlainObject(source))
    return source;
  const out = isArray
    ? source.slice()
    : Object.setPrototypeOf({ ...source }, Object.getPrototypeOf(source));
  if (i + 1 === keys.length) delete out[key];
  else if (Object.hasOwn(out, key)) out[key] = remove(out[key], keys, i + 1);
  return out;
}

export const omit = (...paths) => {
  const selected = paths.flat().map(parts);
  return (source) => selected.reduce((out, path) => remove(out, path), source);
};
