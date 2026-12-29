# Riocuru function reference

[Getting started](README.md) · [TypeScript signatures](index.d.ts) · [ESLint setup](README.md#lint-with-eslint-plugin-riocuru)

| Task                  | Functions                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Compose and inspect   | [`pipe`](docs/pipe.md), [`compose`](docs/compose.md), [`tap`](docs/tap.md), [`tap.if`](docs/tap.if.md), [`trace`](docs/trace.md), [`identity`](docs/identity.md), [`noop`](docs/noop.md), [`memoize`](docs/memoize.md)                                                                                                                                                                                                                                       |
| Branch and recover    | [`switchCase`](docs/switchCase.md), [`when`](docs/when.md), [`unless`](docs/unless.md), [`tryCatch`](docs/tryCatch.md), [`reject`](docs/reject.md)                                                                                                                                                                                                                                                                                                           |
| Construct data        | [`all`](docs/all.md), [`all.series`](docs/all.series.md), [`assign`](docs/assign.md), [`objOf`](docs/objOf.md), [`applyTo`](docs/applyTo.md), [`callProp`](docs/callProp.md)                                                                                                                                                                                                                                                                                 |
| Read and update       | [`get`](docs/get.md), [`set`](docs/set.md), [`pick`](docs/pick.md), [`omit`](docs/omit.md), [`defaultsDeep`](docs/defaultsDeep.md), [`mergeWith`](docs/mergeWith.md), [`pluck`](docs/pluck.md), [`keys`](docs/keys.md), [`values`](docs/values.md)                                                                                                                                                                                                           |
| Iterate               | [`map`](docs/map.md), [`map.call`](docs/map.call.md), [`map.entries`](docs/map.entries.md), [`map.series`](docs/map.series.md), [`map.pool`](docs/map.pool.md), [`forEach`](docs/forEach.md), [`forEach.series`](docs/forEach.series.md), [`filter`](docs/filter.md), [`filterOut`](docs/filterOut.md), [`flatMap`](docs/flatMap.md), [`flatten`](docs/flatten.md), [`reduce`](docs/reduce.md), [`reduceRight`](docs/reduceRight.md), [`scan`](docs/scan.md) |
| Search and group      | [`some`](docs/some.md), [`every`](docs/every.md), [`find`](docs/find.md), [`findIndex`](docs/findIndex.md), [`first`](docs/first.md), [`last`](docs/last.md), [`groupBy`](docs/groupBy.md), [`indexBy`](docs/indexBy.md), [`countBy`](docs/countBy.md), [`partition`](docs/partition.md), [`sortBy`](docs/sortBy.md), [`minBy`](docs/minBy.md), [`maxBy`](docs/maxBy.md)                                                                                     |
| Compare               | [`eq`](docs/eq.md), [`gt`](docs/gt.md), [`gte`](docs/gte.md), [`lt`](docs/lt.md), [`lte`](docs/lte.md), [`and`](docs/and.md), [`or`](docs/or.md), [`not`](docs/not.md), [`isDeepEqual`](docs/isDeepEqual.md)                                                                                                                                                                                                                                                 |
| Inspect collections   | [`size`](docs/size.md), [`isEmpty`](docs/isEmpty.md), [`has`](docs/has.md), [`includes`](docs/includes.md), [`isIn`](docs/isIn.md), [`isFunction`](docs/isFunction.md), [`isObject`](docs/isObject.md), [`isPlainObject`](docs/isPlainObject.md), [`isString`](docs/isString.md)                                                                                                                                                                             |
| Combine               | [`append`](docs/append.md), [`prepend`](docs/prepend.md), [`uniq`](docs/uniq.md), [`uniqBy`](docs/uniqBy.md), [`differenceWith`](docs/differenceWith.md), [`intersectionWith`](docs/intersectionWith.md), [`unionWith`](docs/unionWith.md)                                                                                                                                                                                                                   |
| Strings and sequences | [`at`](docs/at.md), [`endsWith`](docs/endsWith.md), [`join`](docs/join.md), [`match`](docs/match.md), [`replace`](docs/replace.md), [`replaceAll`](docs/replaceAll.md), [`slice`](docs/slice.md), [`split`](docs/split.md), [`startsWith`](docs/startsWith.md), [`toLowerCase`](docs/toLowerCase.md), [`toUpperCase`](docs/toUpperCase.md), [`trim`](docs/trim.md)                                                                                           |
| Transform             | [`transform`](docs/transform.md), [`Transducer.map`](docs/Transducer.map.md), [`Transducer.filter`](docs/Transducer.filter.md), [`Transducer.flatMap`](docs/Transducer.flatMap.md), [`Transducer.forEach`](docs/Transducer.forEach.md), [`Transducer.passthrough`](docs/Transducer.passthrough.md), [`Transducer.tryCatch`](docs/Transducer.tryCatch.md)                                                                                                     |

## Reading the examples

Each page includes its imports and sample data. Run the examples as ES modules with `riocuru` installed.

Start with the data, then pass each stage to `pipe`. For example, `pipe([{ id: 42 }], pluck("id"))` returns `[42]`. If the data is a function, select it from a record inside the pipeline, as in [applyTo](docs/applyTo.md). See [async behavior](README.md#async-behavior) for scheduling and promise handling.

Links under **Related ESLint rules** lead to the plugin’s examples and scope. Some rules cover the surrounding pattern, such as a loop or a wrapper. The plugin does not detect every possible substitution. There is no dedicated rule for `noop`, `memoize`, `has` or `sortBy`.

## Compare

A single operand goes on the **left**. For example, `lt(5)` means `x => 5 < x`. With two operands you can put a selector on either side. The table shows equivalent ways to compare an incoming number with a fixed limit.

| JavaScript    | One operand | Two operands       |
| ------------- | ----------- | ------------------ |
| `x => x > 5`  | `lt(5)`     | `gt(identity, 5)`  |
| `x => x >= 5` | `lte(5)`    | `gte(identity, 5)` |
| `x => x < 5`  | `gt(5)`     | `lt(identity, 5)`  |
| `x => x <= 5` | `gte(5)`    | `lte(identity, 5)` |

## Transform

A transducer wraps a reducer. Use `compose` to combine wrappers. In `compose(Transducer.filter(get("paid")), Transducer.map(get("city")))`, each item reaches the filter first and only matching items reach the mapper. See [choosing a destination](README.md#transform) for the supported output types.
