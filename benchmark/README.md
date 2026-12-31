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
| Sync wins across comparable workloads | 28 | 30 | 32 |
| Sync wins across 39 three-way comparisons | 8 | 6 | 25 |
| Async workloads | 63 | 46 | 6 |
| Async wins across comparable workloads | 32 | 13 | 1 |
| Async wins across 6 three-way comparisons | 2 | 3 | 1 |
| Shared imports, min / gzip | 13.775 kB / 5.129 kB | 64.649 kB / 14.538 kB | **8.213 kB (40.4% smaller)** / **2.898 kB (43.5% smaller)** |

## Runtime

Median microseconds per call. Bold percentages compare the winner with the runner-up using unrounded measurements. Faster means more calls per second. Ties and single-library results earn no wins. Small gaps can change between runs. A dash means no comparable direct API was measured. The second name after a slash identifies Rambda’s equivalent. Counts give each operation equal weight.

### Sync

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 0.04062 µs | **0.03587 µs (13.2% faster)** | — |
| `all.series` | **0.03210 µs (46.2% faster)** | 0.04691 µs | — |
| `and` / `allPass` | 0.02685 µs | 0.03747 µs | **0.01721 µs (56.0% faster)** |
| `append` | 2.999 µs | 1.684 µs | **1.115 µs (51.1% faster)** |
| `applyTo` | 0.00394 µs | — | — |
| `assign` | **0.03149 µs (53.6% faster)** | 0.04839 µs | — |
| `at` | 0.00410 µs | — | — |
| `callProp` | 0.01614 µs | **0.01603 µs (0.7% faster)** | — |
| `compose` | 0.01704 µs | **0.01431 µs (19.1% faster)** | — |
| `countBy` | **19.760 µs (33.9% faster)** | — | 26.462 µs |
| `defaultsDeep` | 0.30252 µs | **0.04809 µs (529.0% faster)** | — |
| `differenceWith` | 1734.125 µs | **1263.834 µs (37.2% faster)** | — |
| `drop` | 0.14236 µs | — | **0.13820 µs (3.0% faster)** |
| `endsWith` | 0.01411 µs | — | — |
| `eq` / `equals` | 0.02342 µs | **0.02227 µs (5.2% faster)** | 0.05339 µs |
| `every` / `all` | 4.614 µs | 7.773 µs | **0.63900 µs (622.0% faster)** |
| `filter` | 17.060 µs | 21.143 µs | **15.393 µs (10.8% faster)** |
| `filter.deep` | 134.240 µs | — | — |
| `filterOut` / `reject` | 16.725 µs | 25.139 µs | **12.156 µs (37.6% faster)** |
| `filterOut.deep` | 156.344 µs | — | — |
| `find` | 4.847 µs | 4.465 µs | **0.63395 µs (604.2% faster)** |
| `findIndex` | 4.614 µs | 4.936 µs | **0.79093 µs (483.3% faster)** |
| `first` / `head` | 0.00646 µs | **0.00426 µs (1.6% faster)** | 0.00432 µs |
| `flatMap` | 21.717 µs | **19.767 µs (9.9% faster)** | 23.447 µs |
| `flatten` | 9.634 µs | **8.173 µs (17.9% faster)** | 15.368 µs |
| `forEach` | 6.103 µs | **4.225 µs (44.4% faster)** | — |
| `forEach.series` | 5.891 µs | **4.215 µs (39.8% faster)** | — |
| `get` / `path` | **0.01990 µs (38.9% faster)** | 0.02764 µs | 0.10962 µs |
| `groupBy` | **14.054 µs (10.4% faster)** | 16.112 µs | 15.521 µs |
| `gt` | 0.02263 µs | **0.02257 µs (0.3% faster)** | — |
| `gte` | **0.02136 µs (10.7% faster)** | 0.02364 µs | — |
| `has` | 0.00981 µs | **0.00411 µs (138.8% faster)** | — |
| `identity` | **0.00374 µs (0.8% faster)** | 0.00377 µs | — |
| `includes` | **0.47652 µs (5.6% faster)** | 0.50315 µs | 64.081 µs |
| `indexBy` | **40.137 µs (83.7% faster)** | — | 73.729 µs |
| `intersectionWith` | 1005.417 µs | — | **319.578 µs (214.6% faster)** |
| `isDeepEqual` / `equals` | 0.17506 µs | **0.10041 µs (74.3% faster)** | 0.24936 µs |
| `isEmpty` | 0.02095 µs | **0.00805 µs (160.4% faster)** | — |
| `isFunction` | 0.00401 µs | **0.00396 µs (1.2% faster)** | — |
| `isIn` / `includes` | **0.49460 µs (19.4% faster)** | 0.59069 µs | 61.672 µs |
| `isObject` | **0.00450 µs (11.7% faster)** | 0.00502 µs | — |
| `isPlainObject` | 0.01398 µs | — | — |
| `isString` | **0.00400 µs (0.6% faster)** | 0.00402 µs | — |
| `join` | 11.681 µs | — | **11.436 µs (2.1% faster)** |
| `keys` | 0.01186 µs | **0.01129 µs (5.0% faster)** | — |
| `last` | 0.00606 µs | **0.00425 µs (1.1% faster)** | 0.00429 µs |
| `lazy` | 25.151 µs | — | — |
| `lt` | **0.02184 µs (5.3% faster)** | 0.02300 µs | — |
| `lte` | **0.02225 µs (4.1% faster)** | 0.02316 µs | — |
| `map` | 9.477 µs | 9.400 µs | **1.333 µs (605.0% faster)** |
| `map → filter → first` | 26.731 µs | 31.321 µs | **17.044 µs (56.8% faster)** |
| `map → filter → first, lazy` | 0.62956 µs | — | — |
| `map → filter → reduce` | 31.365 µs | 35.408 µs | **19.549 µs (60.4% faster)** |
| `map → filter → reduce, lazy` | 92.568 µs | — | — |
| `map → filter → take(10)` | 26.673 µs | 30.301 µs | **17.292 µs (54.3% faster)** |
| `map → filter → take(10), lazy` | 2.092 µs | — | — |
| `map.call` | 10.547 µs | **9.832 µs (7.3% faster)** | — |
| `map.deep` | 124.521 µs | — | — |
| `map.entries` | 0.21285 µs | **0.07878 µs (170.2% faster)** | — |
| `map.pool` | **5.436 µs (61.5% faster)** | 8.779 µs | — |
| `map.series` | **5.543 µs (59.8% faster)** | 8.857 µs | — |
| `match` | **0.45415 µs (2.2% faster)** | — | 0.46426 µs |
| `maxBy` | 22.989 µs | 17.596 µs | **6.005 µs (193.0% faster)** |
| `memoize` | 0.01122 µs | — | — |
| `mergeWith` | 0.72868 µs | — | — |
| `minBy` | 7.289 µs | — | **5.727 µs (27.3% faster)** |
| `noop` | **0.00387 µs (0.7% faster)** | 0.00390 µs | — |
| `not` / `complement` | 0.02326 µs | 0.02294 µs | **0.01124 µs (104.1% faster)** |
| `objOf` | **0.00718 µs (<0.1% faster)** | — | 0.00718 µs |
| `omit` | 0.57804 µs | 0.21581 µs | **0.04890 µs (341.3% faster)** |
| `or` / `anyPass` | 0.02255 µs | 0.03432 µs | **0.01379 µs (63.5% faster)** |
| `partition` | 7.309 µs | — | **3.011 µs (142.7% faster)** |
| `pick` | 0.06333 µs | 0.09008 µs | **0.05132 µs (23.4% faster)** |
| `pipe` | **0.02755 µs (3.5% faster)** | 0.02851 µs | 0.07322 µs |
| `pluck` | 17.954 µs | 12.442 µs | **8.118 µs (53.3% faster)** |
| `pluck.deep` | 38.323 µs | — | — |
| `prepend` | 2.987 µs | 3.187 µs | **0.50360 µs (493.1% faster)** |
| `reduce` | 8.311 µs | 8.111 µs | **4.512 µs (79.8% faster)** |
| `reduceRight` | 2.837 µs | — | — |
| `replace` | 0.03179 µs | — | **0.03148 µs (1.0% faster)** |
| `replaceAll` | 0.45566 µs | — | **0.36489 µs (24.9% faster)** |
| `scan` | 24.199 µs | — | — |
| `set` / `modifyPath` | **0.04107 µs (9.3% faster)** | 0.04487 µs | 0.22702 µs |
| `size` | 0.01301 µs | **0.00740 µs (75.8% faster)** | — |
| `slice` | 0.03779 µs | — | — |
| `some` / `any` | 5.408 µs | 7.514 µs | **0.64213 µs (742.2% faster)** |
| `sortBy` | **25.726 µs (258.8% faster)** | — | 92.312 µs |
| `sortKeys` | 29.906 µs | — | — |
| `sortKeys.deep` | 141.578 µs | — | — |
| `sortKeys.with` | 28.588 µs | — | — |
| `split` | **0.80631 µs (0.9% faster)** | — | 0.81355 µs |
| `startsWith` | 0.01055 µs | — | — |
| `switchCase` / `switcher` | **0.02670 µs (1.0% faster)** | 0.02698 µs | 0.03041 µs |
| `take` | **0.16149 µs (348.1% faster)** | — | 0.72355 µs |
| `tap` | 0.01313 µs | 0.01513 µs | **0.00379 µs (246.8% faster)** |
| `tap.if` | 0.02906 µs | **0.02491 µs (16.7% faster)** | — |
| `toLowerCase` | 0.07936 µs | — | — |
| `toUpperCase` | 0.08930 µs | — | — |
| `trace` | **0.01770 µs (8.2% faster)** | 0.01916 µs | — |
| `Transducer.filter` | 42.701 µs | **20.389 µs (109.4% faster)** | — |
| `Transducer.flatMap` | 36.182 µs | **13.212 µs (173.9% faster)** | — |
| `Transducer.forEach` | 26.297 µs | **8.427 µs (212.1% faster)** | — |
| `Transducer.map` | 31.462 µs | **13.157 µs (139.1% faster)** | — |
| `Transducer.passthrough` | 4.850 µs | **4.770 µs (1.7% faster)** | — |
| `Transducer.tryCatch` | 46.364 µs | **14.391 µs (222.2% faster)** | — |
| `transform` | 42.143 µs | **19.826 µs (112.6% faster)** | — |
| `trim` | 0.01105 µs | — | — |
| `tryCatch` | 0.01716 µs | 0.02242 µs | **0.00392 µs (337.3% faster)** |
| `unionWith` | 4320.916 µs | 2601.167 µs | **1611.625 µs (61.4% faster)** |
| `uniq` | **12.344 µs (2.4% faster)** | 12.642 µs | 49.005 µs |
| `uniqBy` | **33.124 µs (55.3% faster)** | — | 51.432 µs |
| `unless` | 0.02012 µs | 0.00932 µs | **0.00877 µs (6.2% faster)** |
| `values` | 0.01710 µs | **0.01655 µs (3.3% faster)** | — |
| `values.deep` | 30.589 µs | — | — |
| `when` | 0.02174 µs | 0.00942 µs | **0.00931 µs (1.1% faster)** |

### Async

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | **0.22048 µs (5.7% faster)** | 0.23310 µs | — |
| `all.series` | **0.28551 µs (31.2% faster)** | 0.37472 µs | — |
| `and` | **0.15058 µs (32.2% faster)** | 0.19911 µs | — |
| `applyTo` | 0.04056 µs | — | — |
| `assign` | **0.10557 µs (302.3% faster)** | 0.42466 µs | — |
| `compose` | 0.10413 µs | **0.09373 µs (11.1% faster)** | — |
| `countBy` | 113.271 µs | — | — |
| `differenceWith` | **59.516 µs (1789.6% faster)** | 1124.584 µs | — |
| `eq` | **0.24204 µs (4.9% faster)** | 0.25391 µs | — |
| `every` | **26.281 µs (99.5% faster)** | 52.438 µs | — |
| `filter` / `filterAsync` | 59.297 µs | **45.849 µs (21.8% faster)** | 55.844 µs |
| `filter.deep` | 154.604 µs | — | — |
| `filterOut` | **57.045 µs (43.2% faster)** | 81.698 µs | — |
| `filterOut.deep` | 176.682 µs | — | — |
| `find` | **27.611 µs (4.5% faster)** | 28.861 µs | — |
| `findIndex` | **26.950 µs (5.8% faster)** | 28.511 µs | — |
| `flatMap` | **67.219 µs (4.5% faster)** | 70.271 µs | — |
| `forEach` | **41.635 µs (11.4% faster)** | 46.372 µs | — |
| `forEach.series` | 37.210 µs | **30.932 µs (20.3% faster)** | — |
| `groupBy` | **40.596 µs (108.1% faster)** | 84.495 µs | — |
| `gt` | **0.23479 µs (3.7% faster)** | 0.24354 µs | — |
| `gte` | 0.24071 µs | **0.23859 µs (0.9% faster)** | — |
| `indexBy` | 125.323 µs | — | — |
| `intersectionWith` | 87.526 µs | — | — |
| `lazyAsync` | 168.479 µs | — | — |
| `lt` | **0.23936 µs (2.9% faster)** | 0.24641 µs | — |
| `lte` | 0.24814 µs | **0.23830 µs (4.1% faster)** | — |
| `map` / `mapParallelAsync` | **42.113 µs (2.0% faster)** | 45.904 µs | 42.965 µs |
| `map → filter → reduce` | 64.568 µs | 73.130 µs | **61.833 µs (4.4% faster)** |
| `map.call` | **43.662 µs (9.0% faster)** | 47.570 µs | — |
| `map.deep` | 136.693 µs | — | — |
| `map.entries` | **0.50034 µs (125.1% faster)** | 1.126 µs | — |
| `map.pool` / `mapParallelAsync` | **38.965 µs (48.7% faster)** | 156.417 µs | 57.932 µs |
| `map.series` / `mapAsync` | 38.100 µs | **33.573 µs (13.5% faster)** | 41.537 µs |
| `maxBy` | 88.729 µs | — | — |
| `memoize` | 0.03755 µs | — | — |
| `minBy` | 90.292 µs | — | — |
| `not` | 0.07439 µs | **0.07404 µs (0.5% faster)** | — |
| `or` | **0.14620 µs (25.3% faster)** | 0.18325 µs | — |
| `partition` | 50.068 µs | — | — |
| `pipe` / `pipeAsync` | 0.11997 µs | **0.11119 µs (7.9% faster)** | 0.29482 µs |
| `reduce` | **42.606 µs (1.3% faster)** | 43.161 µs | — |
| `reduceRight` | 32.663 µs | — | — |
| `reject` | 0.36036 µs | — | — |
| `scan` | 74.516 µs | — | — |
| `set` | **0.11515 µs (10.2% faster)** | 0.12688 µs | — |
| `some` | **38.839 µs (45162.8% faster)** | 17579.417 µs | — |
| `sortBy` | 115.537 µs | — | — |
| `switchCase` | **0.12497 µs (19.2% faster)** | 0.14892 µs | — |
| `tap` | **0.07347 µs (1.0% faster)** | 0.07419 µs | — |
| `tap.if` | **0.14619 µs (19.9% faster)** | 0.17535 µs | — |
| `Transducer.filter` | 103.229 µs | **97.156 µs (6.3% faster)** | — |
| `Transducer.flatMap` | 105.729 µs | **93.120 µs (13.5% faster)** | — |
| `Transducer.forEach` | 81.130 µs | **64.635 µs (25.5% faster)** | — |
| `Transducer.map` | **80.708 µs (76.4% faster)** | 142.364 µs | — |
| `Transducer.passthrough` | **41.156 µs (1.8% faster)** | 41.913 µs | — |
| `Transducer.tryCatch` | **110.787 µs (52.2% faster)** | 168.635 µs | — |
| `transform` | 106.526 µs | **91.063 µs (17.0% faster)** | — |
| `tryCatch` | **0.07143 µs (0.2% faster)** | 0.07157 µs | — |
| `unionWith` | **127.687 µs (12.1% faster)** | 143.130 µs | — |
| `uniqBy` | 120.458 µs | — | — |
| `unless` | **0.07909 µs (0.5% faster)** | 0.07951 µs | — |
| `when` | 0.08272 µs | **0.07397 µs (11.8% faster)** | — |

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
| `countBy` | 2.260 kB / 1.073 kB | — | **0.152 kB (93.3% smaller)** / **0.145 kB (86.5% smaller)** |
| `defaultsDeep` | **0.431 kB (48.6% smaller)** / **0.276 kB (34.8% smaller)** | 0.839 kB / 0.423 kB | — |
| `differenceWith` | 4.659 kB / 1.989 kB | **1.384 kB (70.3% smaller)** / **0.618 kB (68.9% smaller)** | — |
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
| `intersectionWith` | 2.194 kB / 1.029 kB | — | **0.290 kB (86.8% smaller)** / **0.215 kB (79.1% smaller)** |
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
| `maxBy` | 1.895 kB / 0.936 kB | 1.302 kB / 0.631 kB | **0.100 kB (92.3% smaller)** / **0.114 kB (81.9% smaller)** |
| `memoize` | 0.439 kB / 0.302 kB | — | — |
| `mergeWith` | 2.540 kB / 1.157 kB | — | — |
| `minBy` | 2.276 kB / 1.111 kB | — | **0.100 kB (95.6% smaller)** / **0.113 kB (89.8% smaller)** |
| `noop` | **0.032 kB (23.8% smaller)** / **0.052 kB (16.1% smaller)** | 0.042 kB / 0.062 kB | — |
| `not` / `complement` | 0.220 kB / 0.171 kB | 0.723 kB / 0.355 kB | **0.102 kB (53.6% smaller)** / **0.111 kB (35.1% smaller)** |
| `not` | **0.220 kB (69.6% smaller)** / **0.171 kB (51.8% smaller)** | 0.723 kB / 0.355 kB | — |
| `objOf` | **0.042 kB (55.3% smaller)** / **0.062 kB (42.6% smaller)** | — | 0.094 kB / 0.108 kB |
| `omit` | 1.066 kB / 0.584 kB | 1.350 kB / 0.644 kB | **0.365 kB (65.8% smaller)** / **0.261 kB (55.3% smaller)** |
| `or` / `anyPass` | 0.643 kB / 0.364 kB | 1.656 kB / 0.594 kB | **0.147 kB (77.1% smaller)** / **0.143 kB (60.7% smaller)** |
| `or` | **0.643 kB (61.2% smaller)** / **0.364 kB (38.7% smaller)** | 1.656 kB / 0.594 kB | — |
| `partition` | 1.918 kB / 0.910 kB | — | **0.178 kB (90.7% smaller)** / **0.162 kB (82.2% smaller)** |
| `pick` | 1.114 kB / 0.648 kB | 1.275 kB / 0.644 kB | **0.294 kB (73.6% smaller)** / **0.230 kB (64.3% smaller)** |
| `pipe` | **0.358 kB (49.7% smaller)** / **0.235 kB (36.1% smaller)** | 0.712 kB / 0.368 kB | 1.428 kB / 0.517 kB |
| `pipe` / `pipeAsync` | 0.358 kB / **0.235 kB (8.6% smaller)** | 0.712 kB / 0.368 kB | **0.355 kB (0.8% smaller)** / 0.257 kB |
| `pluck` | 3.910 kB / 1.792 kB | 9.913 kB / 3.051 kB | **0.148 kB (96.2% smaller)** / **0.147 kB (91.8% smaller)** |
| `pluck.deep` | 3.910 kB / 1.792 kB | — | — |
| `prepend` | 0.468 kB / 0.260 kB | 0.311 kB / 0.221 kB | **0.100 kB (67.8% smaller)** / **0.114 kB (48.4% smaller)** |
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
| `unionWith` | 2.031 kB / 0.949 kB | 2.098 kB / 0.829 kB | **0.149 kB (92.7% smaller)** / **0.146 kB (82.4% smaller)** |
| `uniq` | **0.044 kB (65.4% smaller)** / **0.064 kB (51.1% smaller)** | 0.127 kB / 0.131 kB | 2.411 kB / 1.057 kB |
| `uniqBy` | **2.202 kB (8.5% smaller)** / **1.047 kB (0.7% smaller)** | — | 2.407 kB / 1.054 kB |
| `unless` | 0.281 kB / 0.206 kB | 0.442 kB / 0.228 kB | **0.099 kB (64.8% smaller)** / **0.111 kB (46.1% smaller)** |
| `values` | 0.500 kB / 0.324 kB | **0.110 kB (78.0% smaller)** / **0.114 kB (64.8% smaller)** | — |
| `values.deep` | 0.500 kB / 0.324 kB | — | — |
| `when` | 0.279 kB / 0.202 kB | 0.440 kB / 0.227 kB | **0.097 kB (65.2% smaller)** / **0.109 kB (46.0% smaller)** |
