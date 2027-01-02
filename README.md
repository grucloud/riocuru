# riocuru

Functional pipelines and collection utilities for JavaScript, synchronous or async. Code that says what it does, in fewer tokens, for the people and the AI agents who read and write it.

Small, with TypeScript declarations and no runtime dependencies. Runs on Node.js, Bun and modern browsers.

```sh
npm install riocuru
```

## Why riocuru

Take a common job: fetch the users, load the profiles of the active ones, ten at a time, and save the emails of the verified ones, without duplicates. With riocuru, the code is that sentence:

```js
import { filter, get, map, pipe, pluck, uniq } from "riocuru";

const processUsers = pipe(
  fetchUsers,
  filter(get("active")),
  map.pool(10, fetchProfile),
  filter(get("verified")),
  pluck("email"),
  uniq,
  saveEmails
);
```

In plain JavaScript, the same job is buried in a queue, a counter, a loop and temporary variables:

```js
const processUsers = async (query) => {
  const users = await fetchUsers(query);
  const active = users.filter((user) => user.active);
  const profiles = new Array(active.length);
  let next = 0;
  const worker = async () => {
    while (next < active.length) {
      const index = next++;
      profiles[index] = await fetchProfile(active[index]);
    }
  };
  await Promise.all(Array.from({ length: 10 }, worker));
  const emails = new Set();
  for (const profile of profiles) {
    if (profile.verified) emails.add(profile.email);
  }
  return saveEmails([...emails]);
};
```

`fetchUsers`, `fetchProfile` and `saveEmails` are your own functions, async or not.

### Readable

A pipeline reads from top to bottom, one step at a time. Each step has a name you already know, such as `filter`, `groupBy` or `when`. There is no loop to run in your head, no variable that changes along the way, and no difference between synchronous and async steps.

### More meaning per token

Semantic density is how much of the code states the intent, rather than the mechanics around it. The same eight tasks, written both ways and checked to give the same results:

| Task                                  | Plain JavaScript | riocuru        | Fewer    |
| ------------------------------------- | ---------------- | -------------- | -------- |
| Save the emails of the verified users | 138 tokens       | 45 tokens      | 3.1x     |
| List the names of the active users    | 35 tokens        | 17 tokens      | 2.1x     |
| Filter and sum                        | 39 tokens        | 17 tokens      | 2.3x     |
| Update a nested field in a copy       | 40 tokens        | 12 tokens      | 3.3x     |
| Clean the fields which are present    | 47 tokens        | 15 tokens      | 3.1x     |
| Keep the latest event of each user    | 64 tokens        | 16 tokens      | 4.0x     |
| Load five at a time, in order         | 82 tokens        | 11 tokens      | 7.5x     |
| Read, recover and always close        | 50 tokens        | 31 tokens      | 1.6x     |
| **Total**                             | **495 tokens**   | **164 tokens** | **3.0x** |

Tokens are counted with the `o200k_base` encoding, without the imports. Run `npm run tokens` to reproduce the table, or read [the code of each task](benchmark/tokens.js). Another model's tokenizer gives other counts. The gain depends on the task: it is small where JavaScript is already short, and large where it needs a loop, a copy or a queue.

### Lower AI cost

A coding agent is billed for the tokens it writes, and again for the tokens it reads each time a file returns to its context. Denser code costs less to write and to read back, leaves more room in the context for the rest of the project, and gives you a shorter diff to review.

There is a cost too: each file has an import line, and the agent must know the functions. The [function index](API.md) is about 1,700 tokens, and the [agent skill](https://github.com/grucloud/eslint-plugin-riocuru/tree/main/skills/riocuru) about 1,200, plus the guides the agent opens for the task at hand. This pays off in a project the agent keeps working on, not in a short script.

### Guarded against slop

Generated code drifts: a helper rewritten by hand, an arrow function that only forwards its argument, nested `if` and `try` blocks, a new style in each file. [eslint-plugin-riocuru](#lint-with-eslint-plugin-riocuru) reports that drift, and its messages say what to write instead, so the agent can correct itself before you review.

## Start with a pipeline

```js
import { filter, get, map, objOf, pipe, sumBy } from "riocuru";

const total = pipe(
  filter(get("paid")),
  sumBy(get("cents")),
  objOf("paidCents")
);

const orders = [
  { paid: true, cents: 250 },
  { paid: false, cents: 100 },
];
pipe(orders, total); // { paidCents: 250 }

// The same pipeline after an async step, two loads at a time
const load = (id) => Promise.resolve({ paid: true, cents: id * 100 });
pipe([1, 2, 3], map.pool(2, load), total); // A promise of { paidCents: 600 }
```

There are two kinds of functions:

- **Operators**, such as `map`, `filter`, `get` and `switchCase`. Call one with what to do, such as a callback or a path, and it returns a stage: a function waiting for the data. `filter(get("paid"))` keeps the paid orders of any array it receives.
- **Stages**, such as `sum`, `first`, `size` and `identity`. They take only the data, so pass them without calling them: `pipe(orders, size)`.

The data goes to `pipe`, never to an operator. This is why a step is `filter(get("paid"))` and not `(orders) => orders.filter((order) => order.paid)`, and why several pipelines can share a stage.

Pass stages to `pipe` and `compose` as separate arguments. `compose` runs right to left. Pass predicate and result pairs to `switchCase`, followed by one fallback.

```js
import { gte, pipe, size, switchCase } from "riocuru";

const label = switchCase(gte(size, 10), "many", gte(size, 1), "a few", "none");

pipe([1, 2, 3], label); // "a few"
pipe([], label); // "none"
```

## Lint with eslint-plugin-riocuru

[eslint-plugin-riocuru](https://github.com/grucloud/eslint-plugin-riocuru) keeps a codebase in one style, whoever writes it:

| Written                                | Reported, with the code to use             |
| -------------------------------------- | ------------------------------------------ |
| `callProp("slice", 0, 10)`             | `slice(0, 10)`                             |
| `map(get("cents"))`                    | `pluck("cents")`                           |
| `switchCase(isString, trim, identity)` | `when(isString, trim)`                     |
| `if`, `let`, `async` and `await`       | `switchCase`, `pipe` and returned promises |

```sh
npm install --save-dev eslint eslint-plugin-riocuru
```

```js
// eslint.config.js
import riocuru from "eslint-plugin-riocuru";

export default [...riocuru.configs.recommended];
```

For a coding agent, install the skill that explains the rules, and have the agent run ESLint after each change:

```sh
npx skills add grucloud/eslint-plugin-riocuru --skill riocuru
```

The rules check how the code is written, not whether it is right: keep your tests.

## API

[Function reference](API.md) · [TypeScript signatures](index.d.ts)

Select a function for its purpose, the JavaScript it can replace, an example and related ESLint rules. Import the parent for attached methods such as `map.pool` and `Transducer.filter`.

| Task                  | Functions                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Compose and inspect   | [`pipe`](docs/pipe.md), [`compose`](docs/compose.md), [`tap`](docs/tap.md), [`tap.if`](docs/tap.if.md), [`trace`](docs/trace.md), [`identity`](docs/identity.md), [`noop`](docs/noop.md), [`memoize`](docs/memoize.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Branch and recover    | [`switchCase`](docs/switchCase.md), [`when`](docs/when.md), [`unless`](docs/unless.md), [`tryCatch`](docs/tryCatch.md), [`reject`](docs/reject.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Construct data        | [`all`](docs/all.md), [`all.series`](docs/all.series.md), [`assign`](docs/assign.md), [`objOf`](docs/objOf.md), [`applyTo`](docs/applyTo.md), [`callProp`](docs/callProp.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Read and update       | [`get`](docs/get.md), [`set`](docs/set.md), [`evolve`](docs/evolve.md), [`pick`](docs/pick.md), [`omit`](docs/omit.md), [`defaultsDeep`](docs/defaultsDeep.md), [`mergeWith`](docs/mergeWith.md), [`pluck`](docs/pluck.md), [`pluck.deep`](docs/pluck.deep.md), [`sortKeys`](docs/sortKeys.md), [`sortKeys.deep`](docs/sortKeys.deep.md), [`keys`](docs/keys.md), [`values`](docs/values.md), [`values.deep`](docs/values.deep.md)                                                                                                                                                                                                                                                                                                                                                                   |
| Iterate               | [`map`](docs/map.md), [`map.call`](docs/map.call.md), [`map.deep`](docs/map.deep.md), [`map.entries`](docs/map.entries.md), [`mapKeys`](docs/mapKeys.md), [`map.series`](docs/map.series.md), [`map.pool`](docs/map.pool.md), [`forEach`](docs/forEach.md), [`forEach.series`](docs/forEach.series.md), [`filter`](docs/filter.md), [`compact`](docs/compact.md), [`filterMap`](docs/filterMap.md), [`filter.deep`](docs/filter.deep.md), [`filterOut`](docs/filterOut.md), [`filterOut.deep`](docs/filterOut.deep.md), [`flatMap`](docs/flatMap.md), [`flatten`](docs/flatten.md), [`reduce`](docs/reduce.md), [`reduceRight`](docs/reduceRight.md), [`sum`](docs/sum.md), [`sumBy`](docs/sumBy.md), [`count`](docs/count.md), [`min`](docs/min.md), [`max`](docs/max.md), [`scan`](docs/scan.md), [`lazy`](docs/lazy.md), [`lazyAsync`](docs/lazyAsync.md) |
| Search and group      | [`some`](docs/some.md), [`none`](docs/none.md), [`every`](docs/every.md), [`find`](docs/find.md), [`findIndex`](docs/findIndex.md), [`findLast`](docs/findLast.md), [`findLastIndex`](docs/findLastIndex.md), [`first`](docs/first.md), [`last`](docs/last.md), [`groupBy`](docs/groupBy.md), [`indexBy`](docs/indexBy.md), [`countBy`](docs/countBy.md), [`partition`](docs/partition.md), [`reverse`](docs/reverse.md), [`sort`](docs/sort.md), [`sortBy`](docs/sortBy.md), [`minBy`](docs/minBy.md), [`maxBy`](docs/maxBy.md)                                                                                                                                                                                                                                                                                             |
| Compare               | [`eq`](docs/eq.md), [`gt`](docs/gt.md), [`gte`](docs/gte.md), [`clamp`](docs/clamp.md), [`lt`](docs/lt.md), [`lte`](docs/lte.md), [`and`](docs/and.md), [`or`](docs/or.md), [`not`](docs/not.md), [`isDeepEqual`](docs/isDeepEqual.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Inspect collections   | [`size`](docs/size.md), [`isEmpty`](docs/isEmpty.md), [`isNotEmpty`](docs/isNotEmpty.md), [`has`](docs/has.md), [`includes`](docs/includes.md), [`excludes`](docs/excludes.md), [`isIn`](docs/isIn.md), [`isFunction`](docs/isFunction.md), [`isNil`](docs/isNil.md), [`isObject`](docs/isObject.md), [`isPlainObject`](docs/isPlainObject.md), [`isString`](docs/isString.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Combine               | [`append`](docs/append.md), [`prepend`](docs/prepend.md), [`zip`](docs/zip.md), [`pairwise`](docs/pairwise.md), [`uniq`](docs/uniq.md), [`uniqBy`](docs/uniqBy.md), [`differenceWith`](docs/differenceWith.md), [`difference`](docs/difference.md), [`intersectionWith`](docs/intersectionWith.md), [`intersection`](docs/intersection.md), [`unionWith`](docs/unionWith.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Strings and sequences | [`at`](docs/at.md), [`endsWith`](docs/endsWith.md), [`indexOf`](docs/indexOf.md), [`lastIndexOf`](docs/lastIndexOf.md), [`lines`](docs/lines.md), [`range`](docs/range.md), [`times`](docs/times.md), [`join`](docs/join.md), [`match`](docs/match.md), [`matchAll`](docs/matchAll.md), [`padStart`](docs/padStart.md), [`padEnd`](docs/padEnd.md), [`repeat`](docs/repeat.md), [`replace`](docs/replace.md), [`replaceAll`](docs/replaceAll.md), [`slice`](docs/slice.md), [`chunk`](docs/chunk.md), [`split`](docs/split.md), [`startsWith`](docs/startsWith.md), [`toLowerCase`](docs/toLowerCase.md), [`toUpperCase`](docs/toUpperCase.md), [`trim`](docs/trim.md), [`take`](docs/take.md), [`takeLast`](docs/takeLast.md), [`drop`](docs/drop.md), [`dropLast`](docs/dropLast.md)                                                                                                                                                           |
| Transform             | [`transform`](docs/transform.md), [`Transducer.map`](docs/Transducer.map.md), [`Transducer.filter`](docs/Transducer.filter.md), [`Transducer.flatMap`](docs/Transducer.flatMap.md), [`Transducer.forEach`](docs/Transducer.forEach.md), [`Transducer.passthrough`](docs/Transducer.passthrough.md), [`Transducer.tryCatch`](docs/Transducer.tryCatch.md)                                                                                                                                                                                                                                                                                                                                                                                                                                             |

### pipe

Only `pipe` has two invocation modes. A function in the first position builds a reusable pipeline. A data value in that position starts execution immediately. Use `pipe({ fn }, get("fn"), stage)` to pass a function as data. Only the first stage receives multiple arguments. A synchronous path returns its value directly. Encountering a promise makes downstream stages wait for its resolution.

### Async behavior

- `map`, `filter`, `forEach` and `all` start independent work concurrently. Results retain input order. Use `.series` for sequential effects or `map.pool(limit, fn)` to cap concurrency.
- `reduce`, `reduceRight` and `scan` await each accumulator. Supply a factory for fresh mutable state, e.g. `reduce(addToSet, () => new Set())`.
- Search operations short-circuit. `tryCatch(attempt, recover)` handles synchronous throws and promise rejections. Recovery receives the error followed by the original arguments.

### Values, paths and missing data

- `null` and `undefined` are a missing collection. `map`, `filter`, `filterOut`, `compact`, `difference`, `intersection`, `forEach`, `flatMap`, `flatten`, `pluck` and `scan` return them as they are. `some` and `find` find nothing, `none` and `every` return `true`, `sumBy` returns `0`, and `reduce` and `reduceRight` return their initial value.
- `get` accepts dot paths, bracket indices and key arrays. Its fallback replaces `undefined` and `null`, like `??`, and keeps the other falsy values: `get("tags", [])` gives `[]` for `{ tags: null }`. From a `Map`, it reads the entries, not the properties: `pipe(new Map([["a", 1]]), get("a"))` is `1`, and `get("size")` is `undefined`, so use `size`. `set`, `pick` and `omit` copy affected branches and reject prototype-related write paths. `pipe(actual, isDeepEqual(expected))` compares acyclic data, including maps and sets in iteration order.
- `eq(get("id"), 7)` compares one selected value. A function on either side receives the input, so `gt(get("score"), get("best"))` compares two fields of one value. `eq` is `===`, except that two dates are equal when their times are. Called with one value, that value is the left operand: `pipe(12, lt(10))` is true, since 10 < 12.
- `flatten` and `flatMap` flatten one level of arrays, like `Array.prototype.flat`: any other item, such as a string, an object or a set, is kept as it is. `pipe(["ab", "cd"], flatMap(identity))` is `["ab", "cd"]`.
- `scan` takes the arguments of `reduce`, and returns an array with the accumulator of each item: `pipe([1, 2, 3], scan(add, 0))` is `[1, 3, 6]`. The initial value is not in it, unlike with `scan` of Ramda. Without an initial value, the first item starts, and is the first result.
- `defaultsDeep` merges two plain objects or two arrays, and keeps any other value, such as a function or a date, as it is.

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
- `npm run tokens`, after the same install, counts the tokens of [the same tasks](benchmark/tokens.js) in plain JavaScript and with riocuru.
- `npm pack --dry-run` checks the publication contents. The prepack hook runs tests and type checks.

## Credits

riocuru was written independently from the [public Rubico API documentation](https://rubico.land/docs/). [RUBICO.md](RUBICO.md) lists where the two differ.

[Rambda](https://github.com/selfrefactor/rambda) is the other inspiration, for small, typed functions that work in a `pipe`. The [benchmark](benchmark/README.md) compares the three.

MIT licensed.
