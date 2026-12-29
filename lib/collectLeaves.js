import { isPlainObject } from "./isPlainObject.js";

export function collectLeaves(input, name) {
  const result = [];
  const ancestors = new WeakSet();

  function visit(value, key) {
    const array = Array.isArray(value);
    if (!array && !isPlainObject(value)) {
      if (name === undefined || key === name) result.push(value);
      return;
    }

    // Skip back edges, but count a shared record once per path.
    if (ancestors.has(value)) return;
    ancestors.add(value);
    for (const field of Object.keys(value)) {
      visit(value[field], array ? undefined : field);
    }
    ancestors.delete(value);
  }

  visit(input);
  return result;
}
