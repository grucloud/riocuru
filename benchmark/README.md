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
| Sync wins across comparable workloads | 27 | 31 | 32 |
| Sync wins across 39 three-way comparisons | 7 | 7 | 25 |
| Async workloads | 63 | 46 | 6 |
| Async wins across comparable workloads | 28 | 17 | 1 |
| Async wins across 6 three-way comparisons | 2 | 3 | 1 |
| Shared imports, min / gzip | 13.775 kB / 5.129 kB | 64.649 kB / 14.538 kB | **8.213 kB (40.4% smaller)** / **2.898 kB (43.5% smaller)** |

## Runtime

Median microseconds per call. Bold percentages compare the winner with the runner-up using unrounded measurements. Faster means more calls per second. Ties and single-library results earn no wins. Small gaps can change between runs. A dash means no comparable direct API was measured. The second name after a slash identifies Rambda’s equivalent. Counts give each operation equal weight.

### Sync

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 0.04058 µs | **0.03552 µs (14.2% faster)** | — |
| `all.series` | **0.03180 µs (38.1% faster)** | 0.04393 µs | — |
| `and` / `allPass` | 0.02664 µs | 0.03493 µs | **0.01767 µs (50.7% faster)** |
| `append` | 3.059 µs | 1.632 µs | **0.92041 µs (77.3% faster)** |
| `applyTo` | 0.00402 µs | — | — |
| `assign` | **0.03400 µs (45.8% faster)** | 0.04958 µs | — |
| `at` | 0.00415 µs | — | — |
| `callProp` | 0.01620 µs | **0.01600 µs (1.3% faster)** | — |
| `compose` | 0.01656 µs | **0.01461 µs (13.4% faster)** | — |
| `countBy` | **20.335 µs (29.1% faster)** | — | 26.255 µs |
| `defaultsDeep` | 0.09512 µs | **0.04654 µs (104.4% faster)** | — |
| `differenceWith` | 1743.167 µs | **1238.083 µs (40.8% faster)** | — |
| `drop` | 0.12723 µs | — | **0.12715 µs (0.1% faster)** |
| `endsWith` | 0.01365 µs | — | — |
| `eq` / `equals` | **0.02228 µs (5.1% faster)** | 0.02341 µs | 0.05430 µs |
| `every` / `all` | 4.578 µs | 7.725 µs | **0.64217 µs (613.0% faster)** |
| `filter` | 16.848 µs | 20.427 µs | **15.123 µs (11.4% faster)** |
| `filter.deep` | 134.604 µs | — | — |
| `filterOut` / `reject` | 16.712 µs | 24.981 µs | **11.240 µs (48.7% faster)** |
| `filterOut.deep` | 152.922 µs | — | — |
| `find` | 4.795 µs | 4.507 µs | **0.64642 µs (597.2% faster)** |
| `findIndex` | 4.471 µs | 4.846 µs | **0.78817 µs (467.2% faster)** |
| `first` / `head` | 0.00651 µs | **0.00420 µs (2.3% faster)** | 0.00430 µs |
| `flatMap` | 20.609 µs | **18.889 µs (9.1% faster)** | 22.230 µs |
| `flatten` | 9.685 µs | **8.055 µs (20.2% faster)** | 14.906 µs |
| `forEach` | 5.866 µs | **4.123 µs (42.3% faster)** | — |
| `forEach.series` | 5.563 µs | **4.119 µs (35.1% faster)** | — |
| `get` / `path` | **0.01863 µs (43.7% faster)** | 0.02677 µs | 0.09605 µs |
| `groupBy` | **13.790 µs (15.4% faster)** | 15.917 µs | 16.738 µs |
| `gt` | **0.02470 µs (21.5% faster)** | 0.03001 µs | — |
| `gte` | 0.02461 µs | **0.02381 µs (3.3% faster)** | — |
| `has` | 0.01003 µs | **0.00426 µs (135.3% faster)** | — |
| `identity` | **0.00372 µs (1.9% faster)** | 0.00379 µs | — |
| `includes` | **0.48616 µs (5.9% faster)** | 0.51488 µs | 64.823 µs |
| `indexBy` | **38.092 µs (87.8% faster)** | — | 71.526 µs |
| `intersectionWith` | 1086.125 µs | — | **337.125 µs (222.2% faster)** |
| `isDeepEqual` / `equals` | 0.17068 µs | **0.11155 µs (53.0% faster)** | 0.26405 µs |
| `isEmpty` | 0.02083 µs | **0.00798 µs (160.9% faster)** | — |
| `isFunction` | 0.00401 µs | **0.00400 µs (0.4% faster)** | — |
| `isIn` / `includes` | **0.50331 µs (20.1% faster)** | 0.60457 µs | 63.333 µs |
| `isObject` | **0.00447 µs (13.5% faster)** | 0.00507 µs | — |
| `isPlainObject` | 0.01393 µs | — | — |
| `isString` | **0.00403 µs (0.6% faster)** | 0.00406 µs | — |
| `join` | **11.258 µs (1.2% faster)** | — | 11.387 µs |
| `keys` | 0.01137 µs | **0.01136 µs (0.1% faster)** | — |
| `last` | 0.00604 µs | **0.00431 µs (2.6% faster)** | 0.00442 µs |
| `lazy` | 24.510 µs | — | — |
| `lt` | **0.02154 µs (2.5% faster)** | 0.02207 µs | — |
| `lte` | **0.02155 µs (3.5% faster)** | 0.02229 µs | — |
| `map` | 9.706 µs | 9.443 µs | **1.347 µs (601.1% faster)** |
| `map → filter → first` | 26.920 µs | 30.998 µs | **17.658 µs (52.5% faster)** |
| `map → filter → first, lazy` | 0.67497 µs | — | — |
| `map → filter → reduce` | 31.394 µs | 34.585 µs | **19.031 µs (65.0% faster)** |
| `map → filter → reduce, lazy` | 92.984 µs | — | — |
| `map → filter → take(10)` | 26.536 µs | 30.493 µs | **16.921 µs (56.8% faster)** |
| `map → filter → take(10), lazy` | 2.052 µs | — | — |
| `map.call` | 10.783 µs | **9.956 µs (8.3% faster)** | — |
| `map.deep` | 123.078 µs | — | — |
| `map.entries` | 0.21549 µs | **0.07864 µs (174.0% faster)** | — |
| `map.pool` | **5.491 µs (62.6% faster)** | 8.927 µs | — |
| `map.series` | **5.492 µs (61.3% faster)** | 8.858 µs | — |
| `match` | **0.45328 µs (2.8% faster)** | — | 0.46576 µs |
| `maxBy` | 22.539 µs | 17.439 µs | **5.870 µs (197.1% faster)** |
| `memoize` | 0.01143 µs | — | — |
| `mergeWith` | 0.72909 µs | — | — |
| `minBy` | 7.251 µs | — | **5.683 µs (27.6% faster)** |
| `noop` | 0.00390 µs | **0.00377 µs (3.3% faster)** | — |
| `not` / `complement` | 0.02268 µs | 0.02347 µs | **0.01119 µs (102.6% faster)** |
| `objOf` | **0.00716 µs (0.2% faster)** | — | 0.00717 µs |
| `omit` | 0.55650 µs | 0.19282 µs | **0.04545 µs (324.2% faster)** |
| `or` / `anyPass` | 0.02420 µs | 0.03296 µs | **0.01394 µs (73.6% faster)** |
| `partition` | 7.178 µs | — | **3.050 µs (135.4% faster)** |
| `pick` | 0.06512 µs | 0.08992 µs | **0.05193 µs (25.4% faster)** |
| `pipe` | **0.02616 µs (13.8% faster)** | 0.02977 µs | 0.06950 µs |
| `pluck` | 17.891 µs | 12.046 µs | **8.089 µs (48.9% faster)** |
| `pluck.deep` | 37.823 µs | — | — |
| `prepend` | 3.175 µs | 3.128 µs | **0.51122 µs (511.9% faster)** |
| `reduce` | 8.176 µs | 8.077 µs | **4.537 µs (78.0% faster)** |
| `reduceRight` | 2.859 µs | — | — |
| `replace` | 0.03184 µs | — | **0.03165 µs (0.6% faster)** |
| `replaceAll` | 0.45011 µs | — | **0.35641 µs (26.3% faster)** |
| `scan` | 25.152 µs | — | — |
| `set` / `modifyPath` | **0.04181 µs (11.8% faster)** | 0.04672 µs | 0.23755 µs |
| `size` | 0.01309 µs | **0.00746 µs (75.5% faster)** | — |
| `slice` | 0.03784 µs | — | — |
| `some` / `any` | 5.371 µs | 7.586 µs | **0.64429 µs (733.7% faster)** |
| `sortBy` | **25.473 µs (263.8% faster)** | — | 92.667 µs |
| `sortKeys` | 29.833 µs | — | — |
| `sortKeys.deep` | 141.188 µs | — | — |
| `sortKeys.with` | 28.299 µs | — | — |
| `split` | 0.81945 µs | — | **0.81658 µs (0.4% faster)** |
| `startsWith` | 0.01061 µs | — | — |
| `switchCase` / `switcher` | 0.02658 µs | **0.02636 µs (0.8% faster)** | 0.03052 µs |
| `take` | **0.16615 µs (310.0% faster)** | — | 0.68126 µs |
| `tap` | 0.01360 µs | 0.01547 µs | **0.00373 µs (264.2% faster)** |
| `tap.if` | 0.03010 µs | **0.02547 µs (18.2% faster)** | — |
| `toLowerCase` | 0.08009 µs | — | — |
| `toUpperCase` | 0.09202 µs | — | — |
| `trace` | **0.02254 µs (5.8% faster)** | 0.02385 µs | — |
| `Transducer.filter` | 45.922 µs | **20.723 µs (121.6% faster)** | — |
| `Transducer.flatMap` | 38.677 µs | **13.020 µs (197.1% faster)** | — |
| `Transducer.forEach` | 26.334 µs | **8.344 µs (215.6% faster)** | — |
| `Transducer.map` | 32.947 µs | **12.725 µs (158.9% faster)** | — |
| `Transducer.passthrough` | **4.877 µs (1.2% faster)** | 4.936 µs | — |
| `Transducer.tryCatch` | 46.578 µs | **14.406 µs (223.3% faster)** | — |
| `transform` | 38.570 µs | **18.943 µs (103.6% faster)** | — |
| `trim` | 0.01126 µs | — | — |
| `tryCatch` | 0.01530 µs | 0.01613 µs | **0.00393 µs (289.8% faster)** |
| `unionWith` | 4340.250 µs | 2591.292 µs | **1621.916 µs (59.8% faster)** |
| `uniq` | 12.874 µs | **12.201 µs (5.5% faster)** | 48.495 µs |
| `uniqBy` | **31.549 µs (61.6% faster)** | — | 50.984 µs |
| `unless` | 0.01921 µs | 0.00875 µs | **0.00827 µs (5.7% faster)** |
| `values` | 0.01665 µs | **0.01546 µs (7.7% faster)** | — |
| `values.deep` | 29.714 µs | — | — |
| `when` | 0.02130 µs | 0.00909 µs | **0.00887 µs (2.4% faster)** |

### Async

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | **0.20754 µs (2.6% faster)** | 0.21290 µs | — |
| `all.series` | **0.28358 µs (35.9% faster)** | 0.38535 µs | — |
| `and` | **0.14472 µs (31.6% faster)** | 0.19047 µs | — |
| `applyTo` | 0.04027 µs | — | — |
| `assign` | **0.09914 µs (313.4% faster)** | 0.40988 µs | — |
| `compose` | 0.11185 µs | **0.10049 µs (11.3% faster)** | — |
| `countBy` | 111.443 µs | — | — |
| `differenceWith` | **57.073 µs (1854.7% faster)** | 1115.625 µs | — |
| `eq` | **0.24085 µs (4.1% faster)** | 0.25066 µs | — |
| `every` | **27.692 µs (106.2% faster)** | 57.104 µs | — |
| `filter` / `filterAsync` | 60.422 µs | **47.786 µs (19.2% faster)** | 56.953 µs |
| `filter.deep` | 156.937 µs | — | — |
| `filterOut` | **60.677 µs (37.2% faster)** | 83.229 µs | — |
| `filterOut.deep` | 190.542 µs | — | — |
| `find` | **28.914 µs (4.3% faster)** | 30.161 µs | — |
| `findIndex` | **27.070 µs (8.7% faster)** | 29.434 µs | — |
| `flatMap` | **68.057 µs (12.0% faster)** | 76.219 µs | — |
| `forEach` | **43.539 µs (15.3% faster)** | 50.202 µs | — |
| `forEach.series` | 39.527 µs | **33.246 µs (18.9% faster)** | — |
| `groupBy` | **45.097 µs (108.0% faster)** | 93.802 µs | — |
| `gt` | 0.24390 µs | **0.24037 µs (1.5% faster)** | — |
| `gte` | **0.24459 µs (1.4% faster)** | 0.24797 µs | — |
| `indexBy` | 122.318 µs | — | — |
| `intersectionWith` | 89.276 µs | — | — |
| `lazyAsync` | 172.016 µs | — | — |
| `lt` | 0.23740 µs | **0.23679 µs (0.3% faster)** | — |
| `lte` | **0.23577 µs (3.1% faster)** | 0.24318 µs | — |
| `map` / `mapParallelAsync` | **40.873 µs (1.3% faster)** | 44.915 µs | 41.416 µs |
| `map → filter → reduce` | 64.374 µs | 71.636 µs | **63.365 µs (1.6% faster)** |
| `map.call` | **42.569 µs (9.4% faster)** | 46.553 µs | — |
| `map.deep` | 135.365 µs | — | — |
| `map.entries` | **0.51012 µs (118.6% faster)** | 1.115 µs | — |
| `map.pool` / `mapParallelAsync` | **40.368 µs (47.2% faster)** | 168.516 µs | 59.412 µs |
| `map.series` / `mapAsync` | 40.422 µs | **34.474 µs (17.3% faster)** | 44.021 µs |
| `maxBy` | 86.667 µs | — | — |
| `memoize` | 0.04006 µs | — | — |
| `minBy` | 91.354 µs | — | — |
| `not` | 0.07727 µs | **0.07682 µs (0.6% faster)** | — |
| `or` | **0.16568 µs (20.4% faster)** | 0.19941 µs | — |
| `partition` | 51.453 µs | — | — |
| `pipe` / `pipeAsync` | 0.12314 µs | **0.11839 µs (4.0% faster)** | 0.30975 µs |
| `reduce` | **43.549 µs (3.6% faster)** | 45.124 µs | — |
| `reduceRight` | 34.488 µs | — | — |
| `reject` | 0.36278 µs | — | — |
| `scan` | 78.547 µs | — | — |
| `set` | **0.12572 µs (12.0% faster)** | 0.14084 µs | — |
| `some` | **38.829 µs (44826.8% faster)** | 17444.834 µs | — |
| `sortBy` | 120.958 µs | — | — |
| `switchCase` | **0.13311 µs (13.1% faster)** | 0.15051 µs | — |
| `tap` | 0.07725 µs | **0.07398 µs (4.4% faster)** | — |
| `tap.if` | **0.17616 µs (6.1% faster)** | 0.18694 µs | — |
| `Transducer.filter` | 104.719 µs | **103.073 µs (1.6% faster)** | — |
| `Transducer.flatMap` | 113.521 µs | **94.896 µs (19.6% faster)** | — |
| `Transducer.forEach` | 84.068 µs | **67.854 µs (23.9% faster)** | — |
| `Transducer.map` | **81.042 µs (89.0% faster)** | 153.146 µs | — |
| `Transducer.passthrough` | 44.400 µs | **44.027 µs (0.8% faster)** | — |
| `Transducer.tryCatch` | **109.974 µs (55.8% faster)** | 171.380 µs | — |
| `transform` | 119.156 µs | **97.234 µs (22.5% faster)** | — |
| `tryCatch` | 0.08531 µs | **0.07906 µs (7.9% faster)** | — |
| `unionWith` | **138.667 µs (9.1% faster)** | 151.281 µs | — |
| `uniqBy` | 120.516 µs | — | — |
| `unless` | 0.07910 µs | **0.07664 µs (3.2% faster)** | — |
| `when` | 0.08551 µs | **0.07591 µs (12.6% faster)** | — |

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
| `defaultsDeep` | **0.525 kB (37.4% smaller)** / **0.318 kB (24.8% smaller)** | 0.839 kB / 0.423 kB | — |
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
