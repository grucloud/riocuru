import {
  collect,
  expectFunction,
  identity,
  isFunction,
  next,
  not,
  operator,
  pending,
  resolve,
} from "./core.js";
import { get } from "./object.js";

const asyncIterable = (x) => isFunction(x?.[Symbol.asyncIterator]);
const iterable = (x) => isFunction(x?.[Symbol.iterator]);
function entries(x) {
  if (x instanceof Map) return [...x];
  if (x instanceof Set) return [...x].map((v) => [v, v]);
  if (iterable(x)) return Array.from(x, (v, i) => [i, v]);
  return Object.entries(x);
}
function rebuild(x, rows) {
  if (x instanceof Map) return new Map(rows);
  if (!iterable(x)) return Object.fromEntries(rows);
  const items = rows.map((row) => row[1]);
  if (x instanceof Set) return new Set(items);
  if (typeof x === "string") return items.join("");
  if (ArrayBuffer.isView(x)) return new x.constructor(items);
  return items;
}

// Observe earlier rejections even if a later invocation throws synchronously.
function parallel(items, fn) {
  const out = new Array(items.length);
  let hasPromise = false;
  try {
    for (let i = 0; i < items.length; i++) {
      const result = fn(items[i], i, items);
      out[i] = result;
      hasPromise ||= typeof result?.then === "function";
    }
  } catch (error) {
    Promise.allSettled(out);
    throw error;
  }
  return hasPromise ? Promise.all(out) : out;
}

// A synchronous prefix needs no scheduling. Start workers on the first promise.
function pool(items, limit, fn) {
  const out = new Array(items.length);
  let i = 0;
  for (; i < items.length; i++) {
    const value = fn(items[i], i, items);
    if (typeof value?.then === "function")
      return finishPool(items, limit, fn, out, i, value);
    out[i] = value;
  }
  out.length = i;
  return out;
}
async function finishPool(items, limit, fn, out, i, first) {
  let cursor = i + 1;
  async function worker(start) {
    if (start === 0) out[i] = await first;
    while (cursor < items.length) {
      const j = cursor++;
      const value = fn(items[j], j, items);
      out[j] = typeof value?.then === "function" ? await value : value;
    }
  }
  if (limit === 1) await worker(0);
  else
    await Promise.all(
      Array.from(
        { length: Math.max(1, Math.min(limit, items.length - i)) },
        (_, k) => worker(k)
      )
    );
  out.length = cursor;
  return out;
}
// Inline thenable checks in both array loops so V8 can specialize each call site.
// Keep synchronous matches directly. Only the async suffix needs a decision buffer.
function filterArray(xs, test) {
  const out = [];
  for (let i = 0; i < xs.length; i++) {
    const item = xs[i];
    const keep = test(item, i, xs);
    if (!keep) continue;
    if (typeof keep.then === "function")
      return filterAsync(xs, test, i, keep, out);
    if (i in xs) out.push(item);
  }
  return out;
}

function filterAsync(xs, test, i, keep, out, invert = false) {
  const flags = new Array(Math.max(1, xs.length - i));
  flags[0] = keep;
  try {
    for (let j = i + 1; j < xs.length; j++) flags[j - i] = test(xs[j], j, xs);
  } catch (error) {
    Promise.allSettled(flags);
    throw error;
  }
  return Promise.all(flags).then((results) => {
    for (let j = 0; j < results.length; j++)
      if (Boolean(results[j]) !== invert && i + j in xs) out.push(xs[i + j]);
    return out;
  });
}

const visit = (fn, limit, mode) => (x) => {
  if (asyncIterable(x)) {
    const result = next(Array.fromAsync(x), visit(fn, limit, mode));
    return mode === "each" ? next(result, () => x) : result;
  }
  if (Array.isArray(x)) {
    if (mode === "filter") return filterArray(x, fn);
    const work = limit ? pool(x, limit, fn) : parallel(x, fn);
    return mode === "map" ? work : next(work, () => x);
  }
  const rows = entries(x);
  const invoke = ([key, value]) => fn(value, key, x);
  const results = limit ? pool(rows, limit, invoke) : parallel(rows, invoke);
  return next(results, (items) => {
    if (mode === "each") return x;
    if (mode === "filter")
      return rebuild(
        x,
        rows.filter((_, i) => items[i])
      );
    return rebuild(
      x,
      rows.map(([k], i) => [k, items[i]])
    );
  });
};
const mapEach = (fn) => visit(expectFunction(fn), 0, "map");
// Object.assign marked pure, not top-level assignments, lets bundlers drop map when not imported.
export const map = /* @__PURE__ */ Object.assign(mapEach, {
  series: (fn) => visit(expectFunction(fn), 1, "map"),
  pool: (limit, fn) => {
    if (!Number.isInteger(limit) || limit < 1)
      throw new RangeError("Expected positive concurrency");
    return visit(expectFunction(fn), limit, "map");
  },
  call: (fn, context) => mapEach(expectFunction(fn).bind(context)),
  entries: /* @__PURE__ */ operator(
    (fn) => (x) => next(parallel(entries(x), fn), (rows) => rebuild(x, rows))
  ),
});
export const filter = (fn) => visit(expectFunction(fn), 0, "filter");
export const filterOut = /* @__PURE__ */ operator((fn) => (xs) => {
  if (!Array.isArray(xs)) return filter(not(fn))(xs);
  const out = [];
  for (let i = 0; i < xs.length; i++) {
    const value = xs[i];
    const reject = fn(value, i, xs);
    if (typeof reject?.then === "function")
      return filterAsync(xs, fn, i, reject, out, true);
    if (!reject && i in xs) out.push(value);
  }
  return out;
});
export const forEach = /* @__PURE__ */ Object.assign(
  (fn) => visit(expectFunction(fn), 0, "each"),
  { series: (fn) => visit(expectFunction(fn), 1, "each") }
);
export const pluck = (path) => map(get(path));
// Keep the synchronous path to one pass over the shape.
const allOf = (shape) => {
  if (Array.isArray(shape))
    return (...args) => parallel(shape, (item) => resolve(item, args));
  if (iterable(shape) || asyncIterable(shape))
    return (...args) => map((item) => resolve(item, args))(shape);
  return (...args) => {
    const out = {};
    const keys = Object.keys(shape);
    let hasPromise = false;
    try {
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const value = resolve(shape[key], args);
        if (key === "__proto__")
          Object.defineProperty(out, key, {
            value,
            enumerable: true,
            writable: true,
            configurable: true,
          });
        else out[key] = value;
        hasPromise ||= typeof value?.then === "function";
      }
    } catch (error) {
      Promise.allSettled(Object.values(out));
      throw error;
    }
    if (!hasPromise) return out;
    return Promise.all(Object.values(out)).then((values) => {
      for (let i = 0; i < keys.length; i++) out[keys[i]] = values[i];
      return out;
    });
  };
};
export const all = /* @__PURE__ */ Object.assign(allOf, {
  // An array runs in one loop until its first promise, then in the series pool.
  series:
    (shape) =>
    (...args) => {
      if (!Array.isArray(shape))
        return map.series((item) => resolve(item, args))(shape);
      const out = new Array(shape.length);
      for (let i = 0; i < shape.length; i++) {
        const value = resolve(shape[i], args);
        if (typeof value?.then === "function")
          return finishPool(
            shape,
            1,
            (item) => resolve(item, args),
            out,
            i,
            value
          );
        out[i] = value;
      }
      return out;
    },
});
export const assign = (shape) => {
  const construct = all(shape);
  return (x) => {
    const keys = Object.keys(shape);
    if (keys.length === 1) {
      const key = keys[0];
      const value = shape[key];
      return next(isFunction(value) ? value(x) : value, (field) => ({
        ...x,
        [key]: field,
      }));
    }
    return next(construct(x), (fields) => ({ ...x, ...fields }));
  };
};

function expand(value) {
  if (asyncIterable(value)) return Array.fromAsync(value);
  if (iterable(value)) return [...value];
  return value != null && typeof value === "object"
    ? Object.values(value)
    : [value];
}
function flattenArray(items) {
  const out = [];
  for (let i = 0; i < items.length; i++) {
    const part = items[i];
    if (!Array.isArray(part)) {
      return next(collect(Array.from(items.slice(i), expand)), (rest) =>
        out.concat(rest.flat())
      );
    }
    for (let j = 0; j < part.length; j++) out.push(part[j]);
  }
  return out;
}
export function flatten(x) {
  if (asyncIterable(x)) return next(Array.fromAsync(x), flatten);
  if (Array.isArray(x)) return flattenArray(x);
  if (!iterable(x))
    return Object.fromEntries(Object.values(x).flatMap(Object.entries));
  return next(flattenArray([...x]), (flat) =>
    rebuild(
      x,
      flat.map((item, i) => [i, item])
    )
  );
}
export const flatMap = /* @__PURE__ */ operator((fn) => (x) => {
  if (asyncIterable(x)) return next(Array.fromAsync(x), flatMap(fn));
  if (Array.isArray(x)) return next(parallel([...x], fn), flattenArray);
  if (!iterable(x)) return next(map(fn)(x), flatten);
  return next(map(fn)([...x]), (items) =>
    next(flattenArray(items), (flat) =>
      rebuild(
        x,
        flat.map((item, i) => [i, item])
      )
    )
  );
});

const absent = Symbol();
function* rows(x) {
  if (x instanceof Map) yield* x;
  else if (iterable(x)) {
    let i = 0;
    for (const value of x) yield [x instanceof Set ? value : i++, value];
  } else yield* Object.entries(x);
}
// Resume iteration after a promise without recursing for synchronous items.
function fold(x, start, step, stop) {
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

// Only enter the async loop once, at the first pending accumulator.
function reduceArray(xs, step, acc, i) {
  if (pending(acc)) return resumeArray(xs, step, acc, i);
  // Process two items per turn, checking for suspension after each step.
  while (i < xs.length) {
    acc = step(acc, xs[i], i++, xs);
    if (typeof acc?.then === "function") return resumeArray(xs, step, acc, i);
    if (i >= xs.length) break;
    acc = step(acc, xs[i], i++, xs);
    if (typeof acc?.then === "function") return resumeArray(xs, step, acc, i);
  }
  return acc;
}

async function resumeArray(xs, step, acc, i) {
  acc = await acc;
  while (i < xs.length) {
    acc = step(acc, xs[i], i++, xs);
    if (pending(acc)) acc = await acc;
  }
  return acc;
}

export const reduce = /* @__PURE__ */ operator(
  (fn, initial = absent) =>
    (x) => {
      const start = resolve(initial, [x]);
      if (Array.isArray(x))
        return start === absent
          ? reduceArray(x, fn, x[0], 1)
          : reduceArray(x, fn, start, 0);
      return next(
        fold(
          x,
          start,
          (acc, value, key) =>
            acc === absent ? value : fn(acc, value, key, x),
          () => false
        ),
        (result) => (result === absent ? undefined : result)
      );
    }
);
const search = (predicate, hit, miss) => (x) =>
  Array.isArray(x)
    ? searchArray(x, predicate, hit, miss)
    : next(
        fold(
          x,
          absent,
          (_, v, k) =>
            next(predicate(v, k, x), (yes) => (yes ? [hit(v, k)] : absent)),
          (value) => value !== absent
        ),
        (result) => (result === absent ? miss : result[0])
      );
export const find = /* @__PURE__ */ operator((test) => {
  const other = search(test, identity, undefined);
  return (xs) => (Array.isArray(xs) ? findArray(xs, test) : other(xs));
});
function findArray(xs, test) {
  for (let i = 0; i < xs.length; i++) {
    const value = xs[i];
    const yes = test(value, i, xs);
    if (typeof yes?.then === "function")
      return resumeFind(xs, test, i, value, yes);
    if (yes) return value;
  }
  return undefined;
}
// Return the value as tested, and await only the results that are promises.
async function resumeFind(xs, test, i, value, yes) {
  if (await yes) return value;
  while (++i < xs.length) {
    value = xs[i];
    const result = test(value, i, xs);
    if (typeof result?.then === "function" ? await result : result)
      return value;
  }
  return undefined;
}
function searchArray(xs, test, hit, miss) {
  for (let i = 0; i < xs.length; i++) {
    const value = xs[i];
    const yes = test(value, i, xs);
    if (typeof yes?.then === "function")
      return resumeSearch(xs, test, hit, miss, i, value, yes);
    if (yes) return hit(value, i);
  }
  return miss;
}
async function resumeSearch(xs, test, hit, miss, i, value, yes) {
  if (await yes) return hit(value, i);
  while (++i < xs.length) {
    value = xs[i];
    if (await test(value, i, xs)) return hit(value, i);
  }
  return miss;
}
const indexHit = (_, key) => key;
export const findIndex = /* @__PURE__ */ operator((test) => (xs) => {
  if (!Array.isArray(xs)) return search(test, indexHit, -1)(xs);
  for (let i = 0; i < xs.length; i++) {
    const yes = test(xs[i], i, xs);
    if (typeof yes?.then === "function") return resumeIndex(xs, test, i, yes);
    if (yes) return i;
  }
  return -1;
});
async function resumeIndex(xs, test, i, yes) {
  if (await yes) return i;
  while (++i < xs.length) if (await test(xs[i], i, xs)) return i;
  return -1;
}
export const some = /* @__PURE__ */ operator((fn) =>
  search(fn, () => true, false)
);
export const every = /* @__PURE__ */ operator((test) => (xs) => {
  if (!Array.isArray(xs)) return search(not(test), () => false, true)(xs);
  for (let i = 0; i < xs.length; i++) {
    const yes = test(xs[i], i, xs);
    if (!yes) return false;
    if (typeof yes.then === "function") return resumeEvery(xs, test, i, yes);
  }
  return true;
});
async function resumeEvery(xs, test, i, yes) {
  if (!(await yes)) return false;
  while (++i < xs.length) if (!(await test(xs[i], i, xs))) return false;
  return true;
}

const selector = (by) => (isFunction(by) ? by : get(by));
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
export const maxBy = (by) => (x) =>
  next(
    reduce(
      (best, item) =>
        next(selector(by)(item), (key) =>
          !best || key > best.key ? { key, item } : best
        ),
      null
    )(x),
    (best) => best?.item
  );
export const differenceWith = (compare, universe) => (excluded) =>
  filterOut((item) => some((other) => compare(item, other))(excluded))(
    universe
  );
export const unionWith = (compare) => (arrays) =>
  reduce(
    (out, item) =>
      next(some((other) => compare(item, other))(out), (exists) => {
        if (!exists) out.push(item);
        return out;
      }),
    []
  )(arrays.flat());
