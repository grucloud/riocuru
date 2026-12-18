import {
  collect,
  identity,
  isFunction,
  next,
  not,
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
  try {
    for (let i = 0; i < items.length; i++) out[i] = fn(items[i], i, items);
  } catch (error) {
    Promise.allSettled(out);
    throw error;
  }
  return collect(out);
}

// Each worker takes another index only after its preceding result settles.
function pool(items, limit, fn) {
  let cursor = 0;
  const out = [];
  function worker() {
    while (cursor < items.length) {
      const i = cursor++;
      const result = fn(items[i], i);
      if (pending(result))
        return next(result, (value) => {
          out[i] = value;
          return worker();
        });
      out[i] = result;
    }
  }
  const workers = parallel(
    Array(Math.min(limit, items.length)).fill(null),
    worker
  );
  return next(workers, () => out);
}

const visit = (fn, limit, mode) => (x) => {
  if (asyncIterable(x)) {
    const result = next(Array.fromAsync(x), visit(fn, limit, mode));
    return mode === "each" ? next(result, () => x) : result;
  }
  if (Array.isArray(x)) {
    const work = limit
      ? pool(x, limit, (value, i) => fn(value, i, x))
      : parallel(x, fn);
    if (mode === "map") return work;
    return next(work, (results) =>
      mode === "each" ? x : x.filter((_, i) => results[i])
    );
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
export const map = (fn) => visit(fn, 0, "map");
map.series = (fn) => visit(fn, 1, "map");
map.pool = (limit, fn) => {
  if (!Number.isInteger(limit) || limit < 1)
    throw new RangeError("Expected positive concurrency");
  return visit(fn, limit, "map");
};
map.call = (fn, context) => map(fn.bind(context));
map.entries = (fn) => (x) =>
  next(parallel(entries(x), fn), (rows) => rebuild(x, rows));
export const filter = (fn) => visit(fn, 0, "filter");
export const filterOut = (fn) => filter(not(fn));
export const forEach = (fn) => visit(fn, 0, "each");
forEach.series = (fn) => visit(fn, 1, "each");
export const pluck = (path) => map(get(path));
const fan =
  (mapper) =>
  (shape) =>
  (...args) =>
    mapper((item) => resolve(item, args))(shape);
export const all = fan(map);
all.series = fan(map.series);
export const assign = (shape) => (x) =>
  next(all(shape)(x), (fields) => ({ ...x, ...fields }));

function expand(value) {
  if (asyncIterable(value)) return Array.fromAsync(value);
  if (iterable(value)) return [...value];
  return value != null && typeof value === "object"
    ? Object.values(value)
    : [value];
}
export function flatten(x) {
  if (asyncIterable(x)) return next(Array.fromAsync(x), flatten);
  if (!iterable(x))
    return Object.fromEntries(Object.values(x).flatMap(Object.entries));
  return next(collect(Array.from(x, expand)), (parts) =>
    rebuild(
      x,
      parts.flat().map((item, i) => [i, item])
    )
  );
}
export const flatMap = (fn) => (x) => {
  if (asyncIterable(x)) return next(Array.fromAsync(x), flatMap(fn));
  if (!iterable(x)) return next(map(fn)(x), flatten);
  return next(map(fn)([...x]), (items) =>
    next(flatten(items), (flat) =>
      rebuild(
        x,
        flat.map((item, i) => [i, item])
      )
    )
  );
};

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
  if (Array.isArray(x)) {
    let i = 0;
    function scan(acc) {
      while (i < x.length && !stop(acc)) {
        acc = step(acc, x[i], i++, x);
        if (pending(acc)) return next(acc, scan);
      }
      return acc;
    }
    return next(start, scan);
  }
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
export const reduce =
  (fn, initial = absent) =>
  (x) =>
    next(
      fold(
        x,
        resolve(initial, [x]),
        (acc, value, key) => (acc === absent ? value : fn(acc, value, key, x)),
        () => false
      ),
      (result) => (result === absent ? undefined : result)
    );
const search = (predicate, hit, miss) => (x) =>
  next(
    fold(
      x,
      absent,
      (_, v, k) =>
        next(predicate(v, k, x), (yes) => (yes ? [hit(v, k)] : absent)),
      (value) => value !== absent
    ),
    (result) => (result === absent ? miss : result[0])
  );
export const find = (fn) => search(fn, identity, undefined);
export const findIndex = (fn) => search(fn, (_, key) => key, -1);
export const some = (fn) => search(fn, () => true, false);
export const every = (fn) => search(not(fn), () => false, true);

const selector = (by) => (isFunction(by) ? by : get(by));
export const groupBy = (by) =>
  reduce(
    (groups, v) =>
      next(selector(by)(v), (key) => {
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(v);
        return groups;
      }),
    () => new Map()
  );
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
