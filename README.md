# riocuru

Functional pipelines and collection utilities for JavaScript, synchronous or async. Small, with TypeScript declarations and no runtime dependencies. An ES module for Node.js 22 or later and modern browsers.

This implementation was written independently from the [public Rubico API documentation](https://rubico.land/docs/). It uses a single entry point, including the helpers documented under `x`.

## Start with a pipeline

After publication, install with `npm install riocuru`. For local development run `npm ci` in the repository. The examples use the package's ESM self-reference.

```js
import { filter, get, map, pipe, pluck, reduce, objOf } from "riocuru";

const total = pipe(
  filter(get("paid")),
  pluck("cents"),
  reduce((sum, cents) => sum + cents, 0),
  objOf("paidCents")
);

total([
  { paid: true, cents: 250 },
  { paid: false, cents: 100 },
]);
// { paidCents: 250 }

const load = (id) => Promise.resolve({ paid: true, cents: id * 100 });
pipe([1, 2, 3], map.pool(2, load), total);
// A promise of { paidCents: 600 }
```

Only `pipe` has two invocation modes. A function in the first position builds a reusable pipeline. A data value in that position starts execution immediately. Use `pipe(() => fn, stage)()` to pass a function as data. Only the first stage receives multiple arguments. A synchronous path returns its value directly. Encountering a promise makes downstream stages wait for its resolution.

Operators take configuration first and return a stage. Unary utilities such as `first`, `size` and `identity` are stages themselves. Pass stages to `pipe` and `compose` as separate arguments. `compose` runs right to left. Pass predicate / result pairs to `switchCase`, followed by one fallback.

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

All names are named exports from `riocuru`. The [declarations](index.d.ts) list their signatures.

| Task                | Functions                                                                                                                                      |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Compose and inspect | `pipe`, `compose`, `tap`, `tap.if`, `trace`, `identity`, `noop`                                                                                |
| Branch and recover  | `switchCase`, `when`, `unless`, `tryCatch`                                                                                                     |
| Construct data      | `all`, `all.series`, `assign`, `objOf`, `applyTo`, `callProp`                                                                                  |
| Read and update     | `get`, `set`, `pick`, `omit`, `defaultsDeep`, `pluck`, `keys`, `values`                                                                        |
| Iterate             | `map`, `map.call`, `map.entries`, `map.series`, `map.pool`, `forEach`, `forEach.series`, `filter`, `filterOut`, `flatMap`, `flatten`, `reduce` |
| Search and group    | `some`, `every`, `find`, `findIndex`, `first`, `last`, `groupBy`, `maxBy`                                                                      |
| Compare             | `eq`, `gt`, `gte`, `lt`, `lte`, `and`, `or`, `not`, `isDeepEqual`                                                                              |
| Inspect collections | `size`, `isEmpty`, `has`, `includes`, `isIn`, `isFunction`, `isObject`, `isString`                                                             |
| Combine             | `append`, `prepend`, `uniq`, `differenceWith`, `unionWith`                                                                                     |

### Async behavior

- `map`, `filter`, `forEach` and `all` start independent work concurrently. Results retain input order. Use `.series` for sequential effects or `map.pool(limit, fn)` to cap concurrency.
- `reduce` awaits each accumulator. Supply a factory for fresh mutable state, e.g. `reduce(addToSet, () => new Set())`.
- Search operations short-circuit. `tryCatch(attempt, recover)` handles synchronous throws and promise rejections. Recovery receives the error followed by the original arguments.
- `eq(get("id"), 7)` compares one selected value. With two selectors, each receives its corresponding input, so `gt(get("score"), get("score"))(a, b)` compares two records. A single configured value is the left operand, e.g. `lt(10)(12)` is true.
- `get` accepts dot paths, bracket indices and key arrays. `set`, `pick` and `omit` copy affected branches and reject prototype-related write paths. `isDeepEqual(expected)(actual)` compares acyclic data, including maps and sets in iteration order.

### Cleanup with tryCatch

`tryCatch(attempt, recover, finalize)` runs the optional `finalize` callback once with the original arguments after the attempt and any recovery have settled. Pass `undefined` for recovery to propagate the original error after cleanup.

```js
import { callProp, tryCatch } from "riocuru";

const read = tryCatch(
  callProp("readFile", "utf8"),
  undefined,
  callProp("close")
);
```

A successful cleanup preserves the result or error. If cleanup throws or rejects, its error takes precedence and bypasses recovery. Async cleanup is awaited, even when the attempt is synchronous.

### Scope

The API excludes partial application helpers, transducers and the transducer-based `transform`. Collection support focuses on arrays, plain objects, maps, sets, strings and typed arrays. Folds and searches consume iterables incrementally. Mapping, filtering and flattening generic iterables materialize finite inputs into arrays. Async iterables require `Array.fromAsync` for those operations. Custom functor dispatch, generator-function adapters and stream transforms are outside this release.

Beyond the Rubico API, riocuru also includes [objOf](https://ramdajs.com/docs/#objOf) and [applyTo](https://ramdajs.com/docs/#applyTo) from Ramda.

## Development

- `npm test` runs Node's test runner and enforces 100% line, branch and function coverage across the runtime.
- `npm run typecheck` compiles positive and negative examples with strict TypeScript.
- `npm run browser` runs a native ESM smoke test with locally installed Google Chrome.
- `npm run bench` times equivalent native and riocuru map/filter/reduce pipelines over 1,000 numbers. It checks the output, discards one warm-up batch, then reports the median of seven batches. Async runs use a promise-returning mapper without network latency.
- `npm pack --dry-run` checks the publication contents. The prepack hook runs tests and type checks.

MIT licensed.
