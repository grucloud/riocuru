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
| Sync wins across comparable workloads | 30 | 26 | 34 |
| Sync wins across 39 three-way comparisons | 7 | 5 | 27 |
| Async workloads | 62 | 46 | 6 |
| Async wins across comparable workloads | 28 | 17 | 1 |
| Async wins across 6 three-way comparisons | 2 | 3 | 1 |
| Shared imports, min / gzip | 13.672 kB / 5.088 kB | 64.649 kB / 14.538 kB | **8.213 kB (39.9% smaller)** / **2.898 kB (43.0% smaller)** |

## Runtime

Median microseconds per call. Bold percentages compare the winner with the runner-up using unrounded measurements. Faster means more calls per second. Ties and single-library results earn no wins. Small gaps can change between runs. A dash means no comparable direct API was measured. The second name after a slash identifies Rambda’s equivalent. Counts give each operation equal weight.

### Sync

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | **0.04224 µs (5.7% faster)** | 0.04463 µs | — |
| `all.series` | **0.03244 µs (74.7% faster)** | 0.05667 µs | — |
| `and` / `allPass` | 0.04398 µs | 0.05451 µs | **0.02513 µs (75.0% faster)** |
| `append` | 3.050 µs | 1.762 µs | **1.109 µs (58.9% faster)** |
| `applyTo` | 0.00397 µs | — | — |
| `assign` | **0.03727 µs (61.0% faster)** | 0.06002 µs | — |
| `at` | 0.00421 µs | — | — |
| `callProp` | 0.01629 µs | **0.01619 µs (0.6% faster)** | — |
| `compose` | 0.02136 µs | **0.01990 µs (7.4% faster)** | — |
| `countBy` | **20.949 µs (27.1% faster)** | — | 26.627 µs |
| `defaultsDeep` | 0.30094 µs | **0.05541 µs (443.1% faster)** | — |
| `differenceWith` | 1740.875 µs | **1250.958 µs (39.2% faster)** | — |
| `drop` | 0.13683 µs | — | **0.13401 µs (2.1% faster)** |
| `endsWith` | 0.01381 µs | — | — |
| `eq` / `equals` | **0.02552 µs (34.6% faster)** | 0.03434 µs | 0.07716 µs |
| `every` / `all` | 4.654 µs | 7.775 µs | **0.63680 µs (630.8% faster)** |
| `filter` | 17.002 µs | 21.462 µs | **15.650 µs (8.6% faster)** |
| `filter.deep` | 138.886 µs | — | — |
| `filterOut` / `reject` | 16.979 µs | 25.358 µs | **11.124 µs (52.6% faster)** |
| `filterOut.deep` | 165.396 µs | — | — |
| `find` | 4.854 µs | 4.522 µs | **0.63346 µs (613.8% faster)** |
| `findIndex` | 4.543 µs | 4.782 µs | **0.78589 µs (478.0% faster)** |
| `first` / `head` | 0.00641 µs | 0.00427 µs | **0.00425 µs (0.3% faster)** |
| `flatMap` | 20.028 µs | **18.490 µs (8.3% faster)** | 22.551 µs |
| `flatten` | 9.637 µs | **8.005 µs (20.4% faster)** | 14.677 µs |
| `forEach` | 5.808 µs | **4.110 µs (41.3% faster)** | — |
| `forEach.series` | 5.653 µs | **4.054 µs (39.4% faster)** | — |
| `get` / `path` | **0.01868 µs (71.4% faster)** | 0.03203 µs | 0.12044 µs |
| `groupBy` | **13.964 µs (7.9% faster)** | 15.733 µs | 15.060 µs |
| `gt` | **0.02460 µs (31.1% faster)** | 0.03224 µs | — |
| `gte` | **0.02460 µs (29.2% faster)** | 0.03178 µs | — |
| `has` | 0.00988 µs | **0.00414 µs (138.7% faster)** | — |
| `identity` | **0.00373 µs (2.3% faster)** | 0.00382 µs | — |
| `includes` | **0.48984 µs (3.6% faster)** | 0.50738 µs | 67.276 µs |
| `indexBy` | **41.018 µs (82.6% faster)** | — | 74.917 µs |
| `intersectionWith` | 992.000 µs | — | **327.245 µs (203.1% faster)** |
| `isDeepEqual` / `equals` | 0.18668 µs | **0.11245 µs (66.0% faster)** | 0.30044 µs |
| `isEmpty` | 0.02100 µs | **0.00802 µs (161.8% faster)** | — |
| `isFunction` | **0.00400 µs (0.4% faster)** | 0.00402 µs | — |
| `isIn` / `includes` | **0.48782 µs (21.3% faster)** | 0.59157 µs | 68.010 µs |
| `isObject` | **0.00444 µs (13.3% faster)** | 0.00502 µs | — |
| `isPlainObject` | 0.01387 µs | — | — |
| `isString` | **0.00397 µs (0.1% faster)** | 0.00397 µs | — |
| `join` | 11.374 µs | — | **11.365 µs (0.1% faster)** |
| `keys` | 0.01163 µs | **0.01124 µs (3.5% faster)** | — |
| `last` | 0.00607 µs | **0.00429 µs (1.6% faster)** | 0.00436 µs |
| `lazy` | 23.410 µs | — | — |
| `lt` | **0.02481 µs (27.8% faster)** | 0.03171 µs | — |
| `lte` | **0.02486 µs (30.0% faster)** | 0.03233 µs | — |
| `map` | 9.877 µs | 9.484 µs | **1.354 µs (600.6% faster)** |
| `map → filter → first` | 26.987 µs | 31.503 µs | **17.536 µs (53.9% faster)** |
| `map → filter → first, lazy` | 0.64819 µs | — | — |
| `map → filter → reduce` | 31.513 µs | 35.432 µs | **19.525 µs (61.4% faster)** |
| `map → filter → reduce, lazy` | 90.990 µs | — | — |
| `map → filter → take(10)` | 27.544 µs | 31.164 µs | **17.070 µs (61.4% faster)** |
| `map → filter → take(10), lazy` | 2.281 µs | — | — |
| `map.call` | 10.630 µs | **9.749 µs (9.0% faster)** | — |
| `map.deep` | 133.422 µs | — | — |
| `map.entries` | 0.20906 µs | **0.09116 µs (129.3% faster)** | — |
| `map.pool` | **5.520 µs (58.8% faster)** | 8.768 µs | — |
| `map.series` | **5.557 µs (60.4% faster)** | 8.915 µs | — |
| `match` | **0.45257 µs (1.5% faster)** | — | 0.45941 µs |
| `maxBy` | 24.531 µs | 17.567 µs | **5.936 µs (195.9% faster)** |
| `memoize` | 0.01799 µs | — | — |
| `mergeWith` | 0.61092 µs | — | — |
| `minBy` | 7.209 µs | — | **5.746 µs (25.5% faster)** |
| `noop` | 0.00383 µs | **0.00377 µs (1.6% faster)** | — |
| `not` / `complement` | 0.03124 µs | 0.04373 µs | **0.02087 µs (49.7% faster)** |
| `objOf` | **0.00713 µs (0.5% faster)** | — | 0.00717 µs |
| `omit` | 0.57968 µs | 0.20395 µs | **0.04970 µs (310.4% faster)** |
| `or` / `anyPass` | 0.04177 µs | 0.05299 µs | **0.02333 µs (79.1% faster)** |
| `partition` | 7.191 µs | — | **3.023 µs (137.9% faster)** |
| `pick` | 0.06430 µs | 0.10366 µs | **0.06025 µs (6.7% faster)** |
| `pipe` | **0.02729 µs (32.5% faster)** | 0.03617 µs | 0.08299 µs |
| `pluck` | 17.937 µs | 12.229 µs | **8.048 µs (52.0% faster)** |
| `pluck.deep` | 38.948 µs | — | — |
| `prepend` | 3.068 µs | 3.141 µs | **0.51207 µs (499.1% faster)** |
| `reduce` | 9.197 µs | 8.116 µs | **4.463 µs (81.8% faster)** |
| `reduceRight` | 2.825 µs | — | — |
| `replace` | **0.03394 µs (0.1% faster)** | — | 0.03398 µs |
| `replaceAll` | 0.45388 µs | — | **0.36395 µs (24.7% faster)** |
| `scan` | 37.531 µs | — | — |
| `set` / `modifyPath` | **0.04532 µs (21.0% faster)** | 0.05485 µs | 0.24275 µs |
| `size` | 0.01309 µs | **0.00740 µs (76.8% faster)** | — |
| `slice` | 0.03803 µs | — | — |
| `some` / `any` | 5.385 µs | 7.590 µs | **0.64465 µs (735.3% faster)** |
| `sortBy` | **27.797 µs (231.4% faster)** | — | 92.120 µs |
| `sortKeys` | 30.540 µs | — | — |
| `sortKeys.deep` | 144.750 µs | — | — |
| `sortKeys.with` | 28.159 µs | — | — |
| `split` | 0.81275 µs | — | **0.80543 µs (0.9% faster)** |
| `startsWith` | 0.01069 µs | — | — |
| `switchCase` / `switcher` | 0.03820 µs | 0.04416 µs | **0.03104 µs (23.1% faster)** |
| `take` | **0.15770 µs (329.6% faster)** | — | 0.67746 µs |
| `tap` | 0.01316 µs | 0.02047 µs | **0.00373 µs (252.8% faster)** |
| `tap.if` | 0.04649 µs | **0.04454 µs (4.4% faster)** | — |
| `toLowerCase` | 0.07970 µs | — | — |
| `toUpperCase` | 0.08885 µs | — | — |
| `trace` | **0.02222 µs (2.3% faster)** | 0.02274 µs | — |
| `Transducer.filter` | 46.281 µs | **20.310 µs (127.9% faster)** | — |
| `Transducer.flatMap` | 41.115 µs | **12.831 µs (220.4% faster)** | — |
| `Transducer.forEach` | 27.634 µs | **8.270 µs (234.2% faster)** | — |
| `Transducer.map` | 34.304 µs | **12.687 µs (170.4% faster)** | — |
| `Transducer.passthrough` | **4.779 µs (0.4% faster)** | 4.800 µs | — |
| `Transducer.tryCatch` | 51.203 µs | **14.141 µs (262.1% faster)** | — |
| `transform` | 49.911 µs | **20.227 µs (146.8% faster)** | — |
| `trim` | 0.01111 µs | — | — |
| `tryCatch` | 0.01692 µs | 0.02142 µs | **0.00388 µs (335.7% faster)** |
| `unionWith` | 4257.125 µs | 2565.083 µs | **1596.917 µs (60.6% faster)** |
| `uniq` | 12.184 µs | **12.038 µs (1.2% faster)** | 49.219 µs |
| `uniqBy` | **33.643 µs (54.2% faster)** | — | 51.875 µs |
| `unless` | 0.02794 µs | 0.00886 µs | **0.00832 µs (6.5% faster)** |
| `values` | 0.01606 µs | **0.01546 µs (3.9% faster)** | — |
| `values.deep` | 30.779 µs | — | — |
| `when` | 0.02976 µs | 0.00912 µs | **0.00887 µs (2.8% faster)** |

### Async

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | **0.21768 µs (2.4% faster)** | 0.22289 µs | — |
| `all.series` | **0.29188 µs (33.0% faster)** | 0.38825 µs | — |
| `and` | **0.16389 µs (23.0% faster)** | 0.20154 µs | — |
| `applyTo` | 0.04423 µs | — | — |
| `assign` | **0.11292 µs (260.1% faster)** | 0.40665 µs | — |
| `compose` | 0.10595 µs | **0.10218 µs (3.7% faster)** | — |
| `countBy` | 114.349 µs | — | — |
| `differenceWith` | **65.870 µs (1687.9% faster)** | 1177.708 µs | — |
| `eq` | **0.23738 µs (1.5% faster)** | 0.24100 µs | — |
| `every` | **26.876 µs (103.7% faster)** | 54.734 µs | — |
| `filter` / `filterAsync` | 65.932 µs | **44.912 µs (20.8% faster)** | 54.260 µs |
| `filter.deep` | 152.641 µs | — | — |
| `filterOut` | **63.969 µs (38.4% faster)** | 88.516 µs | — |
| `filterOut.deep` | 181.932 µs | — | — |
| `find` | **27.969 µs (8.2% faster)** | 30.263 µs | — |
| `findIndex` | **27.113 µs (11.9% faster)** | 30.344 µs | — |
| `flatMap` | **67.844 µs (8.4% faster)** | 73.568 µs | — |
| `forEach` | **42.266 µs (22.8% faster)** | 51.885 µs | — |
| `forEach.series` | 40.835 µs | **31.484 µs (29.7% faster)** | — |
| `groupBy` | **42.907 µs (101.9% faster)** | 86.625 µs | — |
| `gt` | 0.23815 µs | **0.23532 µs (1.2% faster)** | — |
| `gte` | 0.23813 µs | **0.23742 µs (0.3% faster)** | — |
| `indexBy` | 121.703 µs | — | — |
| `intersectionWith` | 88.047 µs | — | — |
| `lt` | **0.23755 µs (1.4% faster)** | 0.24095 µs | — |
| `lte` | 0.24698 µs | **0.23685 µs (4.3% faster)** | — |
| `map` / `mapParallelAsync` | **41.464 µs (0.5% faster)** | 47.889 µs | 41.670 µs |
| `map → filter → reduce` | 63.604 µs | 72.203 µs | **59.844 µs (6.3% faster)** |
| `map.call` | **41.980 µs (13.3% faster)** | 47.559 µs | — |
| `map.deep` | 139.406 µs | — | — |
| `map.entries` | **0.51864 µs (127.1% faster)** | 1.178 µs | — |
| `map.pool` / `mapParallelAsync` | **42.393 µs (37.9% faster)** | 159.615 µs | 58.453 µs |
| `map.series` / `mapAsync` | 40.887 µs | **33.885 µs (20.7% faster)** | 44.042 µs |
| `maxBy` | 93.229 µs | — | — |
| `memoize` | 0.04267 µs | — | — |
| `minBy` | 91.172 µs | — | — |
| `not` | 0.09256 µs | **0.09085 µs (1.9% faster)** | — |
| `or` | **0.16716 µs (20.2% faster)** | 0.20095 µs | — |
| `partition` | 50.411 µs | — | — |
| `pipe` / `pipeAsync` | 0.14251 µs | **0.12673 µs (12.4% faster)** | 0.31756 µs |
| `reduce` | 48.312 µs | **48.178 µs (0.3% faster)** | — |
| `reduceRight` | 32.053 µs | — | — |
| `reject` | 0.36061 µs | — | — |
| `scan` | 87.068 µs | — | — |
| `set` | **0.12907 µs (12.9% faster)** | 0.14578 µs | — |
| `some` | **43.397 µs (40609.2% faster)** | 17666.625 µs | — |
| `sortBy` | 121.724 µs | — | — |
| `switchCase` | **0.13912 µs (8.8% faster)** | 0.15140 µs | — |
| `tap` | **0.08154 µs (0.7% faster)** | 0.08209 µs | — |
| `tap.if` | **0.17132 µs (15.2% faster)** | 0.19733 µs | — |
| `Transducer.filter` | 110.339 µs | **105.802 µs (4.3% faster)** | — |
| `Transducer.flatMap` | 118.938 µs | **106.427 µs (11.8% faster)** | — |
| `Transducer.forEach` | 91.453 µs | **72.432 µs (26.3% faster)** | — |
| `Transducer.map` | **90.818 µs (68.2% faster)** | 152.760 µs | — |
| `Transducer.passthrough` | **48.084 µs (0.5% faster)** | 48.310 µs | — |
| `Transducer.tryCatch` | **123.833 µs (39.9% faster)** | 173.250 µs | — |
| `transform` | 116.578 µs | **100.781 µs (15.7% faster)** | — |
| `tryCatch` | 0.08965 µs | **0.08095 µs (10.8% faster)** | — |
| `unionWith` | **144.505 µs (4.3% faster)** | 150.766 µs | — |
| `uniqBy` | 126.276 µs | — | — |
| `unless` | 0.09618 µs | **0.08270 µs (16.3% faster)** | — |
| `when` | 0.09970 µs | **0.08603 µs (15.9% faster)** | — |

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
| `all` | 4.152 kB / 1.831 kB | **3.184 kB (23.3% smaller)** / **1.134 kB (38.1% smaller)** | — |
| `all.series` | 4.152 kB / 1.831 kB | **3.184 kB (23.3% smaller)** / **1.134 kB (38.1% smaller)** | — |
| `and` / `allPass` | 0.644 kB / 0.365 kB | 1.660 kB / 0.599 kB | **0.148 kB (77.0% smaller)** / **0.144 kB (60.5% smaller)** |
| `and` | **0.644 kB (61.2% smaller)** / **0.365 kB (39.1% smaller)** | 1.660 kB / 0.599 kB | — |
| `append` | 0.463 kB / 0.257 kB | 0.310 kB / 0.222 kB | **0.156 kB (49.7% smaller)** / **0.145 kB (34.7% smaller)** |
| `applyTo` | 0.039 kB / 0.059 kB | — | — |
| `assign` | 4.317 kB / 1.897 kB | **0.816 kB (81.1% smaller)** / **0.400 kB (78.9% smaller)** | — |
| `at` | 0.037 kB / 0.057 kB | — | — |
| `callProp` | **0.053 kB (28.4% smaller)** / **0.069 kB (24.2% smaller)** | 0.074 kB / 0.091 kB | — |
| `compose` | **0.477 kB (34.3% smaller)** / **0.267 kB (28.6% smaller)** | 0.726 kB / 0.374 kB | — |
| `countBy` | 2.167 kB / 1.025 kB | — | **0.152 kB (93.0% smaller)** / **0.145 kB (85.9% smaller)** |
| `defaultsDeep` | **0.431 kB (48.6% smaller)** / **0.276 kB (34.8% smaller)** | 0.839 kB / 0.423 kB | — |
| `differenceWith` | 4.497 kB / 1.973 kB | **1.384 kB (69.2% smaller)** / **0.618 kB (68.7% smaller)** | — |
| `drop` | 0.776 kB / 0.455 kB | — | **0.100 kB (87.1% smaller)** / **0.113 kB (75.2% smaller)** |
| `endsWith` | 0.055 kB / 0.065 kB | — | — |
| `eq` / `equals` | **0.375 kB (78.8% smaller)** / **0.257 kB (58.3% smaller)** | 1.771 kB / 0.616 kB | 1.948 kB / 0.886 kB |
| `eq` | **0.375 kB (78.8% smaller)** / **0.257 kB (58.3% smaller)** | 1.771 kB / 0.616 kB | — |
| `every` / `all` | 1.623 kB / 0.792 kB | 1.563 kB / 0.695 kB | **0.141 kB (91.0% smaller)** / **0.140 kB (79.9% smaller)** |
| `every` | 1.623 kB / 0.792 kB | **1.563 kB (3.7% smaller)** / **0.695 kB (12.2% smaller)** | — |
| `filter` | 3.135 kB / 1.453 kB | 3.189 kB / 1.224 kB | **0.208 kB (93.4% smaller)** / **0.190 kB (84.5% smaller)** |
| `filter` / `filterAsync` | 3.135 kB / 1.453 kB | 3.189 kB / 1.224 kB | **0.166 kB (94.7% smaller)** / **0.158 kB (87.1% smaller)** |
| `filter.deep` | 3.135 kB / 1.453 kB | — | — |
| `filterOut` / `reject` | 3.487 kB / 1.588 kB | 3.679 kB / 1.378 kB | **0.247 kB (92.9% smaller)** / **0.206 kB (85.1% smaller)** |
| `filterOut` | **3.487 kB (5.2% smaller)** / 1.588 kB | 3.679 kB / **1.378 kB (13.2% smaller)** | — |
| `filterOut.deep` | 3.487 kB / 1.588 kB | — | — |
| `find` | 1.586 kB / 0.751 kB | 1.329 kB / 0.505 kB | **0.148 kB (88.9% smaller)** / **0.144 kB (71.5% smaller)** |
| `findIndex` | 1.526 kB / 0.743 kB | 0.614 kB / 0.307 kB | **0.151 kB (75.4% smaller)** / **0.147 kB (52.1% smaller)** |
| `first` / `head` | 0.527 kB / 0.321 kB | **0.040 kB (64.6% smaller)** / **0.060 kB (51.6% smaller)** | 0.113 kB / 0.124 kB |
| `flatMap` | 3.942 kB / 1.782 kB | 7.111 kB / 2.202 kB | **0.109 kB (97.2% smaller)** / **0.122 kB (93.2% smaller)** |
| `flatten` | 0.751 kB / 0.438 kB | 7.217 kB / 2.236 kB | **0.167 kB (77.8% smaller)** / **0.156 kB (64.4% smaller)** |
| `forEach` | **2.156 kB (4.5% smaller)** / 1.007 kB | 2.257 kB / **0.779 kB (22.6% smaller)** | — |
| `forEach.series` | **2.156 kB (4.5% smaller)** / 1.007 kB | 2.257 kB / **0.779 kB (22.6% smaller)** | — |
| `get` / `path` | 0.393 kB / 0.278 kB | 1.144 kB / 0.566 kB | **0.299 kB (23.9% smaller)** / **0.226 kB (18.7% smaller)** |
| `groupBy` | 2.136 kB / 0.988 kB | 3.228 kB / 1.069 kB | **0.237 kB (88.9% smaller)** / **0.184 kB (81.4% smaller)** |
| `gt` | **0.308 kB (82.5% smaller)** / **0.225 kB (63.4% smaller)** | 1.755 kB / 0.614 kB | — |
| `gte` | **0.310 kB (82.4% smaller)** / **0.226 kB (63.3% smaller)** | 1.757 kB / 0.616 kB | — |
| `has` | **0.102 kB (37.4% smaller)** / **0.112 kB (22.2% smaller)** | 0.163 kB / 0.144 kB | — |
| `identity` | **0.034 kB (10.5% smaller)** / **0.054 kB (6.9% smaller)** | 0.038 kB / 0.058 kB | — |
| `includes` | 0.922 kB / 0.481 kB | **0.250 kB (72.9% smaller)** / **0.185 kB (61.5% smaller)** | 2.081 kB / 0.928 kB |
| `indexBy` | 2.051 kB / 0.968 kB | — | **0.173 kB (91.6% smaller)** / **0.163 kB (83.2% smaller)** |
| `intersectionWith` | 2.101 kB / 0.979 kB | — | **0.290 kB (86.2% smaller)** / **0.215 kB (78.0% smaller)** |
| `isDeepEqual` / `equals` | **0.467 kB (68.6% smaller)** / **0.285 kB (54.6% smaller)** | 1.488 kB / 0.628 kB | 1.948 kB / 0.886 kB |
| `isEmpty` | 0.678 kB / 0.350 kB | **0.226 kB (66.7% smaller)** / **0.171 kB (51.1% smaller)** | — |
| `isFunction` | **0.055 kB (6.8% smaller)** / **0.070 kB (5.4% smaller)** | 0.059 kB / 0.074 kB | — |
| `isIn` / `includes` | 0.938 kB / 0.489 kB | **0.578 kB (38.4% smaller)** / **0.325 kB (33.5% smaller)** | 2.081 kB / 0.928 kB |
| `isObject` | **0.098 kB (8.4% smaller)** / **0.104 kB (9.6% smaller)** | 0.107 kB / 0.115 kB | — |
| `isPlainObject` | 0.145 kB / 0.118 kB | — | — |
| `isString` | **0.072 kB (30.8% smaller)** / **0.082 kB (26.8% smaller)** | 0.104 kB / 0.112 kB | — |
| `join` | **0.041 kB (55.9% smaller)** / **0.059 kB (43.8% smaller)** | — | 0.093 kB / 0.105 kB |
| `keys` | **0.102 kB (tie)** / **0.110 kB (1.8% smaller)** | **0.102 kB (tie)** / 0.112 kB | — |
| `last` | 0.432 kB / 0.243 kB | **0.107 kB (18.3% smaller)** / **0.118 kB (10.6% smaller)** | 0.131 kB / 0.132 kB |
| `lazy` | 0.474 kB / 0.301 kB | — | — |
| `lt` | **0.308 kB (82.5% smaller)** / **0.225 kB (63.5% smaller)** | 1.755 kB / 0.616 kB | — |
| `lte` | **0.310 kB (82.4% smaller)** / **0.226 kB (63.4% smaller)** | 1.757 kB / 0.617 kB | — |
| `map` | 3.364 kB / 1.570 kB | 9.117 kB / 2.727 kB | **0.176 kB (94.8% smaller)** / **0.154 kB (90.2% smaller)** |
| `map` / `mapParallelAsync` | 3.364 kB / 1.570 kB | 9.117 kB / 2.727 kB | **0.263 kB (92.2% smaller)** / **0.213 kB (86.4% smaller)** |
| `map.call` | **3.364 kB (63.1% smaller)** / **1.570 kB (42.4% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.deep` | 3.364 kB / 1.570 kB | — | — |
| `map.entries` | **3.364 kB (63.1% smaller)** / **1.570 kB (42.4% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.pool` | **3.364 kB (63.1% smaller)** / **1.570 kB (42.4% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.pool` / `mapParallelAsync` | 3.364 kB / 1.570 kB | 9.117 kB / 2.727 kB | **0.263 kB (92.2% smaller)** / **0.213 kB (86.4% smaller)** |
| `map.series` | **3.364 kB (63.1% smaller)** / **1.570 kB (42.4% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.series` / `mapAsync` | 3.364 kB / 1.570 kB | 9.117 kB / 2.727 kB | **0.155 kB (95.4% smaller)** / **0.150 kB (90.4% smaller)** |
| `match` | **0.043 kB (65.3% smaller)** / **0.060 kB (53.1% smaller)** | — | 0.124 kB / 0.128 kB |
| `maxBy` | 1.802 kB / 0.887 kB | 1.302 kB / 0.631 kB | **0.100 kB (92.3% smaller)** / **0.114 kB (81.9% smaller)** |
| `memoize` | 0.439 kB / 0.302 kB | — | — |
| `mergeWith` | 2.447 kB / 1.109 kB | — | — |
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
| `pluck` | 4.078 kB / 1.868 kB | 9.913 kB / 3.051 kB | **0.148 kB (96.4% smaller)** / **0.147 kB (92.1% smaller)** |
| `pluck.deep` | 4.078 kB / 1.868 kB | — | — |
| `prepend` | 0.468 kB / 0.260 kB | 0.311 kB / 0.221 kB | **0.100 kB (67.8% smaller)** / **0.114 kB (48.4% smaller)** |
| `reduce` | 1.419 kB / 0.695 kB | 2.988 kB / 0.966 kB | **0.238 kB (83.2% smaller)** / **0.202 kB (70.9% smaller)** |
| `reduceRight` | 1.244 kB / 0.587 kB | — | — |
| `reject` | 0.048 kB / 0.064 kB | — | — |
| `replace` | **0.053 kB (48.5% smaller)** / **0.064 kB (41.3% smaller)** | — | 0.103 kB / 0.109 kB |
| `replaceAll` | **0.059 kB (58.7% smaller)** / **0.067 kB (51.1% smaller)** | — | 0.143 kB / 0.137 kB |
| `scan` | 1.573 kB / 0.763 kB | — | — |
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
| `take` | 0.774 kB / 0.454 kB | — | **0.271 kB (65.0% smaller)** / **0.222 kB (51.1% smaller)** |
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
| `unionWith` | 1.938 kB / 0.901 kB | 2.098 kB / 0.829 kB | **0.149 kB (92.3% smaller)** / **0.146 kB (82.4% smaller)** |
| `uniq` | **0.044 kB (65.4% smaller)** / **0.064 kB (51.1% smaller)** | 0.127 kB / 0.131 kB | 2.411 kB / 1.057 kB |
| `uniqBy` | **2.109 kB (12.4% smaller)** / **1.001 kB (5.0% smaller)** | — | 2.407 kB / 1.054 kB |
| `unless` | 0.281 kB / 0.206 kB | 0.442 kB / 0.228 kB | **0.099 kB (64.8% smaller)** / **0.111 kB (46.1% smaller)** |
| `values` | 0.500 kB / 0.323 kB | **0.110 kB (78.0% smaller)** / **0.114 kB (64.7% smaller)** | — |
| `values.deep` | 0.500 kB / 0.323 kB | — | — |
| `when` | 0.279 kB / 0.202 kB | 0.440 kB / 0.227 kB | **0.097 kB (65.2% smaller)** / **0.109 kB (46.0% smaller)** |
