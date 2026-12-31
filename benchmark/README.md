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
| Sync wins across comparable workloads | 41 | 20 | 29 |
| Sync wins across 39 three-way comparisons | 12 | 5 | 22 |
| Async workloads | 63 | 46 | 6 |
| Async wins across comparable workloads | 36 | 9 | 1 |
| Async wins across 6 three-way comparisons | 3 | 2 | 1 |
| Shared imports, min / gzip | 15.811 kB / 5.758 kB | 64.649 kB / 14.538 kB | **8.213 kB (48.1% smaller)** / **2.898 kB (49.7% smaller)** |

## Runtime

Median microseconds per call. Bold percentages compare the winner with the runner-up using unrounded measurements. Faster means more calls per second. Ties and single-library results earn no wins. Small gaps can change between runs. A dash means no comparable direct API was measured. The second name after a slash identifies Rambda’s equivalent. Counts give each operation equal weight.

### Sync

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 0.03214 µs | **0.02761 µs (16.4% faster)** | — |
| `all.series` | **0.02538 µs (42.7% faster)** | 0.03622 µs | — |
| `and` / `allPass` | 0.02183 µs | 0.02208 µs | **0.01192 µs (83.2% faster)** |
| `append` | **0.40545 µs (96.1% faster)** | 0.79493 µs | 0.79610 µs |
| `applyTo` | 0.00393 µs | — | — |
| `assign` | **0.03094 µs (24.1% faster)** | 0.03841 µs | — |
| `at` | 0.00410 µs | — | — |
| `callProp` | 0.01631 µs | **0.01623 µs (0.5% faster)** | — |
| `compose` | 0.00969 µs | **0.00741 µs (30.8% faster)** | — |
| `countBy` | **7.856 µs (173.3% faster)** | — | 21.472 µs |
| `defaultsDeep` | 0.09502 µs | **0.05286 µs (79.8% faster)** | — |
| `differenceWith` | **381.750 µs (7.0% faster)** | 408.459 µs | — |
| `drop` | 0.12843 µs | — | **0.11919 µs (7.7% faster)** |
| `endsWith` | 0.01666 µs | — | — |
| `eq` / `equals` | **0.01094 µs (22.3% faster)** | 0.01338 µs | 0.06960 µs |
| `every` / `all` | 0.48495 µs | 0.61890 µs | **0.48485 µs (<0.1% faster)** |
| `filter` | 1.495 µs | 1.707 µs | **1.482 µs (0.9% faster)** |
| `filter.deep` | 63.255 µs | — | — |
| `filterOut` / `reject` | 5.689 µs | 11.583 µs | **2.112 µs (169.3% faster)** |
| `filterOut.deep` | 46.975 µs | — | — |
| `find` | 0.49048 µs | 0.75334 µs | **0.48824 µs (0.5% faster)** |
| `findIndex` | **0.48828 µs (30.4% faster)** | 0.75350 µs | 0.63685 µs |
| `first` / `head` | 0.00563 µs | 0.00420 µs | **0.00418 µs (0.4% faster)** |
| `flatMap` | **16.889 µs (8.1% faster)** | 18.250 µs | 22.362 µs |
| `flatten` | 7.887 µs | **7.743 µs (1.9% faster)** | 15.210 µs |
| `forEach` | **0.30687 µs (60.0% faster)** | 0.49112 µs | — |
| `forEach.series` | **0.29900 µs (60.3% faster)** | 0.47916 µs | — |
| `get` / `path` | **0.01803 µs (18.2% faster)** | 0.02132 µs | 0.10385 µs |
| `groupBy` | **9.558 µs (1.0% faster)** | 9.656 µs | 15.172 µs |
| `gt` | **0.01249 µs (80.4% faster)** | 0.02253 µs | — |
| `gte` | **0.01256 µs (78.4% faster)** | 0.02240 µs | — |
| `has` | 0.00973 µs | **0.00408 µs (138.2% faster)** | — |
| `identity` | 0.00378 µs | **0.00376 µs (0.7% faster)** | — |
| `includes` | 0.47937 µs | **0.47888 µs (0.1% faster)** | 66.698 µs |
| `indexBy` | 35.049 µs | — | **16.857 µs (107.9% faster)** |
| `intersectionWith` | 305.500 µs | — | **292.875 µs (4.3% faster)** |
| `isDeepEqual` / `equals` | 0.17872 µs | **0.10623 µs (68.2% faster)** | 0.24530 µs |
| `isEmpty` | 0.02062 µs | **0.00772 µs (167.0% faster)** | — |
| `isFunction` | **0.00396 µs (0.3% faster)** | 0.00397 µs | — |
| `isIn` / `includes` | 0.48814 µs | **0.48642 µs (0.4% faster)** | 60.154 µs |
| `isObject` | **0.00442 µs (13.1% faster)** | 0.00499 µs | — |
| `isPlainObject` | 0.01395 µs | — | — |
| `isString` | 0.00401 µs | **0.00397 µs (1.1% faster)** | — |
| `join` | **11.281 µs (0.3% faster)** | — | 11.318 µs |
| `keys` | 0.01183 µs | **0.01076 µs (9.9% faster)** | — |
| `last` | 0.00577 µs | **0.00421 µs (0.2% faster)** | 0.00422 µs |
| `lazy` | 22.939 µs | — | — |
| `lt` | **0.01258 µs (80.1% faster)** | 0.02266 µs | — |
| `lte` | **0.01272 µs (77.6% faster)** | 0.02259 µs | — |
| `map` | 5.225 µs | 9.108 µs | **1.045 µs (400.1% faster)** |
| `map → filter → first` | 7.723 µs | 16.208 µs | **7.204 µs (7.2% faster)** |
| `map → filter → first, lazy` | 0.67879 µs | — | — |
| `map → filter → reduce` | 9.553 µs | 18.939 µs | **9.443 µs (1.2% faster)** |
| `map → filter → reduce, lazy` | 66.141 µs | — | — |
| `map → filter → take(10)` | 7.429 µs | 16.109 µs | **7.102 µs (4.6% faster)** |
| `map → filter → take(10), lazy` | 1.700 µs | — | — |
| `map.call` | **6.275 µs (51.9% faster)** | 9.531 µs | — |
| `map.deep` | 69.974 µs | — | — |
| `map.entries` | 0.17150 µs | **0.04425 µs (287.6% faster)** | — |
| `map.pool` | **1.091 µs (458.5% faster)** | 6.091 µs | — |
| `map.series` | **1.088 µs (462.5% faster)** | 6.120 µs | — |
| `match` | 0.52708 µs | — | **0.52471 µs (0.5% faster)** |
| `maxBy` | **1.363 µs (328.3% faster)** | 17.057 µs | 5.840 µs |
| `memoize` | 0.01100 µs | — | — |
| `mergeWith` | 0.61532 µs | — | — |
| `minBy` | **2.688 µs (112.3% faster)** | — | 5.704 µs |
| `noop` | 0.00378 µs | **0.00378 µs (<0.1% faster)** | — |
| `not` / `complement` | 0.01335 µs | 0.01827 µs | **0.00659 µs (102.7% faster)** |
| `objOf` | **0.00714 µs (0.7% faster)** | — | 0.00719 µs |
| `omit` | 0.06902 µs | 0.19654 µs | **0.04426 µs (55.9% faster)** |
| `or` / `anyPass` | 0.02200 µs | 0.03279 µs | **0.01357 µs (62.1% faster)** |
| `partition` | **2.691 µs (5.5% faster)** | — | 2.837 µs |
| `pick` | 0.05947 µs | 0.08720 µs | **0.05088 µs (16.9% faster)** |
| `pipe` | **0.02519 µs (15.7% faster)** | 0.02914 µs | 0.07624 µs |
| `pluck` | 17.982 µs | 12.059 µs | **11.926 µs (1.1% faster)** |
| `pluck.deep` | 38.787 µs | — | — |
| `prepend` | 0.52188 µs | 3.061 µs | **0.50526 µs (3.3% faster)** |
| `reduce` | 7.982 µs | 5.078 µs | **4.433 µs (14.5% faster)** |
| `reduceRight` | 0.68978 µs | — | — |
| `replace` | 0.03733 µs | — | **0.03612 µs (3.4% faster)** |
| `replaceAll` | 0.52350 µs | — | **0.39985 µs (30.9% faster)** |
| `scan` | 20.053 µs | — | — |
| `set` / `modifyPath` | **0.04096 µs (8.5% faster)** | 0.04442 µs | 0.17468 µs |
| `size` | 0.01305 µs | **0.00742 µs (75.8% faster)** | — |
| `slice` | 0.03762 µs | — | — |
| `some` / `any` | 0.61092 µs | 5.056 µs | **0.49208 µs (24.2% faster)** |
| `sortBy` | **33.708 µs (173.7% faster)** | — | 92.261 µs |
| `sortKeys` | 16.477 µs | — | — |
| `sortKeys.deep` | 80.880 µs | — | — |
| `sortKeys.with` | 14.965 µs | — | — |
| `split` | 0.80575 µs | — | **0.80492 µs (0.1% faster)** |
| `startsWith` | 0.01125 µs | — | — |
| `switchCase` / `switcher` | **0.02650 µs (1.8% faster)** | 0.02698 µs | 0.02905 µs |
| `take` | **0.15848 µs (286.4% faster)** | — | 0.61241 µs |
| `tap` | 0.00886 µs | 0.01513 µs | **0.00374 µs (136.7% faster)** |
| `tap.if` | **0.02163 µs (17.6% faster)** | 0.02543 µs | — |
| `toLowerCase` | 0.07953 µs | — | — |
| `toUpperCase` | 0.09009 µs | — | — |
| `trace` | **0.01688 µs (14.6% faster)** | 0.01935 µs | — |
| `Transducer.filter` | **14.662 µs (1.9% faster)** | 14.938 µs | — |
| `Transducer.flatMap` | **5.635 µs (16.8% faster)** | 6.579 µs | — |
| `Transducer.forEach` | **5.241 µs (5.0% faster)** | 5.502 µs | — |
| `Transducer.map` | **4.609 µs (2.7% faster)** | 4.735 µs | — |
| `Transducer.passthrough` | 4.306 µs | **4.305 µs (<0.1% faster)** | — |
| `Transducer.tryCatch` | **4.435 µs (4.3% faster)** | 4.624 µs | — |
| `transform` | 13.639 µs | **13.026 µs (4.7% faster)** | — |
| `trim` | 0.01293 µs | — | — |
| `tryCatch` | 0.01443 µs | 0.01707 µs | **0.00388 µs (272.1% faster)** |
| `unionWith` | **739.833 µs (12.9% faster)** | 835.000 µs | 1589.791 µs |
| `uniq` | **12.292 µs (0.2% faster)** | 12.315 µs | 45.771 µs |
| `uniqBy` | **26.508 µs (81.0% faster)** | — | 47.984 µs |
| `unless` | 0.01610 µs | 0.00871 µs | **0.00823 µs (5.9% faster)** |
| `values` | 0.01598 µs | **0.01538 µs (3.9% faster)** | — |
| `values.deep` | 30.735 µs | — | — |
| `when` | 0.01683 µs | 0.00907 µs | **0.00884 µs (2.5% faster)** |

### Async

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | **0.20407 µs (2.0% faster)** | 0.20815 µs | — |
| `all.series` | **0.24921 µs (23.0% faster)** | 0.30651 µs | — |
| `and` | **0.12983 µs (28.2% faster)** | 0.16650 µs | — |
| `applyTo` | 0.03266 µs | — | — |
| `assign` | **0.09797 µs (324.6% faster)** | 0.41601 µs | — |
| `compose` | 0.09342 µs | **0.09132 µs (2.3% faster)** | — |
| `countBy` | 98.375 µs | — | — |
| `differenceWith` | **45.469 µs (2503.4% faster)** | 1183.750 µs | — |
| `eq` | **0.22562 µs (5.6% faster)** | 0.23821 µs | — |
| `every` | **27.611 µs (103.8% faster)** | 56.281 µs | — |
| `filter` / `filterAsync` | 45.980 µs | **36.651 µs (10.8% faster)** | 40.609 µs |
| `filter.deep` | 80.505 µs | — | — |
| `filterOut` | **45.682 µs (45.9% faster)** | 66.630 µs | — |
| `filterOut.deep` | 69.437 µs | — | — |
| `find` | **27.740 µs (3.0% faster)** | 28.570 µs | — |
| `findIndex` | **27.106 µs (3.8% faster)** | 28.124 µs | — |
| `flatMap` | **64.037 µs (14.8% faster)** | 73.500 µs | — |
| `forEach` | 53.505 µs | **45.651 µs (17.2% faster)** | — |
| `forEach.series` | **26.448 µs (6.1% faster)** | 28.068 µs | — |
| `groupBy` | **55.078 µs (55.5% faster)** | 85.620 µs | — |
| `gt` | **0.22409 µs (3.0% faster)** | 0.23071 µs | — |
| `gte` | **0.22457 µs (2.3% faster)** | 0.22968 µs | — |
| `indexBy` | 112.167 µs | — | — |
| `intersectionWith` | 54.677 µs | — | — |
| `lazyAsync` | 165.500 µs | — | — |
| `lt` | **0.22099 µs (4.2% faster)** | 0.23032 µs | — |
| `lte` | **0.21864 µs (5.7% faster)** | 0.23110 µs | — |
| `map` / `mapParallelAsync` | **40.844 µs (0.2% faster)** | 40.937 µs | 41.316 µs |
| `map → filter → reduce` | 46.771 µs | 50.667 µs | **44.703 µs (4.6% faster)** |
| `map.call` | 41.651 µs | **41.212 µs (1.1% faster)** | — |
| `map.deep` | 73.828 µs | — | — |
| `map.entries` | **0.48210 µs (141.5% faster)** | 1.164 µs | — |
| `map.pool` / `mapParallelAsync` | **37.826 µs (47.1% faster)** | 151.297 µs | 55.630 µs |
| `map.series` / `mapAsync` | 37.027 µs | **34.057 µs (8.7% faster)** | 41.729 µs |
| `maxBy` | 75.761 µs | — | — |
| `memoize` | 0.03608 µs | — | — |
| `minBy` | 75.568 µs | — | — |
| `not` | **0.06087 µs (14.9% faster)** | 0.06996 µs | — |
| `or` | **0.12937 µs (44.9% faster)** | 0.18743 µs | — |
| `partition` | 52.885 µs | — | — |
| `pipe` / `pipeAsync` | **0.10531 µs (1.6% faster)** | 0.10696 µs | 0.28538 µs |
| `reduce` | 38.672 µs | **31.925 µs (21.1% faster)** | — |
| `reduceRight` | 29.588 µs | — | — |
| `reject` | 0.35922 µs | — | — |
| `scan` | 57.620 µs | — | — |
| `set` | **0.11518 µs (16.6% faster)** | 0.13425 µs | — |
| `some` | **31.242 µs (55271.5% faster)** | 17298.917 µs | — |
| `sortBy` | 120.261 µs | — | — |
| `switchCase` | **0.10205 µs (35.1% faster)** | 0.13789 µs | — |
| `tap` | **0.05954 µs (21.3% faster)** | 0.07222 µs | — |
| `tap.if` | **0.13799 µs (19.4% faster)** | 0.16469 µs | — |
| `Transducer.filter` | **87.203 µs (1.2% faster)** | 88.292 µs | — |
| `Transducer.flatMap` | **64.448 µs (6.8% faster)** | 68.823 µs | — |
| `Transducer.forEach` | 61.807 µs | **56.099 µs (10.2% faster)** | — |
| `Transducer.map` | **61.500 µs (110.5% faster)** | 129.443 µs | — |
| `Transducer.passthrough` | **41.173 µs (0.8% faster)** | 41.520 µs | — |
| `Transducer.tryCatch` | **81.698 µs (92.4% faster)** | 157.198 µs | — |
| `transform` | **87.302 µs (0.1% faster)** | 87.375 µs | — |
| `tryCatch` | **0.06372 µs (8.9% faster)** | 0.06940 µs | — |
| `unionWith` | **97.979 µs (58.8% faster)** | 155.625 µs | — |
| `uniqBy` | 108.672 µs | — | — |
| `unless` | 0.07772 µs | **0.06879 µs (13.0% faster)** | — |
| `when` | 0.07843 µs | **0.06631 µs (18.3% faster)** | — |

## Method

- The runner checks every Riocuru function, attached method and Transducer member against its workload inventory. It checks outputs and unchanged inputs twice before timing to catch stateful functions. For indexBy, countBy and groupBy it compares Map and object entries outside the timer.
- Sync and async cases run in separate Node processes, five of each, one after the other. V8 no longer inlines a callback once a function has received several ones, sync or async, and each call then costs about 4 ns more. Riocuru and Rubico take both in the same function, whereas Rambda has separate ones: in one process, Rambda alone would avoid this cost. An application with several callbacks for one function pays this cost with every library.
- The five processes rotate implementation order. Each calibrates batch counts, warms up for three rounds and reports the median of seven rounds. The table takes the median of the five process medians, as some processes are slower as a whole.
- Async cases await each call, including rejection handling for reject. Callbacks return promises without network or timer delays. Rambda mapParallelAsync uses batches of eight for map.pool and unbounded parallelism for map. Rambda mapAsync and filterAsync run serially. Trace writes to a memory sink. Memoize measures a warm cache. Sync transducers use array reduction. Async transducers await each step. The tryCatch cases measure success.
- Collection inputs generally contain 1,000 integers or records with 500 IDs, 20 groups and dense integer prices. Sync set operations use two arrays of 500 unique IDs and async ones use 40 IDs per array, both with 50% overlap in the same order. Rambda intersectionWith retains duplicates. Riocuru checks for duplicates and can reuse comparisons here.
- Text functions read a text of 700 characters, and deep ones a tree of 201 objects. Rambda replaceAll takes a list of global patterns. The lazy case reads all the items of its iterator. Only Riocuru has lazy iterators, so each lazy pipeline has a single result, to compare with the eager pipeline above it: laziness pays when the pipeline stops early, and costs time when it reads everything.
- Timings apply to these inputs. APIs can differ on other types, missing values, duplicates or promises. Functions are prebuilt where possible. Rambda minBy and maxBy compare two items, so the timer includes native reduction. Rambda 11 retains the accumulator across calls, so each reduction starts with a fresh reducer. Rambda includes takes the container first. Pipe runs eagerly in all three libraries. Rambda equals also handles scalar equality in the eq row.
- See [workloads.js](workloads.js) for exact arguments, adapters and inputs.

## Bundle size

Minified / gzipped sizes in kB (1 kB = 1,000 bytes). Each percentage shows the reduction against the next smallest bundle for that metric. esbuild 0.28.2 bundles browser ESM exports targeting esnext. Attached methods use the whole parent export. Rubico uses individual ESM builds, including extensions. The shared Rubico result uses the smaller gzip of individual builds and a combined core build with extensions. The shared bundle counts each root export once and excludes workload adapters. Individual sizes include common code and cannot be added together. Repeated imports across modes appear once. The composite pipeline has no standalone export.

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 4.325 kB / 1.886 kB | **3.184 kB (26.4% smaller)** / **1.134 kB (39.9% smaller)** | — |
| `all.series` | 4.325 kB / 1.886 kB | **3.184 kB (26.4% smaller)** / **1.134 kB (39.9% smaller)** | — |
| `and` / `allPass` | 0.644 kB / 0.365 kB | 1.660 kB / 0.599 kB | **0.148 kB (77.0% smaller)** / **0.144 kB (60.5% smaller)** |
| `and` | **0.644 kB (61.2% smaller)** / **0.365 kB (39.1% smaller)** | 1.660 kB / 0.599 kB | — |
| `append` | 0.555 kB / 0.296 kB | 0.310 kB / 0.222 kB | **0.156 kB (49.7% smaller)** / **0.145 kB (34.7% smaller)** |
| `applyTo` | 0.039 kB / 0.059 kB | — | — |
| `assign` | 4.490 kB / 1.948 kB | **0.816 kB (81.8% smaller)** / **0.400 kB (79.5% smaller)** | — |
| `at` | 0.037 kB / 0.057 kB | — | — |
| `callProp` | **0.053 kB (28.4% smaller)** / **0.069 kB (24.2% smaller)** | 0.074 kB / 0.091 kB | — |
| `compose` | **0.477 kB (34.3% smaller)** / **0.267 kB (28.6% smaller)** | 0.726 kB / 0.374 kB | — |
| `countBy` | 2.260 kB / 1.073 kB | — | **0.152 kB (93.3% smaller)** / **0.145 kB (86.5% smaller)** |
| `defaultsDeep` | **0.525 kB (37.4% smaller)** / **0.318 kB (24.8% smaller)** | 0.839 kB / 0.423 kB | — |
| `differenceWith` | 5.335 kB / 2.211 kB | **1.384 kB (74.1% smaller)** / **0.618 kB (72.0% smaller)** | — |
| `drop` | 1.042 kB / 0.561 kB | — | **0.100 kB (90.4% smaller)** / **0.113 kB (79.9% smaller)** |
| `endsWith` | 0.055 kB / 0.065 kB | — | — |
| `eq` / `equals` | **0.375 kB (78.8% smaller)** / **0.257 kB (58.3% smaller)** | 1.771 kB / 0.616 kB | 1.948 kB / 0.886 kB |
| `eq` | **0.375 kB (78.8% smaller)** / **0.257 kB (58.3% smaller)** | 1.771 kB / 0.616 kB | — |
| `every` / `all` | 1.623 kB / 0.792 kB | 1.563 kB / 0.695 kB | **0.141 kB (91.0% smaller)** / **0.140 kB (79.9% smaller)** |
| `every` | 1.623 kB / 0.792 kB | **1.563 kB (3.7% smaller)** / **0.695 kB (12.2% smaller)** | — |
| `filter` | 3.301 kB / 1.506 kB | 3.189 kB / 1.224 kB | **0.208 kB (93.5% smaller)** / **0.190 kB (84.5% smaller)** |
| `filter` / `filterAsync` | 3.301 kB / 1.506 kB | 3.189 kB / 1.224 kB | **0.166 kB (94.8% smaller)** / **0.158 kB (87.1% smaller)** |
| `filter.deep` | 3.301 kB / 1.506 kB | — | — |
| `filterOut` / `reject` | 3.667 kB / 1.638 kB | 3.679 kB / 1.378 kB | **0.247 kB (93.3% smaller)** / **0.206 kB (85.1% smaller)** |
| `filterOut` | **3.667 kB (0.3% smaller)** / 1.638 kB | 3.679 kB / **1.378 kB (15.9% smaller)** | — |
| `filterOut.deep` | 3.667 kB / 1.638 kB | — | — |
| `find` | 1.586 kB / 0.751 kB | 1.329 kB / 0.505 kB | **0.148 kB (88.9% smaller)** / **0.144 kB (71.5% smaller)** |
| `findIndex` | 1.526 kB / 0.744 kB | 0.614 kB / 0.307 kB | **0.151 kB (75.4% smaller)** / **0.147 kB (52.1% smaller)** |
| `first` / `head` | 0.673 kB / 0.386 kB | **0.040 kB (64.6% smaller)** / **0.060 kB (51.6% smaller)** | 0.113 kB / 0.124 kB |
| `flatMap` | 4.067 kB / 1.814 kB | 7.111 kB / 2.202 kB | **0.109 kB (97.3% smaller)** / **0.122 kB (93.3% smaller)** |
| `flatten` | 0.988 kB / 0.538 kB | 7.217 kB / 2.236 kB | **0.167 kB (83.1% smaller)** / **0.156 kB (71.0% smaller)** |
| `forEach` | 3.084 kB / 1.278 kB | **2.257 kB (26.8% smaller)** / **0.779 kB (39.0% smaller)** | — |
| `forEach.series` | 3.084 kB / 1.278 kB | **2.257 kB (26.8% smaller)** / **0.779 kB (39.0% smaller)** | — |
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
| `map` | 3.537 kB / 1.628 kB | 9.117 kB / 2.727 kB | **0.176 kB (95.0% smaller)** / **0.154 kB (90.5% smaller)** |
| `map` / `mapParallelAsync` | 3.537 kB / 1.628 kB | 9.117 kB / 2.727 kB | **0.263 kB (92.6% smaller)** / **0.213 kB (86.9% smaller)** |
| `map.call` | **3.537 kB (61.2% smaller)** / **1.628 kB (40.3% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.deep` | 3.537 kB / 1.628 kB | — | — |
| `map.entries` | **3.537 kB (61.2% smaller)** / **1.628 kB (40.3% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.pool` | **3.537 kB (61.2% smaller)** / **1.628 kB (40.3% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.pool` / `mapParallelAsync` | 3.537 kB / 1.628 kB | 9.117 kB / 2.727 kB | **0.263 kB (92.6% smaller)** / **0.213 kB (86.9% smaller)** |
| `map.series` | **3.537 kB (61.2% smaller)** / **1.628 kB (40.3% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.series` / `mapAsync` | 3.537 kB / 1.628 kB | 9.117 kB / 2.727 kB | **0.155 kB (95.6% smaller)** / **0.150 kB (90.8% smaller)** |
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
| `pluck` | 4.251 kB / 1.926 kB | 9.913 kB / 3.051 kB | **0.148 kB (96.5% smaller)** / **0.147 kB (92.4% smaller)** |
| `pluck.deep` | 4.251 kB / 1.926 kB | — | — |
| `prepend` | 0.560 kB / 0.300 kB | 0.311 kB / 0.221 kB | **0.100 kB (67.8% smaller)** / **0.114 kB (48.4% smaller)** |
| `reduce` | 1.512 kB / 0.746 kB | 2.988 kB / 0.966 kB | **0.238 kB (84.3% smaller)** / **0.202 kB (72.9% smaller)** |
| `reduceRight` | 1.346 kB / 0.624 kB | — | — |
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
| `sortKeys` | 0.939 kB / 0.541 kB | — | — |
| `sortKeys.deep` | 0.939 kB / 0.541 kB | — | — |
| `sortKeys.with` | 0.939 kB / 0.541 kB | — | — |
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
| `Transducer.filter` | **1.217 kB (66.0% smaller)** / **0.546 kB (52.0% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.flatMap` | **1.217 kB (66.0% smaller)** / **0.546 kB (52.0% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.forEach` | **1.217 kB (66.0% smaller)** / **0.546 kB (52.0% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.map` | **1.217 kB (66.0% smaller)** / **0.546 kB (52.0% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.passthrough` | **1.217 kB (66.0% smaller)** / **0.546 kB (52.0% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.tryCatch` | **1.217 kB (66.0% smaller)** / **0.546 kB (52.0% smaller)** | 3.575 kB / 1.137 kB | — |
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
