import { isFunction } from "./isFunction.js";

function run(value, stages) {
  for (let i = 0; i < stages.length; i++) {
    const stage = stages[i];
    if (!isFunction(stage)) throw new TypeError("Expected variadic stages");
    value =
      typeof value?.then === "function"
        ? Promise.resolve(value).then(stage)
        : stage(value);
  }
  return value;
}

export function pipe(first, ...rest) {
  if (!rest.length && !isFunction(first))
    throw new TypeError("Expected variadic stages");
  if (!isFunction(first)) return run(first, rest);
  return (...args) => run(first(...args), rest);
}
