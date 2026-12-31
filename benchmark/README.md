# Riocuru, Rubico and Rambda

Run from the repository root with Node 26.

```sh
npm ci --prefix benchmark
npm run bench
```

Node v26.15.1, Apple M2. Riocuru working tree (package 0.22.0), Rubico 2.24.0, Rambda 11.4.0.

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| Sync workloads | 115 | 75 | 54 |
| Sync wins across comparable workloads | 37 | 24 | 29 |
| Sync wins across 39 three-way comparisons | 13 | 5 | 21 |
| Async workloads | 63 | 46 | 6 |
| Async wins across comparable workloads | 29 | 16 | 1 |
| Async wins across 6 three-way comparisons | 3 | 2 | 1 |
| Shared imports, min / gzip | 15.447 kB / 5.644 kB | 64.649 kB / 14.538 kB | **8.213 kB (46.8% smaller)** / **2.898 kB (48.7% smaller)** |

## Runtime

Median microseconds per call. Bold percentages compare the winner with the runner-up using unrounded measurements. Faster means more calls per second. Ties and single-library results earn no wins. Small gaps can change between runs. A dash means no comparable direct API was measured. The second name after a slash identifies Rambda’s equivalent. Counts give each operation equal weight.

### Sync

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 0.03213 µs | **0.02683 µs (19.8% faster)** | — |
| `all.series` | **0.02495 µs (44.2% faster)** | 0.03596 µs | — |
| `and` / `allPass` | 0.02087 µs | 0.02200 µs | **0.01207 µs (73.0% faster)** |
| `append` | **0.41446 µs (103.5% faster)** | 0.84348 µs | 0.86890 µs |
| `applyTo` | 0.00395 µs | — | — |
| `assign` | 0.03995 µs | **0.03972 µs (0.6% faster)** | — |
| `at` | 0.00412 µs | — | — |
| `callProp` | **0.01614 µs (0.8% faster)** | 0.01627 µs | — |
| `compose` | 0.00959 µs | **0.00756 µs (26.8% faster)** | — |
| `countBy` | **8.658 µs (184.7% faster)** | — | 24.650 µs |
| `defaultsDeep` | 0.09835 µs | **0.04645 µs (111.7% faster)** | — |
| `differenceWith` | **374.083 µs (9.9% faster)** | 411.250 µs | — |
| `drop` | 0.13387 µs | — | **0.12935 µs (3.5% faster)** |
| `endsWith` | 0.01651 µs | — | — |
| `eq` / `equals` | **0.01092 µs (14.5% faster)** | 0.01250 µs | 0.06684 µs |
| `every` / `all` | **0.48324 µs (1.0% faster)** | 0.61808 µs | 0.48802 µs |
| `filter` | 1.515 µs | 1.747 µs | **1.500 µs (1.0% faster)** |
| `filter.deep` | 193.584 µs | — | — |
| `filterOut` / `reject` | 5.768 µs | 11.660 µs | **2.121 µs (171.9% faster)** |
| `filterOut.deep` | 151.792 µs | — | — |
| `find` | 0.49146 µs | 0.75602 µs | **0.49041 µs (0.2% faster)** |
| `findIndex` | **0.48853 µs (32.0% faster)** | 0.75684 µs | 0.64480 µs |
| `first` / `head` | 0.00562 µs | 0.00415 µs | **0.00415 µs (0.2% faster)** |
| `flatMap` | **14.851 µs (20.0% faster)** | 17.827 µs | 22.279 µs |
| `flatten` | 8.059 µs | **6.999 µs (15.2% faster)** | 14.789 µs |
| `forEach` | 5.337 µs | **0.49292 µs (982.7% faster)** | — |
| `forEach.series` | 1.004 µs | **0.49305 µs (103.6% faster)** | — |
| `get` / `path` | **0.01795 µs (20.0% faster)** | 0.02153 µs | 0.09427 µs |
| `groupBy` | **10.119 µs (3.2% faster)** | 10.441 µs | 15.316 µs |
| `gt` | **0.02153 µs (20.2% faster)** | 0.02588 µs | — |
| `gte` | **0.02147 µs (20.7% faster)** | 0.02593 µs | — |
| `has` | 0.00973 µs | **0.00406 µs (139.5% faster)** | — |
| `identity` | **0.00378 µs (0.3% faster)** | 0.00379 µs | — |
| `includes` | **0.47525 µs (1.7% faster)** | 0.48324 µs | 64.354 µs |
| `indexBy` | 35.124 µs | — | **16.974 µs (106.9% faster)** |
| `intersectionWith` | 302.833 µs | — | **300.042 µs (0.9% faster)** |
| `isDeepEqual` / `equals` | 0.17033 µs | **0.10121 µs (68.3% faster)** | 0.19533 µs |
| `isEmpty` | 0.02066 µs | **0.00773 µs (167.4% faster)** | — |
| `isFunction` | **0.00397 µs (0.9% faster)** | 0.00401 µs | — |
| `isIn` / `includes` | 0.48932 µs | **0.48410 µs (1.1% faster)** | 60.589 µs |
| `isObject` | **0.00440 µs (14.0% faster)** | 0.00502 µs | — |
| `isPlainObject` | 0.01402 µs | — | — |
| `isString` | **0.00398 µs (0.2% faster)** | 0.00398 µs | — |
| `join` | 11.323 µs | — | **11.278 µs (0.4% faster)** |
| `keys` | 0.01173 µs | **0.01119 µs (4.8% faster)** | — |
| `last` | 0.00575 µs | **0.00420 µs (0.8% faster)** | 0.00424 µs |
| `lazy` | 23.360 µs | — | — |
| `lt` | **0.02098 µs (27.7% faster)** | 0.02678 µs | — |
| `lte` | **0.02148 µs (21.5% faster)** | 0.02610 µs | — |
| `map` | 5.275 µs | 9.120 µs | **1.048 µs (403.3% faster)** |
| `map → filter → first` | 7.844 µs | 16.361 µs | **7.560 µs (3.8% faster)** |
| `map → filter → first, lazy` | 0.69124 µs | — | — |
| `map → filter → reduce` | 9.592 µs | 19.232 µs | **9.548 µs (0.5% faster)** |
| `map → filter → reduce, lazy` | 121.750 µs | — | — |
| `map → filter → take(10)` | 7.446 µs | 16.193 µs | **7.178 µs (3.7% faster)** |
| `map → filter → take(10), lazy` | 1.698 µs | — | — |
| `map.call` | **6.333 µs (52.2% faster)** | 9.640 µs | — |
| `map.deep` | 122.573 µs | — | — |
| `map.entries` | 0.19886 µs | **0.04419 µs (350.0% faster)** | — |
| `map.pool` | **5.208 µs (18.4% faster)** | 6.164 µs | — |
| `map.series` | **5.145 µs (19.7% faster)** | 6.159 µs | — |
| `match` | 0.53050 µs | — | **0.51827 µs (2.4% faster)** |
| `maxBy` | **1.369 µs (328.9% faster)** | 17.179 µs | 5.872 µs |
| `memoize` | 0.01123 µs | — | — |
| `mergeWith` | 0.56315 µs | — | — |
| `minBy` | **2.689 µs (113.0% faster)** | — | 5.727 µs |
| `noop` | **0.00378 µs (<0.1% faster)** | 0.00378 µs | — |
| `not` / `complement` | 0.01347 µs | 0.01828 µs | **0.00658 µs (104.6% faster)** |
| `objOf` | 0.00712 µs | — | **0.00712 µs (<0.1% faster)** |
| `omit` | 0.07500 µs | 0.19905 µs | **0.04515 µs (66.1% faster)** |
| `or` / `anyPass` | 0.02196 µs | 0.03288 µs | **0.01383 µs (58.8% faster)** |
| `partition` | **2.699 µs (5.6% faster)** | — | 2.849 µs |
| `pick` | 0.06009 µs | 0.08722 µs | **0.05118 µs (17.4% faster)** |
| `pipe` | **0.02620 µs (12.4% faster)** | 0.02946 µs | 0.07793 µs |
| `pluck` | 18.197 µs | 12.102 µs | **11.958 µs (1.2% faster)** |
| `pluck.deep` | 37.432 µs | — | — |
| `prepend` | 0.52122 µs | 3.060 µs | **0.49896 µs (4.5% faster)** |
| `reduce` | 7.883 µs | 5.079 µs | **4.432 µs (14.6% faster)** |
| `reduceRight` | 0.70210 µs | — | — |
| `replace` | 0.03784 µs | — | **0.03660 µs (3.4% faster)** |
| `replaceAll` | 0.53367 µs | — | **0.40471 µs (31.9% faster)** |
| `scan` | 21.155 µs | — | — |
| `set` / `modifyPath` | **0.04102 µs (5.9% faster)** | 0.04345 µs | 0.18449 µs |
| `size` | 0.01316 µs | **0.00743 µs (77.2% faster)** | — |
| `slice` | 0.03897 µs | — | — |
| `some` / `any` | 0.60783 µs | 5.222 µs | **0.50098 µs (21.3% faster)** |
| `sortBy` | **34.245 µs (174.5% faster)** | — | 93.990 µs |
| `sortKeys` | 29.920 µs | — | — |
| `sortKeys.deep` | 142.083 µs | — | — |
| `sortKeys.with` | 27.834 µs | — | — |
| `split` | **0.81554 µs (0.1% faster)** | — | 0.81629 µs |
| `startsWith` | 0.01129 µs | — | — |
| `switchCase` / `switcher` | 0.02872 µs | **0.02702 µs (6.3% faster)** | 0.02981 µs |
| `take` | **0.15630 µs (292.9% faster)** | — | 0.61414 µs |
| `tap` | 0.01185 µs | 0.01504 µs | **0.00373 µs (217.4% faster)** |
| `tap.if` | 0.02817 µs | **0.02650 µs (6.3% faster)** | — |
| `toLowerCase` | 0.08145 µs | — | — |
| `toUpperCase` | 0.09053 µs | — | — |
| `trace` | **0.01829 µs (0.2% faster)** | 0.01832 µs | — |
| `Transducer.filter` | 43.109 µs | **15.189 µs (183.8% faster)** | — |
| `Transducer.flatMap` | 37.557 µs | **6.602 µs (468.9% faster)** | — |
| `Transducer.forEach` | 26.467 µs | **5.504 µs (380.9% faster)** | — |
| `Transducer.map` | 30.388 µs | **5.593 µs (443.3% faster)** | — |
| `Transducer.passthrough` | **4.335 µs (0.2% faster)** | 4.344 µs | — |
| `Transducer.tryCatch` | 39.884 µs | **4.653 µs (757.2% faster)** | — |
| `transform` | 35.961 µs | **13.023 µs (176.1% faster)** | — |
| `trim` | 0.01323 µs | — | — |
| `tryCatch` | 0.01457 µs | 0.01553 µs | **0.00389 µs (274.9% faster)** |
| `unionWith` | **741.500 µs (13.9% faster)** | 844.583 µs | 1608.167 µs |
| `uniq` | **12.130 µs (0.3% faster)** | 12.167 µs | 46.005 µs |
| `uniqBy` | **27.078 µs (80.3% faster)** | — | 48.833 µs |
| `unless` | 0.01873 µs | 0.00874 µs | **0.00826 µs (5.8% faster)** |
| `values` | 0.01613 µs | **0.01546 µs (4.3% faster)** | — |
| `values.deep` | 29.952 µs | — | — |
| `when` | 0.02045 µs | 0.00908 µs | **0.00886 µs (2.4% faster)** |

### Async

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 0.20625 µs | **0.20285 µs (1.7% faster)** | — |
| `all.series` | **0.24914 µs (23.0% faster)** | 0.30656 µs | — |
| `and` | **0.12840 µs (36.2% faster)** | 0.17487 µs | — |
| `applyTo` | 0.03348 µs | — | — |
| `assign` | **0.09896 µs (323.3% faster)** | 0.41890 µs | — |
| `compose` | 0.10157 µs | **0.09557 µs (6.3% faster)** | — |
| `countBy` | 97.979 µs | — | — |
| `differenceWith` | **40.630 µs (2862.3% faster)** | 1203.583 µs | — |
| `eq` | **0.22728 µs (5.1% faster)** | 0.23883 µs | — |
| `every` | **27.823 µs (108.6% faster)** | 58.047 µs | — |
| `filter` / `filterAsync` | 45.689 µs | **37.495 µs (21.9% faster)** | 52.167 µs |
| `filter.deep` | 214.875 µs | — | — |
| `filterOut` | **43.573 µs (60.0% faster)** | 69.698 µs | — |
| `filterOut.deep` | 178.370 µs | — | — |
| `find` | **27.370 µs (6.4% faster)** | 29.114 µs | — |
| `findIndex` | **27.777 µs (0.6% faster)** | 27.936 µs | — |
| `flatMap` | 64.578 µs | **64.312 µs (0.4% faster)** | — |
| `forEach` | 42.157 µs | **37.130 µs (13.5% faster)** | — |
| `forEach.series` | 37.047 µs | **28.510 µs (29.9% faster)** | — |
| `groupBy` | **53.755 µs (63.6% faster)** | 87.948 µs | — |
| `gt` | 0.22302 µs | **0.21980 µs (1.5% faster)** | — |
| `gte` | **0.22663 µs (0.8% faster)** | 0.22841 µs | — |
| `indexBy` | 111.698 µs | — | — |
| `intersectionWith` | 54.854 µs | — | — |
| `lazyAsync` | 165.000 µs | — | — |
| `lt` | **0.22431 µs (3.3% faster)** | 0.23161 µs | — |
| `lte` | **0.21889 µs (4.3% faster)** | 0.22837 µs | — |
| `map` / `mapParallelAsync` | **40.629 µs (2.7% faster)** | 41.799 µs | 41.711 µs |
| `map → filter → reduce` | 51.120 µs | 50.016 µs | **45.099 µs (10.9% faster)** |
| `map.call` | 42.426 µs | **42.258 µs (0.4% faster)** | — |
| `map.deep` | 139.469 µs | — | — |
| `map.entries` | **0.50643 µs (132.3% faster)** | 1.176 µs | — |
| `map.pool` / `mapParallelAsync` | **39.244 µs (43.7% faster)** | 153.016 µs | 56.380 µs |
| `map.series` / `mapAsync` | 37.642 µs | **33.807 µs (11.3% faster)** | 50.635 µs |
| `maxBy` | 75.312 µs | — | — |
| `memoize` | 0.03684 µs | — | — |
| `minBy` | 77.838 µs | — | — |
| `not` | **0.06404 µs (9.8% faster)** | 0.07031 µs | — |
| `or` | **0.13006 µs (43.5% faster)** | 0.18666 µs | — |
| `partition` | 54.307 µs | — | — |
| `pipe` / `pipeAsync` | **0.10781 µs (6.5% faster)** | 0.11483 µs | 0.28832 µs |
| `reduce` | 38.691 µs | **32.222 µs (20.1% faster)** | — |
| `reduceRight` | 29.817 µs | — | — |
| `reject` | 0.35925 µs | — | — |
| `scan` | 56.864 µs | — | — |
| `set` | **0.11014 µs (16.2% faster)** | 0.12800 µs | — |
| `some` | **32.464 µs (53181.6% faster)** | 17297.083 µs | — |
| `sortBy` | 120.854 µs | — | — |
| `switchCase` | **0.10815 µs (29.9% faster)** | 0.14050 µs | — |
| `tap` | **0.06683 µs (8.5% faster)** | 0.07248 µs | — |
| `tap.if` | **0.14483 µs (18.7% faster)** | 0.17189 µs | — |
| `Transducer.filter` | 94.588 µs | **86.323 µs (9.6% faster)** | — |
| `Transducer.flatMap` | 98.693 µs | **69.047 µs (42.9% faster)** | — |
| `Transducer.forEach` | 76.729 µs | **55.713 µs (37.7% faster)** | — |
| `Transducer.map` | **77.323 µs (72.1% faster)** | 133.057 µs | — |
| `Transducer.passthrough` | **41.671 µs (0.7% faster)** | 41.972 µs | — |
| `Transducer.tryCatch` | **104.109 µs (47.4% faster)** | 153.406 µs | — |
| `transform` | 103.052 µs | **85.333 µs (20.8% faster)** | — |
| `tryCatch` | **0.06479 µs (8.2% faster)** | 0.07007 µs | — |
| `unionWith` | **97.365 µs (72.5% faster)** | 168.000 µs | — |
| `uniqBy` | 113.089 µs | — | — |
| `unless` | 0.07817 µs | **0.07451 µs (4.9% faster)** | — |
| `when` | 0.07863 µs | **0.06612 µs (18.9% faster)** | — |

## Method

- The runner checks every Riocuru function, attached method and Transducer member against its workload inventory. It checks outputs and unchanged inputs twice before timing to catch stateful functions. For indexBy, countBy and groupBy it compares Map and object entries outside the timer.
- Sync and async cases run in separate Node processes, three of each, one after the other. V8 no longer inlines a callback once a function has received several ones, sync or async, and each call then costs about 4 ns more. Riocuru and Rubico take both in the same function, whereas Rambda has separate ones: in one process, Rambda alone would avoid this cost. An application with several callbacks for one function pays this cost with every library.
- The three processes rotate implementation order. Each calibrates batch counts, warms up for three rounds and reports the median of seven rounds. The table takes the median of the three process medians.
- Async cases await each call, including rejection handling for reject. Callbacks return promises without network or timer delays. Rambda mapParallelAsync uses batches of eight for map.pool and unbounded parallelism for map. Rambda mapAsync and filterAsync run serially. Trace writes to a memory sink. Memoize measures a warm cache. Sync transducers use array reduction. Async transducers await each step. The tryCatch cases measure success.
- Collection inputs generally contain 1,000 integers or records with 500 IDs, 20 groups and dense integer prices. Sync set operations use two arrays of 500 unique IDs and async ones use 40 IDs per array, both with 50% overlap in the same order. Rambda intersectionWith retains duplicates. Riocuru checks for duplicates and can reuse comparisons here.
- Text functions read a text of 700 characters, and deep ones a tree of 201 objects. Rambda replaceAll takes a list of global patterns. The lazy case reads all the items of its iterator. Only Riocuru has lazy iterators, so each lazy pipeline has a single result, to compare with the eager pipeline above it: laziness pays when the pipeline stops early, and costs time when it reads everything.
- Timings apply to these inputs. APIs can differ on other types, missing values, duplicates or promises. Functions are prebuilt where possible. Rambda minBy and maxBy compare two items, so the timer includes native reduction. Rambda 11 retains the accumulator across calls, so each reduction starts with a fresh reducer. Rambda includes takes the container first. Pipe runs eagerly in all three libraries. Rambda equals also handles scalar equality in the eq row.
- See [workloads.js](workloads.js) for exact arguments, adapters and inputs.

## Bundle size

Minified / gzipped sizes in kB (1 kB = 1,000 bytes). Each percentage shows the reduction against the next smallest bundle for that metric. esbuild 0.28.2 bundles browser ESM exports targeting esnext. Attached methods use the whole parent export. Rubico uses individual ESM builds, including extensions. The shared Rubico result uses the smaller gzip of individual builds and a combined core build with extensions. The shared bundle counts each root export once and excludes workload adapters. Individual sizes include common code and cannot be added together. Repeated imports across modes appear once. The composite pipeline has no standalone export.

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 3.984 kB / 1.757 kB | **3.184 kB (20.1% smaller)** / **1.134 kB (35.5% smaller)** | — |
| `all.series` | 3.984 kB / 1.757 kB | **3.184 kB (20.1% smaller)** / **1.134 kB (35.5% smaller)** | — |
| `and` / `allPass` | 0.644 kB / 0.365 kB | 1.660 kB / 0.599 kB | **0.148 kB (77.0% smaller)** / **0.144 kB (60.5% smaller)** |
| `and` | **0.644 kB (61.2% smaller)** / **0.365 kB (39.1% smaller)** | 1.660 kB / 0.599 kB | — |
| `append` | 0.555 kB / 0.296 kB | 0.310 kB / 0.222 kB | **0.156 kB (49.7% smaller)** / **0.145 kB (34.7% smaller)** |
| `applyTo` | 0.039 kB / 0.059 kB | — | — |
| `assign` | 4.149 kB / 1.821 kB | **0.816 kB (80.3% smaller)** / **0.400 kB (78.0% smaller)** | — |
| `at` | 0.037 kB / 0.057 kB | — | — |
| `callProp` | **0.053 kB (28.4% smaller)** / **0.069 kB (24.2% smaller)** | 0.074 kB / 0.091 kB | — |
| `compose` | **0.477 kB (34.3% smaller)** / **0.267 kB (28.6% smaller)** | 0.726 kB / 0.374 kB | — |
| `countBy` | 2.260 kB / 1.073 kB | — | **0.152 kB (93.3% smaller)** / **0.145 kB (86.5% smaller)** |
| `defaultsDeep` | **0.525 kB (37.4% smaller)** / **0.318 kB (24.8% smaller)** | 0.839 kB / 0.423 kB | — |
| `differenceWith` | 4.975 kB / 2.088 kB | **1.384 kB (72.2% smaller)** / **0.618 kB (70.4% smaller)** | — |
| `drop` | 1.042 kB / 0.561 kB | — | **0.100 kB (90.4% smaller)** / **0.113 kB (79.9% smaller)** |
| `endsWith` | 0.055 kB / 0.065 kB | — | — |
| `eq` / `equals` | **0.375 kB (78.8% smaller)** / **0.257 kB (58.3% smaller)** | 1.771 kB / 0.616 kB | 1.948 kB / 0.886 kB |
| `eq` | **0.375 kB (78.8% smaller)** / **0.257 kB (58.3% smaller)** | 1.771 kB / 0.616 kB | — |
| `every` / `all` | 1.623 kB / 0.792 kB | 1.563 kB / 0.695 kB | **0.141 kB (91.0% smaller)** / **0.140 kB (79.9% smaller)** |
| `every` | 1.623 kB / 0.792 kB | **1.563 kB (3.7% smaller)** / **0.695 kB (12.2% smaller)** | — |
| `filter` | 2.963 kB / 1.372 kB | 3.189 kB / 1.224 kB | **0.208 kB (93.0% smaller)** / **0.190 kB (84.5% smaller)** |
| `filter` / `filterAsync` | 2.963 kB / 1.372 kB | 3.189 kB / 1.224 kB | **0.166 kB (94.4% smaller)** / **0.158 kB (87.1% smaller)** |
| `filter.deep` | 2.963 kB / 1.372 kB | — | — |
| `filterOut` / `reject` | 3.315 kB / 1.508 kB | 3.679 kB / 1.378 kB | **0.247 kB (92.5% smaller)** / **0.206 kB (85.1% smaller)** |
| `filterOut` | **3.315 kB (9.9% smaller)** / 1.508 kB | 3.679 kB / **1.378 kB (8.6% smaller)** | — |
| `filterOut.deep` | 3.315 kB / 1.508 kB | — | — |
| `find` | 1.586 kB / 0.751 kB | 1.329 kB / 0.505 kB | **0.148 kB (88.9% smaller)** / **0.144 kB (71.5% smaller)** |
| `findIndex` | 1.526 kB / 0.744 kB | 0.614 kB / 0.307 kB | **0.151 kB (75.4% smaller)** / **0.147 kB (52.1% smaller)** |
| `first` / `head` | 0.673 kB / 0.386 kB | **0.040 kB (64.6% smaller)** / **0.060 kB (51.6% smaller)** | 0.113 kB / 0.124 kB |
| `flatMap` | 3.726 kB / 1.692 kB | 7.111 kB / 2.202 kB | **0.109 kB (97.1% smaller)** / **0.122 kB (92.8% smaller)** |
| `flatten` | 0.751 kB / 0.438 kB | 7.217 kB / 2.236 kB | **0.167 kB (77.8% smaller)** / **0.156 kB (64.4% smaller)** |
| `forEach` | **2.156 kB (4.5% smaller)** / 1.008 kB | 2.257 kB / **0.779 kB (22.7% smaller)** | — |
| `forEach.series` | **2.156 kB (4.5% smaller)** / 1.008 kB | 2.257 kB / **0.779 kB (22.7% smaller)** | — |
| `get` / `path` | 0.393 kB / 0.278 kB | 1.144 kB / 0.566 kB | **0.299 kB (23.9% smaller)** / **0.226 kB (18.7% smaller)** |
| `groupBy` | 2.229 kB / 1.039 kB | 3.228 kB / 1.069 kB | **0.237 kB (89.4% smaller)** / **0.184 kB (82.3% smaller)** |
| `gt` | **0.308 kB (82.5% smaller)** / **0.225 kB (63.4% smaller)** | 1.755 kB / 0.614 kB | — |
| `gte` | **0.310 kB (82.4% smaller)** / **0.226 kB (63.3% smaller)** | 1.757 kB / 0.616 kB | — |
| `has` | **0.102 kB (37.4% smaller)** / **0.112 kB (22.2% smaller)** | 0.163 kB / 0.144 kB | — |
| `identity` | **0.034 kB (10.5% smaller)** / **0.054 kB (6.9% smaller)** | 0.038 kB / 0.058 kB | — |
| `includes` | 0.922 kB / 0.480 kB | **0.250 kB (72.9% smaller)** / **0.185 kB (61.5% smaller)** | 2.081 kB / 0.928 kB |
| `indexBy` | 2.144 kB / 1.016 kB | — | **0.173 kB (91.9% smaller)** / **0.163 kB (84.0% smaller)** |
| `intersectionWith` | 2.274 kB / 1.050 kB | — | **0.290 kB (87.2% smaller)** / **0.215 kB (79.5% smaller)** |
| `isDeepEqual` / `equals` | **0.467 kB (68.6% smaller)** / **0.285 kB (54.6% smaller)** | 1.488 kB / 0.628 kB | 1.948 kB / 0.886 kB |
| `isEmpty` | 0.678 kB / 0.350 kB | **0.226 kB (66.7% smaller)** / **0.171 kB (51.1% smaller)** | — |
| `isFunction` | **0.055 kB (6.8% smaller)** / **0.070 kB (5.4% smaller)** | 0.059 kB / 0.074 kB | — |
| `isIn` / `includes` | 0.938 kB / 0.488 kB | **0.578 kB (38.4% smaller)** / **0.325 kB (33.4% smaller)** | 2.081 kB / 0.928 kB |
| `isObject` | **0.098 kB (8.4% smaller)** / **0.104 kB (9.6% smaller)** | 0.107 kB / 0.115 kB | — |
| `isPlainObject` | 0.145 kB / 0.118 kB | — | — |
| `isString` | **0.072 kB (30.8% smaller)** / **0.082 kB (26.8% smaller)** | 0.104 kB / 0.112 kB | — |
| `join` | **0.041 kB (55.9% smaller)** / **0.059 kB (43.8% smaller)** | — | 0.093 kB / 0.105 kB |
| `keys` | **0.102 kB (tie)** / **0.110 kB (1.8% smaller)** | **0.102 kB (tie)** / 0.112 kB | — |
| `last` | 0.432 kB / 0.242 kB | **0.107 kB (18.3% smaller)** / **0.118 kB (10.6% smaller)** | 0.131 kB / 0.132 kB |
| `lazy` | 0.912 kB / 0.482 kB | — | — |
| `lazyAsync` | 2.030 kB / 0.855 kB | — | — |
| `lt` | **0.308 kB (82.5% smaller)** / **0.225 kB (63.5% smaller)** | 1.755 kB / 0.616 kB | — |
| `lte` | **0.310 kB (82.4% smaller)** / **0.226 kB (63.4% smaller)** | 1.757 kB / 0.617 kB | — |
| `map` | 3.196 kB / 1.492 kB | 9.117 kB / 2.727 kB | **0.176 kB (94.5% smaller)** / **0.154 kB (89.7% smaller)** |
| `map` / `mapParallelAsync` | 3.196 kB / 1.492 kB | 9.117 kB / 2.727 kB | **0.263 kB (91.8% smaller)** / **0.213 kB (85.7% smaller)** |
| `map.call` | **3.196 kB (64.9% smaller)** / **1.492 kB (45.3% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.deep` | 3.196 kB / 1.492 kB | — | — |
| `map.entries` | **3.196 kB (64.9% smaller)** / **1.492 kB (45.3% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.pool` | **3.196 kB (64.9% smaller)** / **1.492 kB (45.3% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.pool` / `mapParallelAsync` | 3.196 kB / 1.492 kB | 9.117 kB / 2.727 kB | **0.263 kB (91.8% smaller)** / **0.213 kB (85.7% smaller)** |
| `map.series` | **3.196 kB (64.9% smaller)** / **1.492 kB (45.3% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.series` / `mapAsync` | 3.196 kB / 1.492 kB | 9.117 kB / 2.727 kB | **0.155 kB (95.2% smaller)** / **0.150 kB (89.9% smaller)** |
| `match` | **0.043 kB (65.3% smaller)** / **0.060 kB (53.1% smaller)** | — | 0.124 kB / 0.128 kB |
| `maxBy` | 2.169 kB / 1.055 kB | 1.302 kB / 0.631 kB | **0.100 kB (92.3% smaller)** / **0.114 kB (81.9% smaller)** |
| `memoize` | 0.439 kB / 0.302 kB | — | — |
| `mergeWith` | 2.540 kB / 1.157 kB | — | — |
| `minBy` | 2.276 kB / 1.111 kB | — | **0.100 kB (95.6% smaller)** / **0.113 kB (89.8% smaller)** |
| `noop` | **0.032 kB (23.8% smaller)** / **0.052 kB (16.1% smaller)** | 0.042 kB / 0.062 kB | — |
| `not` / `complement` | 0.220 kB / 0.171 kB | 0.723 kB / 0.355 kB | **0.102 kB (53.6% smaller)** / **0.111 kB (35.1% smaller)** |
| `not` | **0.220 kB (69.6% smaller)** / **0.171 kB (51.8% smaller)** | 0.723 kB / 0.355 kB | — |
| `objOf` | **0.042 kB (55.3% smaller)** / **0.062 kB (42.6% smaller)** | — | 0.094 kB / 0.108 kB |
| `omit` | 1.831 kB / 0.882 kB | 1.350 kB / 0.644 kB | **0.365 kB (73.0% smaller)** / **0.261 kB (59.5% smaller)** |
| `or` / `anyPass` | 0.643 kB / 0.364 kB | 1.656 kB / 0.594 kB | **0.147 kB (77.1% smaller)** / **0.143 kB (60.7% smaller)** |
| `or` | **0.643 kB (61.2% smaller)** / **0.364 kB (38.7% smaller)** | 1.656 kB / 0.594 kB | — |
| `partition` | 1.918 kB / 0.910 kB | — | **0.178 kB (90.7% smaller)** / **0.162 kB (82.2% smaller)** |
| `pick` | 1.114 kB / 0.648 kB | 1.275 kB / 0.644 kB | **0.294 kB (73.6% smaller)** / **0.230 kB (64.3% smaller)** |
| `pipe` | **0.358 kB (49.7% smaller)** / **0.235 kB (36.1% smaller)** | 0.712 kB / 0.368 kB | 1.428 kB / 0.517 kB |
| `pipe` / `pipeAsync` | 0.358 kB / **0.235 kB (8.6% smaller)** | 0.712 kB / 0.368 kB | **0.355 kB (0.8% smaller)** / 0.257 kB |
| `pluck` | 3.910 kB / 1.792 kB | 9.913 kB / 3.051 kB | **0.148 kB (96.2% smaller)** / **0.147 kB (91.8% smaller)** |
| `pluck.deep` | 3.910 kB / 1.792 kB | — | — |
| `prepend` | 0.560 kB / 0.300 kB | 0.311 kB / 0.221 kB | **0.100 kB (67.8% smaller)** / **0.114 kB (48.4% smaller)** |
| `reduce` | 1.512 kB / 0.746 kB | 2.988 kB / 0.966 kB | **0.238 kB (84.3% smaller)** / **0.202 kB (72.9% smaller)** |
| `reduceRight` | 1.244 kB / 0.588 kB | — | — |
| `reject` | 0.048 kB / 0.064 kB | — | — |
| `replace` | **0.053 kB (48.5% smaller)** / **0.064 kB (41.3% smaller)** | — | 0.103 kB / 0.109 kB |
| `replaceAll` | **0.059 kB (58.7% smaller)** / **0.067 kB (51.1% smaller)** | — | 0.143 kB / 0.137 kB |
| `scan` | 1.666 kB / 0.811 kB | — | — |
| `set` / `modifyPath` | **0.580 kB (0.7% smaller)** / 0.372 kB | 1.130 kB / 0.575 kB | 0.584 kB / **0.359 kB (3.5% smaller)** |
| `set` | **0.580 kB (48.7% smaller)** / **0.372 kB (35.3% smaller)** | 1.130 kB / 0.575 kB | — |
| `size` | 0.559 kB / 0.311 kB | **0.209 kB (62.6% smaller)** / **0.162 kB (47.9% smaller)** | — |
| `slice` | 0.049 kB / 0.062 kB | — | — |
| `some` / `any` | 1.258 kB / 0.660 kB | 1.467 kB / 0.641 kB | **0.145 kB (88.5% smaller)** / **0.142 kB (77.8% smaller)** |
| `some` | **1.258 kB (14.2% smaller)** / 0.660 kB | 1.467 kB / **0.641 kB (2.9% smaller)** | — |
| `sortBy` | 2.707 kB / 1.286 kB | — | **0.194 kB (92.8% smaller)** / **0.165 kB (87.2% smaller)** |
| `sortKeys` | 0.903 kB / 0.523 kB | — | — |
| `sortKeys.deep` | 0.903 kB / 0.523 kB | — | — |
| `sortKeys.with` | 0.903 kB / 0.523 kB | — | — |
| `split` | **0.049 kB (48.4% smaller)** / **0.062 kB (41.0% smaller)** | — | 0.095 kB / 0.105 kB |
| `startsWith` | 0.059 kB / 0.067 kB | — | — |
| `switchCase` / `switcher` | **0.469 kB (27.2% smaller)** / **0.315 kB (11.8% smaller)** | 1.714 kB / 0.649 kB | 0.644 kB / 0.357 kB |
| `switchCase` | **0.469 kB (72.6% smaller)** / **0.315 kB (51.5% smaller)** | 1.714 kB / 0.649 kB | — |
| `take` | 1.040 kB / 0.561 kB | — | **0.271 kB (73.9% smaller)** / **0.222 kB (60.4% smaller)** |
| `tap` | 0.435 kB / 0.269 kB | 1.447 kB / 0.568 kB | **0.091 kB (79.1% smaller)** / **0.104 kB (61.3% smaller)** |
| `tap.if` | **0.435 kB (69.9% smaller)** / **0.269 kB (52.6% smaller)** | 1.447 kB / 0.568 kB | — |
| `toLowerCase` | 0.051 kB / 0.062 kB | — | — |
| `toUpperCase` | 0.051 kB / 0.062 kB | — | — |
| `trace` | **0.191 kB (88.1% smaller)** / **0.157 kB (75.1% smaller)** | 1.607 kB / 0.631 kB | — |
| `Transducer.filter` | **0.851 kB (76.2% smaller)** / **0.452 kB (60.2% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.flatMap` | **0.851 kB (76.2% smaller)** / **0.452 kB (60.2% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.forEach` | **0.851 kB (76.2% smaller)** / **0.452 kB (60.2% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.map` | **0.851 kB (76.2% smaller)** / **0.452 kB (60.2% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.passthrough` | **0.851 kB (76.2% smaller)** / **0.452 kB (60.2% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.tryCatch` | **0.851 kB (76.2% smaller)** / **0.452 kB (60.2% smaller)** | 3.575 kB / 1.137 kB | — |
| `transform` | **2.532 kB (41.8% smaller)** / **1.088 kB (23.9% smaller)** | 4.352 kB / 1.429 kB | — |
| `trim` | 0.037 kB / 0.055 kB | — | — |
| `tryCatch` | 0.492 kB / 0.288 kB | 0.765 kB / 0.380 kB | **0.123 kB (75.0% smaller)** / **0.119 kB (58.7% smaller)** |
| `unionWith` | 0.598 kB / 0.304 kB | 2.098 kB / 0.829 kB | **0.149 kB (75.1% smaller)** / **0.146 kB (52.0% smaller)** |
| `uniq` | **0.044 kB (65.4% smaller)** / **0.064 kB (51.1% smaller)** | 0.127 kB / 0.131 kB | 2.411 kB / 1.057 kB |
| `uniqBy` | **2.202 kB (8.5% smaller)** / **1.047 kB (0.7% smaller)** | — | 2.407 kB / 1.054 kB |
| `unless` | 0.281 kB / 0.206 kB | 0.442 kB / 0.228 kB | **0.099 kB (64.8% smaller)** / **0.111 kB (46.1% smaller)** |
| `values` | 0.500 kB / 0.324 kB | **0.110 kB (78.0% smaller)** / **0.114 kB (64.8% smaller)** | — |
| `values.deep` | 0.500 kB / 0.324 kB | — | — |
| `when` | 0.279 kB / 0.202 kB | 0.440 kB / 0.227 kB | **0.097 kB (65.2% smaller)** / **0.109 kB (46.0% smaller)** |
