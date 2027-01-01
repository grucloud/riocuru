# riocuru

Functional pipelines and collection utilities for JavaScript, synchronous or async. Small, with TypeScript declarations and no runtime dependencies. Runs on Node.js, Bun and modern browsers.

riocuru was written independently from the [public Rubico API documentation](https://rubico.land/docs/). [RUBICO.md](RUBICO.md) lists where the two differ.

## Start with a pipeline

Install with `npm install riocuru`.

```js
import { filter, get, map, pipe, pluck, reduce, objOf } from "riocuru";

const total = pipe(
  filter(get("paid")),
  pluck("cents"),
  reduce((sum, cents) => sum + cents, 0),
  objOf("paidCents")
);

pipe(
  [
    { paid: true, cents: 250 },
    { paid: false, cents: 100 },
  ],
  total
);
// { paidCents: 250 }

const load = (id) => Promise.resolve({ paid: true, cents: id * 100 });
pipe([1, 2, 3], map.pool(2, load), total);
// A promise of { paidCents: 600 }
```

Most riocuru functions, such as `map`, `filter`, `reduce`, `get` and `switchCase`, are operators: you call one with the arguments that say what to do, such as a callback, a path or an initial value, not with the data, and it returns a stage. A stage is a function of the data flowing through the pipeline: `filter(get("paid"))` is a stage that keeps the paid orders of the array it receives, and `reduce((sum, cents) => sum + cents, 0)` is one that sums the numbers it receives. The operator never takes the data itself: the pipeline passes it to the stage when it runs. So a step is just `filter(get("paid"))`, not a function written to receive the data, such as `(orders) => orders.filter((order) => order.paid)`, and the same stage can be reused in several pipelines.

Some functions, such as `first`, `size` and `identity`, take only the data: each is already a stage, so put it in `pipe` without calling it, as in `pipe(orders, filter(get("paid")), size)`. Pass stages to `pipe` and `compose` as separate arguments. `compose` runs right to left. Pass predicate / result pairs to `switchCase`, followed by one fallback.

```js
import { gte, pipe, size, switchCase } from "riocuru";

const label = switchCase(gte(size, 10), "many", gte(size, 1), "a few", "none");

pipe([1, 2, 3], label); // "a few"
pipe([], label); // "none"
```

## Lint with eslint-plugin-riocuru

[eslint-plugin-riocuru](https://github.com/grucloud/eslint-plugin-riocuru) checks that code uses riocuru's pipelines instead of imperative JavaScript: no `if`, `let` or `async`/`await`, stages instead of arrow wrappers, and riocuru's calling conventions, such as a fallback in each `switchCase`. Each message names the riocuru code to write instead, such as `pluck("cents")` for `map(get("cents"))`. The examples above pass its recommended rules.

```sh
npm install --save-dev eslint eslint-plugin-riocuru
```

```js
// eslint.config.js
import riocuru from "eslint-plugin-riocuru";

export default [...riocuru.configs.recommended];
```

## API

[Function reference](API.md) · [TypeScript signatures](index.d.ts)

Select a function for its purpose, the JavaScript it can replace, an example and related ESLint rules. Import the parent for attached methods such as `map.pool` and `Transducer.filter`.

| Task                  | Functions                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Compose and inspect   | [`pipe`](docs/pipe.md), [`compose`](docs/compose.md), [`tap`](docs/tap.md), [`tap.if`](docs/tap.if.md), [`trace`](docs/trace.md), [`identity`](docs/identity.md), [`noop`](docs/noop.md), [`memoize`](docs/memoize.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Branch and recover    | [`switchCase`](docs/switchCase.md), [`when`](docs/when.md), [`unless`](docs/unless.md), [`tryCatch`](docs/tryCatch.md), [`reject`](docs/reject.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Construct data        | [`all`](docs/all.md), [`all.series`](docs/all.series.md), [`assign`](docs/assign.md), [`objOf`](docs/objOf.md), [`applyTo`](docs/applyTo.md), [`callProp`](docs/callProp.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Read and update       | [`get`](docs/get.md), [`set`](docs/set.md), [`evolve`](docs/evolve.md), [`pick`](docs/pick.md), [`omit`](docs/omit.md), [`defaultsDeep`](docs/defaultsDeep.md), [`mergeWith`](docs/mergeWith.md), [`pluck`](docs/pluck.md), [`pluck.deep`](docs/pluck.deep.md), [`sortKeys`](docs/sortKeys.md), [`sortKeys.deep`](docs/sortKeys.deep.md), [`keys`](docs/keys.md), [`values`](docs/values.md), [`values.deep`](docs/values.deep.md)                                                                                                                                                                                                                                                                                             |
| Iterate               | [`map`](docs/map.md), [`map.call`](docs/map.call.md), [`map.deep`](docs/map.deep.md), [`map.entries`](docs/map.entries.md), [`mapKeys`](docs/mapKeys.md), [`map.series`](docs/map.series.md), [`map.pool`](docs/map.pool.md), [`forEach`](docs/forEach.md), [`forEach.series`](docs/forEach.series.md), [`filter`](docs/filter.md), [`filterMap`](docs/filterMap.md), [`filter.deep`](docs/filter.deep.md), [`filterOut`](docs/filterOut.md), [`filterOut.deep`](docs/filterOut.deep.md), [`flatMap`](docs/flatMap.md), [`flatten`](docs/flatten.md), [`reduce`](docs/reduce.md), [`reduceRight`](docs/reduceRight.md), [`sum`](docs/sum.md), [`scan`](docs/scan.md), [`lazy`](docs/lazy.md), [`lazyAsync`](docs/lazyAsync.md) |
| Search and group      | [`some`](docs/some.md), [`every`](docs/every.md), [`find`](docs/find.md), [`findIndex`](docs/findIndex.md), [`findLast`](docs/findLast.md), [`findLastIndex`](docs/findLastIndex.md), [`first`](docs/first.md), [`last`](docs/last.md), [`groupBy`](docs/groupBy.md), [`indexBy`](docs/indexBy.md), [`countBy`](docs/countBy.md), [`partition`](docs/partition.md), [`reverse`](docs/reverse.md), [`sort`](docs/sort.md), [`sortBy`](docs/sortBy.md), [`minBy`](docs/minBy.md), [`maxBy`](docs/maxBy.md)                                                                                                                                                                                                                       |
| Compare               | [`eq`](docs/eq.md), [`gt`](docs/gt.md), [`gte`](docs/gte.md), [`lt`](docs/lt.md), [`lte`](docs/lte.md), [`and`](docs/and.md), [`or`](docs/or.md), [`not`](docs/not.md), [`isDeepEqual`](docs/isDeepEqual.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Inspect collections   | [`size`](docs/size.md), [`isEmpty`](docs/isEmpty.md), [`has`](docs/has.md), [`includes`](docs/includes.md), [`isIn`](docs/isIn.md), [`isFunction`](docs/isFunction.md), [`isNil`](docs/isNil.md), [`isObject`](docs/isObject.md), [`isPlainObject`](docs/isPlainObject.md), [`isString`](docs/isString.md)                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Combine               | [`append`](docs/append.md), [`prepend`](docs/prepend.md), [`zip`](docs/zip.md), [`pairwise`](docs/pairwise.md), [`uniq`](docs/uniq.md), [`uniqBy`](docs/uniqBy.md), [`differenceWith`](docs/differenceWith.md), [`intersectionWith`](docs/intersectionWith.md), [`unionWith`](docs/unionWith.md)                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Strings and sequences | [`at`](docs/at.md), [`endsWith`](docs/endsWith.md), [`indexOf`](docs/indexOf.md), [`join`](docs/join.md), [`match`](docs/match.md), [`matchAll`](docs/matchAll.md), [`replace`](docs/replace.md), [`replaceAll`](docs/replaceAll.md), [`slice`](docs/slice.md), [`split`](docs/split.md), [`startsWith`](docs/startsWith.md), [`toLowerCase`](docs/toLowerCase.md), [`toUpperCase`](docs/toUpperCase.md), [`trim`](docs/trim.md), [`take`](docs/take.md), [`takeLast`](docs/takeLast.md), [`drop`](docs/drop.md), [`dropLast`](docs/dropLast.md)                                                                                                                                                                               |
| Transform             | [`transform`](docs/transform.md), [`Transducer.map`](docs/Transducer.map.md), [`Transducer.filter`](docs/Transducer.filter.md), [`Transducer.flatMap`](docs/Transducer.flatMap.md), [`Transducer.forEach`](docs/Transducer.forEach.md), [`Transducer.passthrough`](docs/Transducer.passthrough.md), [`Transducer.tryCatch`](docs/Transducer.tryCatch.md)                                                                                                                                                                                                                                                                                                                                                                       |

### pipe

Only `pipe` has two invocation modes. A function in the first position builds a reusable pipeline. A data value in that position starts execution immediately. Use `pipe({ fn }, get("fn"), stage)` to pass a function as data. Only the first stage receives multiple arguments. A synchronous path returns its value directly. Encountering a promise makes downstream stages wait for its resolution.

### Async behavior

- `map`, `filter`, `forEach` and `all` start independent work concurrently. Results retain input order. Use `.series` for sequential effects or `map.pool(limit, fn)` to cap concurrency.
- `reduce`, `reduceRight` and `scan` await each accumulator. Supply a factory for fresh mutable state, e.g. `reduce(addToSet, () => new Set())`.
- `scan` takes the arguments of `reduce`, and returns an array with the accumulator of each item: `pipe([1, 2, 3], scan(add, 0))` is `[1, 3, 6]`. The initial value is not in it, unlike with `scan` of Ramda. Without an initial value, the first item starts, and is the first result.
- Search operations short-circuit. `tryCatch(attempt, recover)` handles synchronous throws and promise rejections. Recovery receives the error followed by the original arguments.
- `eq(get("id"), 7)` compares one selected value. A function on either side receives the input, so `gt(get("score"), get("best"))` compares two fields of one value. `eq` is `===`, except that two dates are equal when their times are. Called with one value, that value is the left operand: `pipe(12, lt(10))` is true, since 10 < 12.
- `null` and `undefined` are a missing collection. `map`, `filter`, `filterOut`, `forEach`, `flatMap`, `flatten`, `pluck` and `scan` return them as they are. `some` and `find` find nothing, `every` is `true`, and `reduce` and `reduceRight` return their initial value.
- `flatten` and `flatMap` flatten one level of arrays, like `Array.prototype.flat`: any other item, such as a string, an object or a set, is kept as it is. `pipe(["ab", "cd"], flatMap(identity))` is `["ab", "cd"]`.
- `defaultsDeep` merges two plain objects or two arrays, and keeps any other value, such as a function or a date, as it is.
- `get` accepts dot paths, bracket indices and key arrays. Its fallback replaces `undefined` and `null`, like `??`, and keeps the other falsy values: `get("tags", [])` gives `[]` for `{ tags: null }`. From a `Map`, it reads the entries, not the properties: `pipe(new Map([["a", 1]]), get("a"))` is `1`, and `get("size")` is `undefined`, so use `size`. `set`, `pick` and `omit` copy affected branches and reject prototype-related write paths. `pipe(actual, isDeepEqual(expected))` compares acyclic data, including maps and sets in iteration order.

### Select, sort and split collections

```js
import {
  countBy,
  get,
  indexBy,
  intersectionWith,
  minBy,
  partition,
  pipe,
  sortBy,
  uniqBy,
} from "riocuru";

const rows = [
  { id: 1, name: "Ada", active: true },
  { id: 2, name: "Ben", active: false },
  { id: 1, name: "Amy", active: true },
];

const byId = pipe(rows, indexBy(get("id")));
pipe(byId, get([1])); // Amy's row
pipe(rows, countBy("active")); // Map { true => 2, false => 1 }
pipe(rows, uniqBy("id"), sortBy("name")); // Ada and Ben
pipe(rows, minBy("name")); // Ada's row
const [active, inactive] = pipe(rows, partition(get("active")));

const shared = intersectionWith((left, right) => left.id === right.id);
pipe([rows, [{ id: 1 }]], shared); // [rows[0]]
```

- Like `groupBy`, the `By` helpers accept a selector or a property path. They evaluate each key once in input order and await asynchronous keys.
- `indexBy` and `countBy` return maps. For duplicate keys, `indexBy` keeps the last value and `uniqBy` keeps the first. Keys follow JavaScript `Map` equality.
- `sort()` uses native default ordering. `sort(compare)` takes a synchronous comparator. Both return a sorted copy and leave the input unchanged.
- `sortBy` returns a new array in ascending order. Equal keys retain their order. Missing keys (`null`, `undefined` and `NaN`) come last. `minBy` returns the first item with the smallest comparable key, or `undefined` for an empty collection.
- `partition` tests each item once with its key and source. Both result arrays preserve their input order.
- `intersectionWith` takes an array of arrays and returns the first distinct representatives from the first array that match an item in every other array. The comparator receives the candidate first and may return a promise. An empty input returns `[]`.

### Cache function results with memoize

`pipe({ fn }, get("fn"), memoize())` creates a function with its own `Map`. By default, only the first argument is the cache key. Objects match by reference. Use a synchronous resolver when a field or several arguments determine the result.

```js
import { eq, first, get, last, map, memoize, pipe } from "riocuru";

const parse = pipe(JSON, get("parse"), memoize());
pipe(['{"id":7}', '{"id":7}'], map(parse), eq(first, last)); // true

const fetchUser = async ({ id }) => {
  const response = await fetch(`/users/${id}`);
  if (!response.ok) throw new Error(response.statusText);
  return response.json();
};
const loadUser = pipe(
  { fetchUser },
  get("fetchUser"),
  memoize({ resolver: get("id") })
);

const user = await pipe({ id: 7 }, loadUser);
loadUser.cache.has(7); // true
loadUser.cache.delete(7); // refresh on the next call
loadUser.cache.clear(); // discard all entries
```

The resolver and wrapped function receive the same `this` and arguments. Include the receiver in the key if it affects the result. Calls without arguments share the `undefined` key. Falsy results, including `undefined`, are cached.

Concurrent calls with the same key share one promise. A fulfilled promise stays cached. A rejected promise is evicted so the next call can retry. Synchronous errors propagate without creating an entry. The cache has no automatic size limit or expiry.

### isPlainObject

`isPlainObject(value)` returns `true` when the value is an object whose direct prototype is the current realm’s `Object.prototype` or `null`. Arrays, dates, maps, sets, functions and class instances return `false`.

```js
import { isPlainObject, pipe } from "riocuru";

pipe({ id: 1 }, isPlainObject); // true
pipe(Object.create(null), isPlainObject); // true
pipe(new Date(), isPlainObject); // false
pipe([], isPlainObject); // false
```

In TypeScript, the predicate narrows an unknown value to `Record<string, unknown>`. Check each field before using it as a specific type.

### Merge records with a custom rule

`mergeWith({ customizer })` accepts a single array containing the target followed by its sources. It applies each source from left to right without writing to the inputs. Here the deployment overrides replace arrays while preserving other defaults.

```js
import { mergeWith, pipe } from "riocuru";

const mergeConfig = mergeWith({
  customizer: (current, incoming) =>
    Array.isArray(current) ? incoming : undefined,
});

const config = pipe(
  [
    { server: { port: 80, zones: ["a", "b"] } },
    { server: { port: 443 } },
    { server: { zones: ["c"] } },
  ],
  mergeConfig
);
// { server: { port: 443, zones: ["c"] } }
```

The customizer receives `(current, incoming, key, target, source, stack)` at each level. Return `undefined` to merge plain objects recursively, merge arrays by index, or replace a value with the incoming one. An incoming `undefined` preserves the current value. Any other custom result, including `null`, wins. A promise pauses the merge until it settles.

Only own enumerable string keys are merged. Treat callback inputs as read-only. Unchanged branches may be shared. As with `set`, prototype-related write keys are rejected.

### Cleanup with tryCatch

`tryCatch(attempt, recover, finalize)` runs the optional `finalize` callback once with the original arguments after the attempt and any recovery have settled. Pass `undefined` for recovery to propagate the original error after cleanup.

```js
import { callProp, pipe, tryCatch } from "riocuru";

const file = {
  readFile: async () => "hello",
  close: async () => {},
};

await pipe(
  file,
  tryCatch(callProp("readFile", "utf8"), undefined, callProp("close"))
);
// "hello"
```

A successful cleanup preserves the result or error. If cleanup throws or rejects, its error takes precedence and bypasses recovery. Async cleanup is awaited, even when the attempt is synchronous.

### transform

`transform(transducer, initial)` passes each item of a collection through a transducer, then adds it to a copy of `initial`, whose type sets the result. An array item adds its items, one level, like `concat`, to an array, a set or a typed array: an array, a string, a set, a typed array, an object, which takes the fields of each item, or a sink with `write` or `concat`, such as a Node.js stream. A function `initial` is called with the collection. With `null`, the items are dropped: only the effects run.

A transducer, such as `Transducer.map(fn)`, takes a reducer and returns another one. `compose` chains them, and each item goes through all of them before the next item: no array is built between the steps.

```js
import { compose, pipe, transform, Transducer } from "riocuru";

const squaredOdds = compose(
  Transducer.filter((n) => n % 2 === 1),
  Transducer.map((n) => n ** 2)
);

pipe([1, 2, 3, 4, 5], transform(squaredOdds, [])); // [1, 9, 25]
pipe([1, 2, 3, 4, 5], transform(squaredOdds, "")); // "1925"
pipe([1, 2, 3, 4, 5], transform(squaredOdds, new Set())); // Set { 1, 9, 25 }
```

The items are read one at a time, from an array, an iterable, an async iterable or the values of an object, and an async callback finishes before the next item. `Transducer.flatMap` adds each item of an array result, and any other result as one item. `Transducer.tryCatch(transducer, catcher)` drops an item whose transducer throws or rejects: the catcher gets the error and the item.

## Lazy evaluation

Use [`lazy`](docs/lazy.md) to explicitly opt into ES2025 synchronous iterator
helpers. Ordinary collections and unmarked iterators retain eager semantics.

```js
import { pipe, lazy, filter, map, take } from "riocuru";

pipe(
  [1, 2, 3, 4, 5, 6],
  lazy,
  filter((n) => n % 2 === 0),
  map((n) => n * 10),
  take(2),
  Array.from
);
// [20, 40]
```

Lazy `map`, `filter`, `filterOut` and `flatMap` require synchronous callbacks.
For asynchronous callbacks, a paginator or a stream, use [`lazyAsync`](docs/lazyAsync.md):
it reads one item at a time, and stops at the first match.
Materialize with `Array.from` before operations that require an array.

## Development

- `npm ci` installs the development tools.
- `npm test` runs Node's test runner and enforces 100% line, branch and function coverage across the runtime.
- `npm run typecheck` compiles positive and negative examples with strict TypeScript.
- `npm run browser` runs a native ESM smoke test with locally installed Google Chrome.
- Run `npm ci --prefix benchmark` once, then `npm run bench` to compare Riocuru, Rubico and Rambda. See [sync and async timings and bundle sizes](benchmark/README.md).
- `npm pack --dry-run` checks the publication contents. The prepack hook runs tests and type checks.

MIT licensed.
