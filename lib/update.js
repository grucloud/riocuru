import { checkKey } from "./checkKey.js";

export function update(source, keys, value, i = 0) {
  const key = keys[i];
  checkKey(key);
  const out = Array.isArray(source) ? source.slice() : { ...source };
  out[key] = i + 1 < keys.length ? update(out[key], keys, value, i + 1) : value;
  return out;
}
