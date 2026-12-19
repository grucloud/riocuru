# riocuru and Rubico

riocuru was written independently from the [public Rubico API documentation](https://rubico.land/docs/). Most functions have the same name and purpose as in Rubico, but riocuru accepts one way of calling each function. This page lists where the two differ. [The benchmark](benchmark/README.md) compares their speed and bundle size.

## Calling conventions

| Call                                   | riocuru                                                             | Rubico                                                 |
| -------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------ |
| `pipe(f, g)`, `pipe(data, f, g)`       | Runs                                                                | Runs                                                   |
| `pipe([f, g])`, `pipe(data, [f, g])`   | Throws: pass the stages as arguments                                | Runs                                                   |
| `switchCase(p, f, g)`                  | Runs                                                                | Runs                                                   |
| `switchCase([p, f, g])`                | Throws: pass the cases as arguments                                 | Runs                                                   |
| `switchCase(p, f)`, no fallback        | Throws: a fallback is required                                      | Returns `undefined` when `p` is false                  |
| `map(array, fn)`, eager                | Throws: `map` takes only its callback. Write `pipe(array, map(fn))` | Maps the array                                         |
| `eq(1, 1)`, two values                 | Returns a stage: call it, `eq(1, 1)()` is `true`                    | `true`                                                 |
| `not(true)`, a value                   | Returns a stage: call it, `not(true)()` is `false`                  | `false`                                                |
| `and([f, g])`, `or([f, g])`            | Throws: pass the tests as arguments, `and(f, g)`                    | Runs, like `and(f, g)`                                 |
| `tryCatch(attempt, recover, finalize)` | Runs `finalize` after the attempt and any recovery, like `finally`  | No `finalize`: three arguments run the attempt at once |

With a function on each side, `eq`, `gt`, `gte`, `lt` and `lte` give the right one the second argument: in a pipeline, `undefined`. Rubico, 1.x and 2.x, calls both functions with the input, so `eq(get("a"), get("b"))` compares two fields there, and compares a field with `undefined` in riocuru. Resolve both values first: `pipe(all([get("a"), get("b")]), ([a, b]) => eq(a, b)())`.

## Collections

Both map arrays, plain objects, maps, sets and strings the same way. They differ on:

- **Generators and async generators:** Rubico maps and filters them lazily and returns an iterator. riocuru reads them into an array, but its folds and searches, such as `reduce` and `find`, consume them one item at a time. For async iterables, riocuru needs `Array.fromAsync`, from Node.js 22.
- **Typed arrays:** riocuru keeps the type, `Uint8Array` in and out. Rubico returns an iterator.
- **`transform`:** riocuru takes the transducer first, `transform(transducer, initial)(collection)`, never the collection. It copies an array, a string, a set, a typed array or an object initial value instead of changing it, so a transform can run again. An item dropped by `Transducer.tryCatch` leaves the accumulator as it was. Rubico 1.x used `map(fn)` itself as the transducer, `transform(map(fn), () => [])`: riocuru, like Rubico 2, takes `Transducer.map(fn)`.
- **`flatten` and `flatMap`:** riocuru flattens arrays only, one level, like `Array.prototype.flat`. Rubico also spreads every other iterable and object it finds as an item: a string becomes its characters, an object its values.

## Migrating from Rubico

Migrating the GruCloud providers and tools from Rubico 1.9.7 and 2.3.1 to riocuru found these differences, beyond the calling conventions above. They apply to both versions of Rubico, except where a row says 1.x:

| Call                           | riocuru                                       | Rubico                                                  |
| ------------------------------ | --------------------------------------------- | ------------------------------------------------------- |
| `fork`, `any`, `all`           | Named `all`, `some` and `every`               | 1.x only: same purpose, other names                     |
| `get("a", d)` on `{ a: null }` | `null`: the default replaces `undefined` only | `d`: the default replaces `null` too                    |
| `has("a")` on `{ a: null }`    | `true`: the key exists                        | `false`: the value must not be `null` or `undefined`    |
| `defaultsDeep(d)(undefined)`   | `d`                                           | `undefined`                                             |
| `isDeepEqual(a, b)`            | Returns a stage: write `isDeepEqual(a)(b)`    | Compares, and accepts functions resolved with the input |
| `filter((item, index) => ...)` | Gets the index, like `Array.prototype.filter` | 1.x only: no index, `filter.withIndex` passes it        |
| `always(x)`                    | Not in riocuru: write `() => x`               | In the core                                             |

- **The index:** riocuru passes the index to `filter`, `filterOut`, `find`, `findIndex`, `some`, `every` and `forEach`, like the array methods. Rubico 1.x passes it to `map`, `flatMap` and `reduce` only, Rubico 2.x to `filter` and `filterOut` too. A callback with a second parameter, such as `filter(isIn)`, now receives the index there.
- **`get` defaults:** a default of `""` or `[]` that guarded a `callProp` against `null`, such as `pipe(get("id", ""), callProp("match", re))`, now passes `null` on and throws. riocuru's collection functions accept `null`, as Rubico's do: `map`, `filter` and `pluck` return `null`, `find` returns `undefined`, `size` returns 0 and `isEmpty` returns `true`.
- **Array holes:** Rubico skips the hole of a stray comma in `pipe([f, , g])`. Once the brackets are removed, `pipe(f, , g)` is a syntax error.
- **Unchanged:** `map.entries`, `map.series`, `map.pool`, `tap.if`, `get` paths through `null`, `assign`, `tryCatch` and `reduce` behave the same.

GruCloud's [rubico-to-riocuru codemod](https://github.com/grucloud/grucloud/blob/main/scripts/rubico-to-riocuru.mjs) reads the Rubico version of each file from its `package.json`, and rewrites the imports, the renamed functions, the stage arrays, the missing `switchCase` fallbacks, the comparisons of two functions or two values, `isDeepEqual`, `not(value)` and `always(x)`, and removes the array holes. It lists for review what may behave differently: `get` defaults, `flatten` and `flatMap`, callbacks with an index, `has` and `maxBy`.

## Not in riocuru

Partial application helpers, custom functor dispatch, generator-function adapters and stream transforms.

## Only in riocuru

[objOf](https://ramdajs.com/docs/#objOf) and [applyTo](https://ramdajs.com/docs/#applyTo), from Ramda.
