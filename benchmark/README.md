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
| Sync wins across comparable workloads | 23 | 33 | 34 |
| Sync wins across 39 three-way comparisons | 6 | 8 | 25 |
| Async workloads | 63 | 46 | 6 |
| Async wins across comparable workloads | 26 | 19 | 1 |
| Async wins across 6 three-way comparisons | 2 | 3 | 1 |
| Shared imports, min / gzip | 13.570 kB / 5.049 kB | 64.649 kB / 14.538 kB | **8.213 kB (39.5% smaller)** / **2.898 kB (42.6% smaller)** |

## Runtime

Median microseconds per call. Bold percentages compare the winner with the runner-up using unrounded measurements. Faster means more calls per second. Ties and single-library results earn no wins. Small gaps can change between runs. A dash means no comparable direct API was measured. The second name after a slash identifies Rambda’s equivalent. Counts give each operation equal weight.

### Sync

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 0.04141 µs | **0.03547 µs (16.8% faster)** | — |
| `all.series` | **0.03156 µs (39.3% faster)** | 0.04395 µs | — |
| `and` / `allPass` | 0.02569 µs | 0.03725 µs | **0.01657 µs (55.0% faster)** |
| `append` | 2.969 µs | 1.554 µs | **0.79839 µs (94.6% faster)** |
| `applyTo` | 0.00393 µs | — | — |
| `assign` | **0.03370 µs (46.9% faster)** | 0.04952 µs | — |
| `at` | 0.00412 µs | — | — |
| `callProp` | **0.01613 µs (<0.1% faster)** | 0.01613 µs | — |
| `compose` | 0.01637 µs | **0.01419 µs (15.4% faster)** | — |
| `countBy` | **20.522 µs (27.3% faster)** | — | 26.122 µs |
| `defaultsDeep` | 0.29486 µs | **0.04730 µs (523.4% faster)** | — |
| `differenceWith` | 1748.667 µs | **1243.500 µs (40.6% faster)** | — |
| `drop` | 0.13105 µs | — | **0.11697 µs (12.0% faster)** |
| `endsWith` | 0.01368 µs | — | — |
| `eq` / `equals` | 0.02205 µs | **0.02205 µs (<0.1% faster)** | 0.05286 µs |
| `every` / `all` | 4.591 µs | 7.730 µs | **0.63872 µs (618.8% faster)** |
| `filter` | 16.833 µs | 20.264 µs | **15.313 µs (9.9% faster)** |
| `filter.deep` | 135.365 µs | — | — |
| `filterOut` / `reject` | 17.029 µs | 25.143 µs | **11.721 µs (45.3% faster)** |
| `filterOut.deep` | 156.948 µs | — | — |
| `find` | 4.767 µs | 4.456 µs | **0.63330 µs (603.6% faster)** |
| `findIndex` | 4.493 µs | 4.802 µs | **0.78263 µs (474.1% faster)** |
| `first` / `head` | 0.00642 µs | **0.00420 µs (2.1% faster)** | 0.00428 µs |
| `flatMap` | 20.984 µs | **18.615 µs (12.7% faster)** | 22.569 µs |
| `flatten` | 8.350 µs | **8.149 µs (2.5% faster)** | 15.130 µs |
| `forEach` | 5.802 µs | **4.091 µs (41.8% faster)** | — |
| `forEach.series` | 5.485 µs | **4.063 µs (35.0% faster)** | — |
| `get` / `path` | **0.01848 µs (42.9% faster)** | 0.02641 µs | 0.09451 µs |
| `groupBy` | **13.480 µs (9.2% faster)** | 15.129 µs | 14.717 µs |
| `gt` | **0.02109 µs (9.5% faster)** | 0.02309 µs | — |
| `gte` | **0.02160 µs (3.4% faster)** | 0.02234 µs | — |
| `has` | 0.00973 µs | **0.00410 µs (137.2% faster)** | — |
| `identity` | 0.00375 µs | **0.00374 µs (0.1% faster)** | — |
| `includes` | **0.47035 µs (4.1% faster)** | 0.48972 µs | 62.495 µs |
| `indexBy` | **39.503 µs (85.7% faster)** | — | 73.349 µs |
| `intersectionWith` | 1000.666 µs | — | **319.776 µs (212.9% faster)** |
| `isDeepEqual` / `equals` | 0.16700 µs | **0.10020 µs (66.7% faster)** | 0.24210 µs |
| `isEmpty` | 0.01965 µs | **0.00775 µs (153.5% faster)** | — |
| `isFunction` | 0.00405 µs | **0.00400 µs (1.3% faster)** | — |
| `isIn` / `includes` | **0.48535 µs (21.5% faster)** | 0.58978 µs | 61.250 µs |
| `isObject` | **0.00440 µs (14.7% faster)** | 0.00505 µs | — |
| `isPlainObject` | 0.01407 µs | — | — |
| `isString` | 0.00407 µs | **0.00402 µs (1.2% faster)** | — |
| `join` | 11.273 µs | — | **11.272 µs (<0.1% faster)** |
| `keys` | 0.01180 µs | **0.01121 µs (5.3% faster)** | — |
| `last` | 0.00603 µs | **0.00430 µs (0.2% faster)** | 0.00431 µs |
| `lazy` | 23.348 µs | — | — |
| `lt` | **0.02158 µs (2.8% faster)** | 0.02218 µs | — |
| `lte` | **0.02149 µs (12.0% faster)** | 0.02407 µs | — |
| `map` | 9.489 µs | 9.369 µs | **1.300 µs (620.5% faster)** |
| `map → filter → first` | 26.682 µs | 29.884 µs | **17.100 µs (56.0% faster)** |
| `map → filter → first, lazy` | 0.63639 µs | — | — |
| `map → filter → reduce` | 30.861 µs | 34.117 µs | **19.562 µs (57.8% faster)** |
| `map → filter → reduce, lazy` | 88.989 µs | — | — |
| `map → filter → take(10)` | 26.617 µs | 30.282 µs | **16.924 µs (57.3% faster)** |
| `map → filter → take(10), lazy` | 2.030 µs | — | — |
| `map.call` | 10.833 µs | **10.036 µs (7.9% faster)** | — |
| `map.deep` | 132.604 µs | — | — |
| `map.entries` | 0.21047 µs | **0.07987 µs (163.5% faster)** | — |
| `map.pool` | **5.424 µs (64.9% faster)** | 8.946 µs | — |
| `map.series` | **5.469 µs (62.9% faster)** | 8.911 µs | — |
| `match` | 0.45941 µs | — | **0.45140 µs (1.8% faster)** |
| `maxBy` | 22.510 µs | 17.346 µs | **5.881 µs (195.0% faster)** |
| `memoize` | 0.01137 µs | — | — |
| `mergeWith` | 0.69100 µs | — | — |
| `minBy` | 7.207 µs | — | **5.739 µs (25.6% faster)** |
| `noop` | 0.00384 µs | **0.00380 µs (1.1% faster)** | — |
| `not` / `complement` | 0.02188 µs | 0.02309 µs | **0.01124 µs (94.7% faster)** |
| `objOf` | **0.00712 µs (1.8% faster)** | — | 0.00724 µs |
| `omit` | 0.55712 µs | 0.19125 µs | **0.04397 µs (335.0% faster)** |
| `or` / `anyPass` | 0.02283 µs | 0.03403 µs | **0.01386 µs (64.7% faster)** |
| `partition` | 7.343 µs | — | **3.064 µs (139.7% faster)** |
| `pick` | 0.06458 µs | 0.08692 µs | **0.05215 µs (23.8% faster)** |
| `pipe` | **0.02588 µs (16.5% faster)** | 0.03015 µs | 0.07449 µs |
| `pluck` | 17.873 µs | 12.129 µs | **8.117 µs (49.4% faster)** |
| `pluck.deep` | 36.958 µs | — | — |
| `prepend` | 2.962 µs | 3.143 µs | **0.49661 µs (496.5% faster)** |
| `reduce` | 8.160 µs | 8.061 µs | **4.498 µs (79.2% faster)** |
| `reduceRight` | 2.837 µs | — | — |
| `replace` | 0.03253 µs | — | **0.03073 µs (5.8% faster)** |
| `replaceAll` | 0.45286 µs | — | **0.36034 µs (25.7% faster)** |
| `scan` | 24.327 µs | — | — |
| `set` / `modifyPath` | **0.04202 µs (1.9% faster)** | 0.04281 µs | 0.22693 µs |
| `size` | 0.01311 µs | **0.00745 µs (76.0% faster)** | — |
| `slice` | 0.03797 µs | — | — |
| `some` / `any` | 5.486 µs | 7.707 µs | **0.64471 µs (750.9% faster)** |
| `sortBy` | **26.674 µs (243.3% faster)** | — | 91.578 µs |
| `sortKeys` | 29.707 µs | — | — |
| `sortKeys.deep` | 139.802 µs | — | — |
| `sortKeys.with` | 29.039 µs | — | — |
| `split` | 0.81343 µs | — | **0.81269 µs (0.1% faster)** |
| `startsWith` | 0.01077 µs | — | — |
| `switchCase` / `switcher` | 0.02824 µs | **0.02799 µs (0.9% faster)** | 0.02898 µs |
| `take` | **0.16141 µs (348.6% faster)** | — | 0.72412 µs |
| `tap` | 0.01308 µs | 0.01482 µs | **0.00379 µs (245.0% faster)** |
| `tap.if` | 0.03024 µs | **0.02665 µs (13.5% faster)** | — |
| `toLowerCase` | 0.07949 µs | — | — |
| `toUpperCase` | 0.09036 µs | — | — |
| `trace` | **0.01808 µs (5.1% faster)** | 0.01900 µs | — |
| `Transducer.filter` | 43.161 µs | **20.085 µs (114.9% faster)** | — |
| `Transducer.flatMap` | 36.411 µs | **12.799 µs (184.5% faster)** | — |
| `Transducer.forEach` | 26.380 µs | **8.227 µs (220.6% faster)** | — |
| `Transducer.map` | 30.417 µs | **12.745 µs (138.7% faster)** | — |
| `Transducer.passthrough` | 4.772 µs | **4.759 µs (0.3% faster)** | — |
| `Transducer.tryCatch` | 44.582 µs | **13.905 µs (220.6% faster)** | — |
| `transform` | 37.215 µs | **18.499 µs (101.2% faster)** | — |
| `trim` | 0.01097 µs | — | — |
| `tryCatch` | 0.01608 µs | 0.01602 µs | **0.00392 µs (308.3% faster)** |
| `unionWith` | 4306.708 µs | 2588.292 µs | **1604.833 µs (61.3% faster)** |
| `uniq` | 12.187 µs | **12.150 µs (0.3% faster)** | 46.109 µs |
| `uniqBy` | **31.151 µs (57.3% faster)** | — | 49.002 µs |
| `unless` | 0.01888 µs | 0.00873 µs | **0.00823 µs (6.0% faster)** |
| `values` | 0.01612 µs | **0.01545 µs (4.3% faster)** | — |
| `values.deep` | 29.794 µs | — | — |
| `when` | 0.02138 µs | 0.00909 µs | **0.00887 µs (2.5% faster)** |

### Async

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | **0.20122 µs (1.0% faster)** | 0.20316 µs | — |
| `all.series` | **0.28817 µs (28.2% faster)** | 0.36936 µs | — |
| `and` | **0.13583 µs (36.8% faster)** | 0.18577 µs | — |
| `applyTo` | 0.03939 µs | — | — |
| `assign` | **0.10630 µs (289.1% faster)** | 0.41365 µs | — |
| `compose` | 0.09793 µs | **0.09116 µs (7.4% faster)** | — |
| `countBy` | 110.594 µs | — | — |
| `differenceWith` | **58.552 µs (1813.9% faster)** | 1120.625 µs | — |
| `eq` | 0.24048 µs | **0.23969 µs (0.3% faster)** | — |
| `every` | **27.684 µs (87.1% faster)** | 51.784 µs | — |
| `filter` / `filterAsync` | 58.604 µs | **46.026 µs (27.3% faster)** | 59.443 µs |
| `filter.deep` | 147.682 µs | — | — |
| `filterOut` | **56.885 µs (46.5% faster)** | 83.354 µs | — |
| `filterOut.deep` | 175.250 µs | — | — |
| `find` | **27.791 µs (4.5% faster)** | 29.044 µs | — |
| `findIndex` | **26.913 µs (6.4% faster)** | 28.646 µs | — |
| `flatMap` | 69.443 µs | **68.958 µs (0.7% faster)** | — |
| `forEach` | **40.857 µs (10.0% faster)** | 44.930 µs | — |
| `forEach.series` | 36.530 µs | **31.384 µs (16.4% faster)** | — |
| `groupBy` | **42.100 µs (101.9% faster)** | 85.016 µs | — |
| `gt` | **0.23516 µs (3.5% faster)** | 0.24338 µs | — |
| `gte` | 0.23443 µs | **0.23099 µs (1.5% faster)** | — |
| `indexBy` | 119.255 µs | — | — |
| `intersectionWith` | 86.552 µs | — | — |
| `lazyAsync` | 125.917 µs | — | — |
| `lt` | 0.23289 µs | **0.23102 µs (0.8% faster)** | — |
| `lte` | 0.24110 µs | **0.23046 µs (4.6% faster)** | — |
| `map` / `mapParallelAsync` | **41.121 µs (0.2% faster)** | 45.454 µs | 41.215 µs |
| `map → filter → reduce` | 63.408 µs | 71.812 µs | **58.885 µs (7.7% faster)** |
| `map.call` | **42.162 µs (10.2% faster)** | 46.467 µs | — |
| `map.deep` | 133.292 µs | — | — |
| `map.entries` | **0.49064 µs (118.8% faster)** | 1.073 µs | — |
| `map.pool` / `mapParallelAsync` | **38.807 µs (44.2% faster)** | 153.380 µs | 55.979 µs |
| `map.series` / `mapAsync` | 37.703 µs | **35.932 µs (4.9% faster)** | 45.016 µs |
| `maxBy` | 87.026 µs | — | — |
| `memoize` | 0.03747 µs | — | — |
| `minBy` | 90.479 µs | — | — |
| `not` | 0.07683 µs | **0.07517 µs (2.2% faster)** | — |
| `or` | **0.14637 µs (32.9% faster)** | 0.19450 µs | — |
| `partition` | 51.037 µs | — | — |
| `pipe` / `pipeAsync` | 0.12495 µs | **0.11883 µs (5.2% faster)** | 0.28664 µs |
| `reduce` | **42.012 µs (3.5% faster)** | 43.484 µs | — |
| `reduceRight` | 32.221 µs | — | — |
| `reject` | 0.36472 µs | — | — |
| `scan` | 75.016 µs | — | — |
| `set` | **0.11459 µs (12.9% faster)** | 0.12932 µs | — |
| `some` | **39.010 µs (45472.9% faster)** | 17778.167 µs | — |
| `sortBy` | 116.136 µs | — | — |
| `switchCase` | **0.12423 µs (21.6% faster)** | 0.15111 µs | — |
| `tap` | 0.07570 µs | **0.07249 µs (4.4% faster)** | — |
| `tap.if` | **0.15446 µs (11.6% faster)** | 0.17234 µs | — |
| `Transducer.filter` | 101.568 µs | **100.333 µs (1.2% faster)** | — |
| `Transducer.flatMap` | 109.125 µs | **93.542 µs (16.7% faster)** | — |
| `Transducer.forEach` | 78.823 µs | **63.385 µs (24.4% faster)** | — |
| `Transducer.map` | **78.937 µs (83.8% faster)** | 145.125 µs | — |
| `Transducer.passthrough` | **47.595 µs (0.3% faster)** | 47.741 µs | — |
| `Transducer.tryCatch` | **127.672 µs (37.5% faster)** | 175.604 µs | — |
| `transform` | 113.229 µs | **96.734 µs (17.1% faster)** | — |
| `tryCatch` | 0.07450 µs | **0.07213 µs (3.3% faster)** | — |
| `unionWith` | **131.068 µs (5.9% faster)** | 138.838 µs | — |
| `uniqBy` | 121.432 µs | — | — |
| `unless` | 0.07773 µs | **0.07761 µs (0.2% faster)** | — |
| `when` | 0.10391 µs | **0.08956 µs (16.0% faster)** | — |

## Method

- The runner checks every Riocuru function, attached method and Transducer member against its workload inventory. It checks outputs and unchanged inputs twice before timing to catch stateful functions. For indexBy, countBy and groupBy it compares Map and object entries outside the timer.
- Three sequential Node processes rotate implementation order. Each calibrates batch counts, warms up for three rounds and reports the median of seven rounds. The table takes the median of the three process medians.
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
| `append` | 0.463 kB / 0.257 kB | 0.310 kB / 0.222 kB | **0.156 kB (49.7% smaller)** / **0.145 kB (34.7% smaller)** |
| `applyTo` | 0.039 kB / 0.059 kB | — | — |
| `assign` | 4.149 kB / 1.821 kB | **0.816 kB (80.3% smaller)** / **0.400 kB (78.0% smaller)** | — |
| `at` | 0.037 kB / 0.057 kB | — | — |
| `callProp` | **0.053 kB (28.4% smaller)** / **0.069 kB (24.2% smaller)** | 0.074 kB / 0.091 kB | — |
| `compose` | **0.477 kB (34.3% smaller)** / **0.267 kB (28.6% smaller)** | 0.726 kB / 0.374 kB | — |
| `countBy` | 2.167 kB / 1.025 kB | — | **0.152 kB (93.0% smaller)** / **0.145 kB (85.9% smaller)** |
| `defaultsDeep` | **0.431 kB (48.6% smaller)** / **0.276 kB (34.8% smaller)** | 0.839 kB / 0.423 kB | — |
| `differenceWith` | 4.325 kB / 1.896 kB | **1.384 kB (68.0% smaller)** / **0.618 kB (67.4% smaller)** | — |
| `drop` | 0.896 kB / 0.499 kB | — | **0.100 kB (88.8% smaller)** / **0.113 kB (77.4% smaller)** |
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
| `first` / `head` | 0.527 kB / 0.321 kB | **0.040 kB (64.6% smaller)** / **0.060 kB (51.6% smaller)** | 0.113 kB / 0.124 kB |
| `flatMap` | 3.726 kB / 1.692 kB | 7.111 kB / 2.202 kB | **0.109 kB (97.1% smaller)** / **0.122 kB (92.8% smaller)** |
| `flatten` | 0.751 kB / 0.438 kB | 7.217 kB / 2.236 kB | **0.167 kB (77.8% smaller)** / **0.156 kB (64.4% smaller)** |
| `forEach` | **2.156 kB (4.5% smaller)** / 1.008 kB | 2.257 kB / **0.779 kB (22.7% smaller)** | — |
| `forEach.series` | **2.156 kB (4.5% smaller)** / 1.008 kB | 2.257 kB / **0.779 kB (22.7% smaller)** | — |
| `get` / `path` | 0.393 kB / 0.278 kB | 1.144 kB / 0.566 kB | **0.299 kB (23.9% smaller)** / **0.226 kB (18.7% smaller)** |
| `groupBy` | 2.136 kB / 0.989 kB | 3.228 kB / 1.069 kB | **0.237 kB (88.9% smaller)** / **0.184 kB (81.4% smaller)** |
| `gt` | **0.308 kB (82.5% smaller)** / **0.225 kB (63.4% smaller)** | 1.755 kB / 0.614 kB | — |
| `gte` | **0.310 kB (82.4% smaller)** / **0.226 kB (63.3% smaller)** | 1.757 kB / 0.616 kB | — |
| `has` | **0.102 kB (37.4% smaller)** / **0.112 kB (22.2% smaller)** | 0.163 kB / 0.144 kB | — |
| `identity` | **0.034 kB (10.5% smaller)** / **0.054 kB (6.9% smaller)** | 0.038 kB / 0.058 kB | — |
| `includes` | 0.922 kB / 0.480 kB | **0.250 kB (72.9% smaller)** / **0.185 kB (61.5% smaller)** | 2.081 kB / 0.928 kB |
| `indexBy` | 2.051 kB / 0.969 kB | — | **0.173 kB (91.6% smaller)** / **0.163 kB (83.2% smaller)** |
| `intersectionWith` | 2.101 kB / 0.979 kB | — | **0.290 kB (86.2% smaller)** / **0.215 kB (78.0% smaller)** |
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
| `lazy` | 0.746 kB / 0.409 kB | — | — |
| `lazyAsync` | 1.200 kB / 0.502 kB | — | — |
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
| `maxBy` | 1.802 kB / 0.887 kB | 1.302 kB / 0.631 kB | **0.100 kB (92.3% smaller)** / **0.114 kB (81.9% smaller)** |
| `memoize` | 0.439 kB / 0.302 kB | — | — |
| `mergeWith` | 2.447 kB / 1.108 kB | — | — |
| `minBy` | 2.183 kB / 1.064 kB | — | **0.100 kB (95.4% smaller)** / **0.113 kB (89.4% smaller)** |
| `noop` | **0.032 kB (23.8% smaller)** / **0.052 kB (16.1% smaller)** | 0.042 kB / 0.062 kB | — |
| `not` / `complement` | 0.220 kB / 0.171 kB | 0.723 kB / 0.355 kB | **0.102 kB (53.6% smaller)** / **0.111 kB (35.1% smaller)** |
| `not` | **0.220 kB (69.6% smaller)** / **0.171 kB (51.8% smaller)** | 0.723 kB / 0.355 kB | — |
| `objOf` | **0.042 kB (55.3% smaller)** / **0.062 kB (42.6% smaller)** | — | 0.094 kB / 0.108 kB |
| `omit` | 1.066 kB / 0.584 kB | 1.350 kB / 0.644 kB | **0.365 kB (65.8% smaller)** / **0.261 kB (55.3% smaller)** |
| `or` / `anyPass` | 0.643 kB / 0.364 kB | 1.656 kB / 0.594 kB | **0.147 kB (77.1% smaller)** / **0.143 kB (60.7% smaller)** |
| `or` | **0.643 kB (61.2% smaller)** / **0.364 kB (38.7% smaller)** | 1.656 kB / 0.594 kB | — |
| `partition` | 1.825 kB / 0.857 kB | — | **0.178 kB (90.2% smaller)** / **0.162 kB (81.1% smaller)** |
| `pick` | 1.114 kB / 0.648 kB | 1.275 kB / 0.644 kB | **0.294 kB (73.6% smaller)** / **0.230 kB (64.3% smaller)** |
| `pipe` | **0.358 kB (49.7% smaller)** / **0.235 kB (36.1% smaller)** | 0.712 kB / 0.368 kB | 1.428 kB / 0.517 kB |
| `pipe` / `pipeAsync` | 0.358 kB / **0.235 kB (8.6% smaller)** | 0.712 kB / 0.368 kB | **0.355 kB (0.8% smaller)** / 0.257 kB |
| `pluck` | 3.910 kB / 1.792 kB | 9.913 kB / 3.051 kB | **0.148 kB (96.2% smaller)** / **0.147 kB (91.8% smaller)** |
| `pluck.deep` | 3.910 kB / 1.792 kB | — | — |
| `prepend` | 0.468 kB / 0.260 kB | 0.311 kB / 0.221 kB | **0.100 kB (67.8% smaller)** / **0.114 kB (48.4% smaller)** |
| `reduce` | 1.419 kB / 0.695 kB | 2.988 kB / 0.966 kB | **0.238 kB (83.2% smaller)** / **0.202 kB (70.9% smaller)** |
| `reduceRight` | 1.244 kB / 0.588 kB | — | — |
| `reject` | 0.048 kB / 0.064 kB | — | — |
| `replace` | **0.053 kB (48.5% smaller)** / **0.064 kB (41.3% smaller)** | — | 0.103 kB / 0.109 kB |
| `replaceAll` | **0.059 kB (58.7% smaller)** / **0.067 kB (51.1% smaller)** | — | 0.143 kB / 0.137 kB |
| `scan` | 1.573 kB / 0.761 kB | — | — |
| `set` / `modifyPath` | **0.580 kB (0.7% smaller)** / 0.372 kB | 1.130 kB / 0.575 kB | 0.584 kB / **0.359 kB (3.5% smaller)** |
| `set` | **0.580 kB (48.7% smaller)** / **0.372 kB (35.3% smaller)** | 1.130 kB / 0.575 kB | — |
| `size` | 0.559 kB / 0.311 kB | **0.209 kB (62.6% smaller)** / **0.162 kB (47.9% smaller)** | — |
| `slice` | 0.049 kB / 0.062 kB | — | — |
| `some` / `any` | 1.258 kB / 0.660 kB | 1.467 kB / 0.641 kB | **0.145 kB (88.5% smaller)** / **0.142 kB (77.8% smaller)** |
| `some` | **1.258 kB (14.2% smaller)** / 0.660 kB | 1.467 kB / **0.641 kB (2.9% smaller)** | — |
| `sortBy` | 2.614 kB / 1.238 kB | — | **0.194 kB (92.6% smaller)** / **0.165 kB (86.7% smaller)** |
| `sortKeys` | 0.903 kB / 0.523 kB | — | — |
| `sortKeys.deep` | 0.903 kB / 0.523 kB | — | — |
| `sortKeys.with` | 0.903 kB / 0.523 kB | — | — |
| `split` | **0.049 kB (48.4% smaller)** / **0.062 kB (41.0% smaller)** | — | 0.095 kB / 0.105 kB |
| `startsWith` | 0.059 kB / 0.067 kB | — | — |
| `switchCase` / `switcher` | **0.469 kB (27.2% smaller)** / **0.315 kB (11.8% smaller)** | 1.714 kB / 0.649 kB | 0.644 kB / 0.357 kB |
| `switchCase` | **0.469 kB (72.6% smaller)** / **0.315 kB (51.5% smaller)** | 1.714 kB / 0.649 kB | — |
| `take` | 0.894 kB / 0.500 kB | — | **0.271 kB (69.7% smaller)** / **0.222 kB (55.6% smaller)** |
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
| `transform` | **2.439 kB (44.0% smaller)** / **1.036 kB (27.5% smaller)** | 4.352 kB / 1.429 kB | — |
| `trim` | 0.037 kB / 0.055 kB | — | — |
| `tryCatch` | 0.492 kB / 0.288 kB | 0.765 kB / 0.380 kB | **0.123 kB (75.0% smaller)** / **0.119 kB (58.7% smaller)** |
| `unionWith` | 1.938 kB / 0.900 kB | 2.098 kB / 0.829 kB | **0.149 kB (92.3% smaller)** / **0.146 kB (82.4% smaller)** |
| `uniq` | **0.044 kB (65.4% smaller)** / **0.064 kB (51.1% smaller)** | 0.127 kB / 0.131 kB | 2.411 kB / 1.057 kB |
| `uniqBy` | **2.109 kB (12.4% smaller)** / **1.001 kB (5.0% smaller)** | — | 2.407 kB / 1.054 kB |
| `unless` | 0.281 kB / 0.206 kB | 0.442 kB / 0.228 kB | **0.099 kB (64.8% smaller)** / **0.111 kB (46.1% smaller)** |
| `values` | 0.500 kB / 0.324 kB | **0.110 kB (78.0% smaller)** / **0.114 kB (64.8% smaller)** | — |
| `values.deep` | 0.500 kB / 0.324 kB | — | — |
| `when` | 0.279 kB / 0.202 kB | 0.440 kB / 0.227 kB | **0.097 kB (65.2% smaller)** / **0.109 kB (46.0% smaller)** |
