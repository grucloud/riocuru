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
| Sync wins across comparable workloads | 29 | 30 | 31 |
| Sync wins across 39 three-way comparisons | 8 | 6 | 25 |
| Async workloads | 63 | 46 | 6 |
| Async wins across comparable workloads | 29 | 16 | 1 |
| Async wins across 6 three-way comparisons | 2 | 3 | 1 |
| Shared imports, min / gzip | 13.629 kB / 5.077 kB | 64.649 kB / 14.538 kB | **8.213 kB (39.7% smaller)** / **2.898 kB (42.9% smaller)** |

## Runtime

Median microseconds per call. Bold percentages compare the winner with the runner-up using unrounded measurements. Faster means more calls per second. Ties and single-library results earn no wins. Small gaps can change between runs. A dash means no comparable direct API was measured. The second name after a slash identifies Rambda’s equivalent. Counts give each operation equal weight.

### Sync

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 0.04059 µs | **0.03551 µs (14.3% faster)** | — |
| `all.series` | **0.03225 µs (35.0% faster)** | 0.04352 µs | — |
| `and` / `allPass` | 0.02553 µs | 0.03517 µs | **0.01659 µs (53.9% faster)** |
| `append` | 3.016 µs | 1.476 µs | **0.80054 µs (84.4% faster)** |
| `applyTo` | 0.00392 µs | — | — |
| `assign` | **0.04066 µs (15.6% faster)** | 0.04701 µs | — |
| `at` | 0.00411 µs | — | — |
| `callProp` | 0.01609 µs | **0.01607 µs (0.1% faster)** | — |
| `compose` | 0.01643 µs | **0.01388 µs (18.4% faster)** | — |
| `countBy` | **19.973 µs (31.5% faster)** | — | 26.265 µs |
| `defaultsDeep` | 0.28377 µs | **0.04603 µs (516.5% faster)** | — |
| `differenceWith` | 1721.875 µs | **1252.667 µs (37.5% faster)** | — |
| `drop` | 0.12841 µs | — | **0.11988 µs (7.1% faster)** |
| `endsWith` | 0.01357 µs | — | — |
| `eq` / `equals` | **0.02113 µs (3.3% faster)** | 0.02182 µs | 0.05254 µs |
| `every` / `all` | 4.603 µs | 7.805 µs | **0.64268 µs (616.3% faster)** |
| `filter` | 16.793 µs | 20.624 µs | **15.040 µs (11.7% faster)** |
| `filter.deep` | 134.938 µs | — | — |
| `filterOut` / `reject` | 16.709 µs | 25.129 µs | **11.201 µs (49.2% faster)** |
| `filterOut.deep` | 155.177 µs | — | — |
| `find` | 4.748 µs | 4.456 µs | **0.63712 µs (599.4% faster)** |
| `findIndex` | 4.464 µs | 4.775 µs | **0.78784 µs (466.6% faster)** |
| `first` / `head` | 0.00642 µs | **0.00420 µs (1.6% faster)** | 0.00427 µs |
| `flatMap` | 19.798 µs | **18.529 µs (6.8% faster)** | 22.174 µs |
| `flatten` | 7.926 µs | **7.819 µs (1.4% faster)** | 13.885 µs |
| `forEach` | 5.822 µs | **4.131 µs (40.9% faster)** | — |
| `forEach.series` | 5.503 µs | **4.060 µs (35.6% faster)** | — |
| `get` / `path` | **0.01868 µs (31.8% faster)** | 0.02462 µs | 0.09333 µs |
| `groupBy` | **14.536 µs (6.8% faster)** | 15.826 µs | 15.527 µs |
| `gt` | **0.02134 µs (2.3% faster)** | 0.02182 µs | — |
| `gte` | **0.02160 µs (1.3% faster)** | 0.02187 µs | — |
| `has` | 0.00975 µs | **0.00413 µs (136.2% faster)** | — |
| `identity` | 0.00376 µs | **0.00375 µs (0.2% faster)** | — |
| `includes` | **0.46808 µs (3.2% faster)** | 0.48293 µs | 61.446 µs |
| `indexBy` | **38.054 µs (86.5% faster)** | — | 70.990 µs |
| `intersectionWith` | 1002.292 µs | — | **316.552 µs (216.6% faster)** |
| `isDeepEqual` / `equals` | 0.16559 µs | **0.09872 µs (67.7% faster)** | 0.23657 µs |
| `isEmpty` | 0.01976 µs | **0.00769 µs (156.9% faster)** | — |
| `isFunction` | **0.00398 µs (1.2% faster)** | 0.00402 µs | — |
| `isIn` / `includes` | **0.48323 µs (20.4% faster)** | 0.58191 µs | 61.979 µs |
| `isObject` | **0.00444 µs (13.2% faster)** | 0.00502 µs | — |
| `isPlainObject` | 0.01414 µs | — | — |
| `isString` | 0.00402 µs | **0.00400 µs (0.7% faster)** | — |
| `join` | 11.269 µs | — | **11.268 µs (<0.1% faster)** |
| `keys` | 0.01172 µs | **0.01116 µs (5.0% faster)** | — |
| `last` | 0.00603 µs | **0.00424 µs (0.4% faster)** | 0.00426 µs |
| `lazy` | 22.688 µs | — | — |
| `lt` | **0.02146 µs (4.0% faster)** | 0.02231 µs | — |
| `lte` | **0.02151 µs (2.9% faster)** | 0.02215 µs | — |
| `map` | 9.431 µs | 9.400 µs | **1.271 µs (639.5% faster)** |
| `map → filter → first` | 26.550 µs | 29.799 µs | **16.933 µs (56.8% faster)** |
| `map → filter → first, lazy` | 0.63346 µs | — | — |
| `map → filter → reduce` | 30.682 µs | 34.020 µs | **19.076 µs (60.8% faster)** |
| `map → filter → reduce, lazy` | 87.870 µs | — | — |
| `map → filter → take(10)` | 26.299 µs | 29.732 µs | **16.795 µs (56.6% faster)** |
| `map → filter → take(10), lazy` | 1.924 µs | — | — |
| `map.call` | 10.591 µs | **9.655 µs (9.7% faster)** | — |
| `map.deep` | 131.365 µs | — | — |
| `map.entries` | 0.20165 µs | **0.07727 µs (161.0% faster)** | — |
| `map.pool` | **5.452 µs (59.9% faster)** | 8.719 µs | — |
| `map.series` | **5.416 µs (63.0% faster)** | 8.826 µs | — |
| `match` | **0.44454 µs (0.3% faster)** | — | 0.44591 µs |
| `maxBy` | 21.579 µs | 17.456 µs | **5.929 µs (194.4% faster)** |
| `memoize` | 0.01116 µs | — | — |
| `mergeWith` | 0.60799 µs | — | — |
| `minBy` | 7.126 µs | — | **5.821 µs (22.4% faster)** |
| `noop` | 0.00381 µs | **0.00378 µs (0.8% faster)** | — |
| `not` / `complement` | 0.02318 µs | 0.02316 µs | **0.01123 µs (106.3% faster)** |
| `objOf` | **0.00709 µs (0.4% faster)** | — | 0.00712 µs |
| `omit` | 0.56541 µs | 0.18666 µs | **0.04317 µs (332.4% faster)** |
| `or` / `anyPass` | 0.02290 µs | 0.03303 µs | **0.01387 µs (65.1% faster)** |
| `partition` | 7.369 µs | — | **2.982 µs (147.1% faster)** |
| `pick` | 0.06350 µs | 0.08227 µs | **0.05064 µs (25.4% faster)** |
| `pipe` | **0.02633 µs (9.8% faster)** | 0.02889 µs | 0.06815 µs |
| `pluck` | 17.715 µs | 12.033 µs | **8.214 µs (46.5% faster)** |
| `pluck.deep` | 37.510 µs | — | — |
| `prepend` | 2.969 µs | 3.121 µs | **0.49860 µs (495.5% faster)** |
| `reduce` | 8.194 µs | 8.052 µs | **4.448 µs (81.0% faster)** |
| `reduceRight` | 2.805 µs | — | — |
| `replace` | **0.03089 µs (1.0% faster)** | — | 0.03121 µs |
| `replaceAll` | 0.45449 µs | — | **0.35209 µs (29.1% faster)** |
| `scan` | 23.973 µs | — | — |
| `set` / `modifyPath` | **0.03951 µs (5.3% faster)** | 0.04159 µs | 0.22867 µs |
| `size` | 0.01314 µs | **0.00741 µs (77.4% faster)** | — |
| `slice` | 0.03756 µs | — | — |
| `some` / `any` | 5.383 µs | 7.486 µs | **0.63519 µs (747.5% faster)** |
| `sortBy` | **24.972 µs (268.9% faster)** | — | 92.120 µs |
| `sortKeys` | 29.602 µs | — | — |
| `sortKeys.deep` | 140.187 µs | — | — |
| `sortKeys.with` | 27.979 µs | — | — |
| `split` | **0.80875 µs (0.2% faster)** | — | 0.81036 µs |
| `startsWith` | 0.01060 µs | — | — |
| `switchCase` / `switcher` | 0.02687 µs | **0.02632 µs (2.1% faster)** | 0.03028 µs |
| `take` | **0.15966 µs (319.8% faster)** | — | 0.67027 µs |
| `tap` | 0.01308 µs | 0.01476 µs | **0.00372 µs (251.3% faster)** |
| `tap.if` | 0.02886 µs | **0.02480 µs (16.4% faster)** | — |
| `toLowerCase` | 0.07917 µs | — | — |
| `toUpperCase` | 0.08870 µs | — | — |
| `trace` | **0.01680 µs (9.9% faster)** | 0.01846 µs | — |
| `Transducer.filter` | 42.044 µs | **20.150 µs (108.7% faster)** | — |
| `Transducer.flatMap` | 37.351 µs | **12.658 µs (195.1% faster)** | — |
| `Transducer.forEach` | 25.745 µs | **8.238 µs (212.5% faster)** | — |
| `Transducer.map` | 29.424 µs | **12.979 µs (126.7% faster)** | — |
| `Transducer.passthrough` | **4.769 µs (1.2% faster)** | 4.827 µs | — |
| `Transducer.tryCatch` | 43.602 µs | **12.978 µs (236.0% faster)** | — |
| `transform` | 36.229 µs | **17.790 µs (103.6% faster)** | — |
| `trim` | 0.01094 µs | — | — |
| `tryCatch` | 0.01499 µs | 0.01554 µs | **0.00388 µs (286.2% faster)** |
| `unionWith` | 4203.250 µs | 2552.709 µs | **1590.459 µs (60.5% faster)** |
| `uniq` | **11.833 µs (2.3% faster)** | 12.100 µs | 46.354 µs |
| `uniqBy` | **30.535 µs (58.0% faster)** | — | 48.255 µs |
| `unless` | 0.01876 µs | 0.00872 µs | **0.00825 µs (5.7% faster)** |
| `values` | 0.01610 µs | **0.01530 µs (5.2% faster)** | — |
| `values.deep` | 29.312 µs | — | — |
| `when` | 0.02110 µs | 0.00911 µs | **0.00887 µs (2.7% faster)** |

### Async

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | **0.19963 µs (2.2% faster)** | 0.20398 µs | — |
| `all.series` | **0.27649 µs (33.2% faster)** | 0.36819 µs | — |
| `and` | **0.13723 µs (31.7% faster)** | 0.18069 µs | — |
| `applyTo` | 0.03887 µs | — | — |
| `assign` | **0.09622 µs (329.8% faster)** | 0.41353 µs | — |
| `compose` | 0.09750 µs | **0.09217 µs (5.8% faster)** | — |
| `countBy` | 106.625 µs | — | — |
| `differenceWith` | **55.271 µs (1890.7% faster)** | 1100.292 µs | — |
| `eq` | 0.23272 µs | **0.23103 µs (0.7% faster)** | — |
| `every` | **26.173 µs (89.1% faster)** | 49.497 µs | — |
| `filter` / `filterAsync` | 60.266 µs | **45.573 µs (28.4% faster)** | 58.505 µs |
| `filter.deep` | 144.760 µs | — | — |
| `filterOut` | **55.281 µs (45.7% faster)** | 80.542 µs | — |
| `filterOut.deep` | 172.526 µs | — | — |
| `find` | **27.003 µs (7.7% faster)** | 29.083 µs | — |
| `findIndex` | **26.116 µs (10.6% faster)** | 28.895 µs | — |
| `flatMap` | **66.224 µs (5.4% faster)** | 69.813 µs | — |
| `forEach` | **40.910 µs (9.6% faster)** | 44.828 µs | — |
| `forEach.series` | 36.175 µs | **31.836 µs (13.6% faster)** | — |
| `groupBy` | **40.874 µs (94.0% faster)** | 79.297 µs | — |
| `gt` | **0.23235 µs (0.7% faster)** | 0.23401 µs | — |
| `gte` | **0.23141 µs (1.3% faster)** | 0.23435 µs | — |
| `indexBy` | 116.953 µs | — | — |
| `intersectionWith` | 87.469 µs | — | — |
| `lazyAsync` | 167.198 µs | — | — |
| `lt` | 0.23702 µs | **0.23104 µs (2.6% faster)** | — |
| `lte` | **0.23158 µs (2.0% faster)** | 0.23619 µs | — |
| `map` / `mapParallelAsync` | **40.563 µs (1.6% faster)** | 44.609 µs | 41.212 µs |
| `map → filter → reduce` | 61.876 µs | 68.052 µs | **59.568 µs (3.9% faster)** |
| `map.call` | **42.021 µs (7.3% faster)** | 45.085 µs | — |
| `map.deep` | 133.333 µs | — | — |
| `map.entries` | **0.48583 µs (121.9% faster)** | 1.078 µs | — |
| `map.pool` / `mapParallelAsync` | **37.318 µs (49.3% faster)** | 153.198 µs | 55.698 µs |
| `map.series` / `mapAsync` | 36.633 µs | **33.958 µs (7.9% faster)** | 43.682 µs |
| `maxBy` | 81.813 µs | — | — |
| `memoize` | 0.03595 µs | — | — |
| `minBy` | 85.615 µs | — | — |
| `not` | 0.07366 µs | **0.07299 µs (0.9% faster)** | — |
| `or` | **0.13574 µs (34.6% faster)** | 0.18265 µs | — |
| `partition` | 35.845 µs | — | — |
| `pipe` / `pipeAsync` | 0.11939 µs | **0.10977 µs (8.8% faster)** | 0.28272 µs |
| `reduce` | **41.759 µs (0.6% faster)** | 41.999 µs | — |
| `reduceRight` | 31.476 µs | — | — |
| `reject` | 0.35264 µs | — | — |
| `scan` | 73.323 µs | — | — |
| `set` | **0.11402 µs (11.4% faster)** | 0.12697 µs | — |
| `some` | **37.240 µs (45900.2% faster)** | 17130.584 µs | — |
| `sortBy` | 113.490 µs | — | — |
| `switchCase` | **0.12159 µs (16.4% faster)** | 0.14154 µs | — |
| `tap` | 0.07288 µs | **0.07213 µs (1.0% faster)** | — |
| `tap.if` | **0.14279 µs (14.1% faster)** | 0.16286 µs | — |
| `Transducer.filter` | 97.672 µs | **95.516 µs (2.3% faster)** | — |
| `Transducer.flatMap` | 106.094 µs | **92.823 µs (14.3% faster)** | — |
| `Transducer.forEach` | 80.109 µs | **63.510 µs (26.1% faster)** | — |
| `Transducer.map` | **78.135 µs (80.0% faster)** | 140.677 µs | — |
| `Transducer.passthrough` | **40.024 µs (0.4% faster)** | 40.187 µs | — |
| `Transducer.tryCatch` | **107.573 µs (52.9% faster)** | 164.500 µs | — |
| `transform` | 107.318 µs | **90.193 µs (19.0% faster)** | — |
| `tryCatch` | 0.07312 µs | **0.07055 µs (3.7% faster)** | — |
| `unionWith` | **131.568 µs (3.5% faster)** | 136.234 µs | — |
| `uniqBy` | 117.438 µs | — | — |
| `unless` | 0.07795 µs | **0.07520 µs (3.7% faster)** | — |
| `when` | 0.08053 µs | **0.07325 µs (9.9% faster)** | — |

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
| `lazy` | 0.746 kB / 0.409 kB | — | — |
| `lazyAsync` | 1.889 kB / 0.805 kB | — | — |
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
