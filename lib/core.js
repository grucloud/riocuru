export const identity = (value) => value;
export const noop = () => {};
export const reject = (error) => Promise.reject(error);
export const isFunction = (value) => typeof value === "function";
export const isObject = (value) =>
  value != null && (typeof value === "object" || isFunction(value));
export const isString = (value) =>
  typeof value === "string" || value instanceof String;
export const pending = (value) => isFunction(value?.then);
export const asyncIterable = (x) => isFunction(x?.[Symbol.asyncIterator]);
export const iterable = (x) => isFunction(x?.[Symbol.iterator]);
export function entries(x) {
  if (x instanceof Map) return [...x];
  if (x instanceof Set) return [...x].map((v) => [v, v]);
  if (iterable(x)) return Array.from(x, (v, i) => [i, v]);
  return Object.entries(x);
}
function* rows(x) {
  if (x instanceof Map) yield* x;
  else if (iterable(x)) {
    let i = 0;
    for (const value of x) yield [x instanceof Set ? value : i++, value];
  } else yield* Object.entries(x);
}
// Resume iteration after a promise without recursing for synchronous items.
export function fold(x, start, step, stop) {
  if (asyncIterable(x))
    return (async () => {
      let acc = await start,
        i = 0;
      for await (const value of x) {
        acc = await step(acc, value, i++, x);
        if (stop(acc)) break;
      }
      return acc;
    })();
  const iterator = rows(x);
  function resume(acc) {
    while (!stop(acc)) {
      const item = iterator.next();
      if (item.done) return acc;
      const [key, value] = item.value;
      acc = step(acc, value, key, x);
      if (pending(acc)) return next(acc, resume);
    }
    iterator.return();
    return acc;
  }
  return next(start, resume);
}
export const next = (value, fn) =>
  pending(value) ? Promise.resolve(value).then(fn) : fn(value);
const invoke = (fn, args) => (args.length === 1 ? fn(args[0]) : fn(...args));
export const resolve = (value, args) =>
  isFunction(value) ? invoke(value, args) : value;
// A wrong argument throws when the stage is built, not later when it runs.
export const expectFunction = (fn) => {
  if (!isFunction(fn)) throw new TypeError("Expected a function");
  return fn;
};
// An operator whose first argument is its callback.
export const operator =
  (build) =>
  (fn, ...rest) =>
    build(expectFunction(fn), ...rest);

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
export function compose(...stages) {
  if (!stages.length || !stages.every(isFunction))
    throw new TypeError("Expected variadic stages");
  return pipe(...stages.reverse());
}

const tapEffect =
  (effect) =>
  (...args) => {
    const result = invoke(effect, args);
    const value = args[0];
    return pending(result) ? Promise.resolve(result).then(() => value) : value;
  };
// Pure annotations and Object.assign, not top-level assignments, let bundlers drop what is not imported.
export const tap = /* @__PURE__ */ Object.assign(tapEffect, {
  if: (test, effect) => when(test, tapEffect(effect)),
});
// A value is negated as is, like the operands of and, or and the comparisons: not(true)() is false.
export const not =
  (test) =>
  (...args) =>
    next(resolve(test, args), (value) => !value);
const chooseAsync = (yes, fn, args, invert) =>
  Promise.resolve(yes).then((ok) =>
    Boolean(ok) !== invert ? resolve(fn, args) : args[0]
  );
export const when =
  (test, fn) =>
  (...args) => {
    const yes = invoke(test, args);
    if (typeof yes?.then === "function")
      return chooseAsync(yes, fn, args, false);
    return yes ? resolve(fn, args) : args[0];
  };
export const unless =
  (test, fn) =>
  (...args) => {
    const yes = invoke(test, args);
    if (typeof yes?.then === "function")
      return chooseAsync(yes, fn, args, true);
    return yes ? args[0] : resolve(fn, args);
  };

export function switchCase(...cases) {
  if (cases.length % 2 === 0 || (cases.length === 1 && Array.isArray(cases[0])))
    throw new TypeError("Expected predicate/handler pairs and a fallback");
  function visit(args, i) {
    for (; i < cases.length - 1; i += 2) {
      const yes = resolve(cases[i], args);
      if (pending(yes))
        return Promise.resolve(yes).then((ok) =>
          ok ? resolve(cases[i + 1], args) : visit(args, i + 2)
        );
      if (yes) return resolve(cases[i + 1], args);
    }
    return resolve(cases[i], args);
  }
  return (...args) => visit(args, 0);
}
const withRecovery =
  (attempt, recover) =>
  (...args) => {
    try {
      const result = invoke(attempt, args);
      return pending(result) ? recoverAsync(result, recover, args) : result;
    } catch (error) {
      return recover(error, ...args);
    }
  };
const recoverAsync = (result, recover, args) =>
  Promise.resolve(result).catch((error) => recover(error, ...args));

// Keep cleanup outside recovery so a cleanup error is never caught twice.
export const tryCatch = (attempt, recover, finalize) => {
  const run = recover ? withRecovery(attempt, recover) : attempt;
  if (!finalize) return run;
  return (...args) => {
    let result;
    try {
      result = invoke(run, args);
      if (pending(result))
        return Promise.resolve(result).finally(() => invoke(finalize, args));
    } catch (error) {
      return next(invoke(finalize, args), () => {
        throw error;
      });
    }
    return next(invoke(finalize, args), () => result);
  };
};

// The tests are arguments, like the stages of pipe: and(f, g), not and([f, g]).
const logic =
  (stop) =>
  (...tests) => {
    if (tests.length === 1 && Array.isArray(tests[0]))
      throw new TypeError("Expected variadic tests");
    function check(args, i) {
      for (; i < tests.length; i++) {
        const result = resolve(tests[i], args);
        if (pending(result))
          return Promise.resolve(result).then((value) =>
            Boolean(value) === stop ? stop : check(args, i + 1)
          );
        if (Boolean(result) === stop) return stop;
      }
      return !stop;
    }
    return (...args) => check(args, 0);
  };
export const and = /* @__PURE__ */ logic(false);
export const or = /* @__PURE__ */ logic(true);
// A function on either side receives the input: eq(get("a"), get("b")) compares two fields.
// A single operand is the left one: lt(10) is x => 10 < x.
const compare =
  (op) =>
  (...operands) => {
    const [left, right] = operands;
    return (...args) => {
      const a = resolve(left, args);
      const b = operands.length === 1 ? args[0] : resolve(right, args);
      return pending(a) || pending(b)
        ? Promise.all([a, b]).then(([x, y]) => op(x, y))
        : op(a, b);
    };
  };
// Two dates are equal when their times are, as gte and lte already compare them.
export const eq = /* @__PURE__ */ compare(
  (a, b) =>
    a === b ||
    (a instanceof Date && b instanceof Date && a.getTime() === b.getTime())
);
export const gt = /* @__PURE__ */ compare((a, b) => a > b);
export const gte = /* @__PURE__ */ compare((a, b) => a >= b);
export const lt = /* @__PURE__ */ compare((a, b) => a < b);
export const lte = /* @__PURE__ */ compare((a, b) => a <= b);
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
