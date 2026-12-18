export const identity = (value) => value;
export const noop = () => {};
export const isFunction = (value) => typeof value === "function";
export const isObject = (value) =>
  value != null && (typeof value === "object" || isFunction(value));
export const isString = (value) =>
  typeof value === "string" || value instanceof String;
export const pending = (value) => isFunction(value?.then);
export const next = (value, fn) =>
  pending(value) ? Promise.resolve(value).then(fn) : fn(value);
export const resolve = (value, args) =>
  isFunction(value) ? value(...args) : value;
export const collect = (items) =>
  items.some(pending) ? Promise.all(items) : items;

function run(value, stages) {
  for (const stage of stages) value = next(value, stage);
  return value;
}

export function pipe(first, ...rest) {
  if ((!rest.length && !isFunction(first)) || !rest.every(isFunction))
    throw new TypeError("Expected variadic stages");
  if (!isFunction(first)) return run(first, rest);
  return (...args) => run(first(...args), rest);
}
export function compose(...stages) {
  if (!stages.length || !stages.every(isFunction))
    throw new TypeError("Expected variadic stages");
  return pipe(...stages.reverse());
}

export const tap =
  (effect) =>
  (...args) =>
    next(effect(...args), () => args[0]);
export const not =
  (test) =>
  (...args) =>
    next(test(...args), (value) => !value);
export const when =
  (test, fn) =>
  (...args) =>
    next(test(...args), (ok) => (ok ? fn(...args) : args[0]));
export const unless = (test, fn) => when(not(test), fn);
tap.if = (test, effect) => when(test, tap(effect));

export function switchCase(...cases) {
  if (cases.length % 2 === 0 || (cases.length === 1 && Array.isArray(cases[0])))
    throw new TypeError("Expected predicate/handler pairs and a fallback");
  return (...args) => {
    function visit(i) {
      if (i === cases.length - 1) return resolve(cases[i], args);
      return next(resolve(cases[i], args), (ok) =>
        ok ? resolve(cases[i + 1], args) : visit(i + 2)
      );
    }
    return visit(0);
  };
}
export const tryCatch =
  (attempt, recover) =>
  (...args) => {
    const handle = (error) => recover(error, ...args);
    try {
      const value = attempt(...args);
      return pending(value) ? Promise.resolve(value).catch(handle) : value;
    } catch (error) {
      return handle(error);
    }
  };

const logic =
  (stop) =>
  (tests) =>
  (...args) => {
    function check(i) {
      if (i === tests.length) return !stop;
      return next(resolve(tests[i], args), (result) =>
        Boolean(result) === stop ? stop : check(i + 1)
      );
    }
    return check(0);
  };
export const and = logic(false);
export const or = logic(true);
// Two selectors support binary comparators such as sorting by a property.
const compare =
  (op) =>
  (...operands) =>
  (...args) => {
    const [left, right] = operands;
    const both = isFunction(left) && isFunction(right);
    const a = both ? left(args[0]) : resolve(left, args);
    const b =
      operands.length === 1
        ? args[0]
        : both
        ? right(args[1])
        : resolve(right, args);
    return next(collect([a, b]), ([x, y]) => op(x, y));
  };
export const eq = compare((a, b) => a === b);
export const gt = compare((a, b) => a > b);
export const gte = compare((a, b) => a >= b);
export const lt = compare((a, b) => a < b);
export const lte = compare((a, b) => a <= b);
export const callProp =
  (key, ...args) =>
  (value) =>
    value[key](...args);
export const applyTo = (value) => (fn) => fn(value);
export const objOf = (key) => (value) => ({ [key]: value });
export const trace = (...args) =>
  isFunction(args[0])
    ? (...input) => next(args[0](...input), trace)
    : (console.log(...args), args[0]);
