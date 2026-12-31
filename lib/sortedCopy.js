import { setOwn } from "./setOwn.js";

export const alphabetical = (left, right) => left.localeCompare(right);

export function sortedCopy(source, compare, visit, copies) {
  const array = Array.isArray(source);
  const result = array
    ? new Array(source.length)
    : Object.create(Object.getPrototypeOf(source));
  copies?.set(source, result);
  const keys = Object.keys(source);
  if (!array) keys.sort(compare);
  for (const symbol of Object.getOwnPropertySymbols(source)) {
    if (Object.prototype.propertyIsEnumerable.call(source, symbol))
      keys.push(symbol);
  }
  for (const key of keys) setOwn(result, key, visit(source[key], key));
  return result;
}
