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
| `not(true)`, a value                   | Returns a stage                                                     | `false`                                                |
| `and([f, g])`, `or([f, g])`            | Throws: pass the tests as arguments, `and(f, g)`                    | Runs, like `and(f, g)`                                 |
| `tryCatch(attempt, recover, finalize)` | Runs `finalize` after the attempt and any recovery, like `finally`  | No `finalize`: three arguments run the attempt at once |

With a function on each side, `eq`, `gt`, `gte`, `lt` and `lte` give the right one the second argument, in both libraries: in a pipeline, `undefined`.

## Collections

Both map arrays, plain objects, maps, sets and strings the same way. They differ on:

- **Generators and async generators:** Rubico maps and filters them lazily and returns an iterator. riocuru reads them into an array, but its folds and searches, such as `reduce` and `find`, consume them one item at a time. For async iterables, riocuru needs `Array.fromAsync`, from Node.js 22.
- **Typed arrays:** riocuru keeps the type, `Uint8Array` in and out. Rubico returns an iterator.
- **`transform`:** riocuru takes the transducer first, `transform(transducer, initial)(collection)`, never the collection. It copies an array, a string, a set, a typed array or an object initial value instead of changing it, so a transform can run again. An item dropped by `Transducer.tryCatch` leaves the accumulator as it was. Rubico 1.x used `map(fn)` itself as the transducer, `transform(map(fn), () => [])`: riocuru, like Rubico 2, takes `Transducer.map(fn)`.
- **`flatten` and `flatMap`:** riocuru flattens arrays only, one level, like `Array.prototype.flat`. Rubico also spreads every other iterable and object it finds as an item: a string becomes its characters, an object its values.

## Not in riocuru

Partial application helpers, custom functor dispatch, generator-function adapters and stream transforms.

## Only in riocuru

[objOf](https://ramdajs.com/docs/#objOf) and [applyTo](https://ramdajs.com/docs/#applyTo), from Ramda.
