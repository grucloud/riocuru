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
| Sync wins across comparable workloads | 47 | 18 | 25 |
| Sync wins across 39 three-way comparisons | 17 | 3 | 19 |
| Async workloads | 63 | 46 | 6 |
| Async wins across comparable workloads | 34 | 11 | 1 |
| Async wins across 6 three-way comparisons | 3 | 2 | 1 |
| Shared imports, min / gzip | 15.447 kB / 5.644 kB | 64.649 kB / 14.538 kB | **8.213 kB (46.8% smaller)** / **2.898 kB (48.7% smaller)** |

## Runtime

Median microseconds per call. Bold percentages compare the winner with the runner-up using unrounded measurements. Faster means more calls per second. Ties and single-library results earn no wins. Small gaps can change between runs. A dash means no comparable direct API was measured. The second name after a slash identifies Rambda’s equivalent. Counts give each operation equal weight.

### Sync

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 0.03200 µs | **0.02759 µs (16.0% faster)** | — |
| `all.series` | **0.02545 µs (43.8% faster)** | 0.03661 µs | — |
| `and` / `allPass` | 0.02172 µs | 0.02275 µs | **0.01197 µs (81.4% faster)** |
| `append` | **0.44953 µs (111.2% faster)** | 1.008 µs | 0.94954 µs |
| `applyTo` | 0.00402 µs | — | — |
| `assign` | **0.03232 µs (20.0% faster)** | 0.03879 µs | — |
| `at` | 0.00410 µs | — | — |
| `callProp` | **0.01614 µs (0.5% faster)** | 0.01623 µs | — |
| `compose` | 0.00967 µs | **0.00752 µs (28.6% faster)** | — |
| `countBy` | **7.865 µs (172.1% faster)** | — | 21.402 µs |
| `defaultsDeep` | 0.09876 µs | **0.04588 µs (115.3% faster)** | — |
| `differenceWith` | **364.791 µs (10.6% faster)** | 403.500 µs | — |
| `drop` | 0.14407 µs | — | **0.14093 µs (2.2% faster)** |
| `endsWith` | 0.01657 µs | — | — |
| `eq` / `equals` | **0.01075 µs (17.3% faster)** | 0.01262 µs | 0.06649 µs |
| `every` / `all` | **0.48437 µs (<0.1% faster)** | 0.61865 µs | 0.48455 µs |
| `filter` | 1.489 µs | 1.720 µs | **1.468 µs (1.5% faster)** |
| `filter.deep` | 186.834 µs | — | — |
| `filterOut` / `reject` | 5.799 µs | 11.527 µs | **2.102 µs (175.9% faster)** |
| `filterOut.deep` | 151.948 µs | — | — |
| `find` | **0.49162 µs (0.6% faster)** | 0.75716 µs | 0.49473 µs |
| `findIndex` | **0.48958 µs (30.1% faster)** | 0.76034 µs | 0.63703 µs |
| `first` / `head` | 0.00562 µs | 0.00418 µs | **0.00417 µs (0.2% faster)** |
| `flatMap` | **15.075 µs (17.8% faster)** | 17.755 µs | 22.275 µs |
| `flatten` | **7.609 µs (2.4% faster)** | 7.789 µs | 14.895 µs |
| `forEach` | **0.30687 µs (61.3% faster)** | 0.49486 µs | — |
| `forEach.series` | 0.97485 µs | **0.49680 µs (96.2% faster)** | — |
| `get` / `path` | **0.01816 µs (18.1% faster)** | 0.02145 µs | 0.09388 µs |
| `groupBy` | **9.954 µs (0.5% faster)** | 10.001 µs | 16.076 µs |
| `gt` | **0.02131 µs (8.2% faster)** | 0.02305 µs | — |
| `gte` | **0.02115 µs (8.2% faster)** | 0.02288 µs | — |
| `has` | 0.00975 µs | **0.00407 µs (139.2% faster)** | — |
| `identity` | **0.00377 µs (3.0% faster)** | 0.00388 µs | — |
| `includes` | 0.50054 µs | **0.49934 µs (0.2% faster)** | 66.833 µs |
| `indexBy` | 35.147 µs | — | **17.870 µs (96.7% faster)** |
| `intersectionWith` | 314.709 µs | — | **287.083 µs (9.6% faster)** |
| `isDeepEqual` / `equals` | 0.16911 µs | **0.10228 µs (65.3% faster)** | 0.20193 µs |
| `isEmpty` | 0.02139 µs | **0.00782 µs (173.7% faster)** | — |
| `isFunction` | 0.00406 µs | **0.00400 µs (1.6% faster)** | — |
| `isIn` / `includes` | **0.49817 µs (1.3% faster)** | 0.50471 µs | 61.540 µs |
| `isObject` | **0.00446 µs (12.8% faster)** | 0.00503 µs | — |
| `isPlainObject` | 0.01420 µs | — | — |
| `isString` | **0.00399 µs (1.3% faster)** | 0.00404 µs | — |
| `join` | **11.294 µs (3.1% faster)** | — | 11.646 µs |
| `keys` | 0.01190 µs | **0.01136 µs (4.8% faster)** | — |
| `last` | 0.00594 µs | **0.00420 µs (1.6% faster)** | 0.00427 µs |
| `lazy` | 23.826 µs | — | — |
| `lt` | **0.02178 µs (1.5% faster)** | 0.02212 µs | — |
| `lte` | **0.02190 µs (2.0% faster)** | 0.02233 µs | — |
| `map` | 5.351 µs | 9.120 µs | **1.157 µs (362.4% faster)** |
| `map → filter → first` | 8.121 µs | 16.439 µs | **7.481 µs (8.6% faster)** |
| `map → filter → first, lazy` | 0.65177 µs | — | — |
| `map → filter → reduce` | 10.381 µs | 20.107 µs | **9.723 µs (6.8% faster)** |
| `map → filter → reduce, lazy` | 108.750 µs | — | — |
| `map → filter → take(10)` | 7.874 µs | 16.376 µs | **7.492 µs (5.1% faster)** |
| `map → filter → take(10), lazy` | 1.814 µs | — | — |
| `map.call` | **6.504 µs (57.0% faster)** | 10.214 µs | — |
| `map.deep` | 124.984 µs | — | — |
| `map.entries` | 0.22054 µs | **0.04536 µs (386.2% faster)** | — |
| `map.pool` | **5.411 µs (16.3% faster)** | 6.295 µs | — |
| `map.series` | **5.214 µs (17.3% faster)** | 6.117 µs | — |
| `match` | **0.52477 µs (1.4% faster)** | — | 0.53215 µs |
| `maxBy` | **1.382 µs (323.3% faster)** | 16.973 µs | 5.850 µs |
| `memoize` | 0.01090 µs | — | — |
| `mergeWith` | 0.55843 µs | — | — |
| `minBy` | **2.686 µs (112.2% faster)** | — | 5.699 µs |
| `noop` | 0.00382 µs | **0.00379 µs (0.8% faster)** | — |
| `not` / `complement` | 0.01345 µs | 0.01821 µs | **0.00665 µs (102.2% faster)** |
| `objOf` | **0.00709 µs (1.0% faster)** | — | 0.00716 µs |
| `omit` | 0.06899 µs | 0.19441 µs | **0.04519 µs (52.7% faster)** |
| `or` / `anyPass` | 0.02242 µs | 0.03283 µs | **0.01393 µs (60.9% faster)** |
| `partition` | **2.918 µs (0.7% faster)** | — | 2.938 µs |
| `pick` | 0.06109 µs | 0.08386 µs | **0.05160 µs (18.4% faster)** |
| `pipe` | **0.02558 µs (15.9% faster)** | 0.02965 µs | 0.07713 µs |
| `pluck` | 17.657 µs | 12.083 µs | **11.958 µs (1.0% faster)** |
| `pluck.deep` | 37.797 µs | — | — |
| `prepend` | **0.43533 µs (11.3% faster)** | 2.910 µs | 0.48470 µs |
| `reduce` | 7.819 µs | 5.164 µs | **4.538 µs (13.8% faster)** |
| `reduceRight` | 0.73014 µs | — | — |
| `replace` | 0.03808 µs | — | **0.03655 µs (4.2% faster)** |
| `replaceAll` | 0.52417 µs | — | **0.40730 µs (28.7% faster)** |
| `scan` | 20.318 µs | — | — |
| `set` / `modifyPath` | **0.04170 µs (1.2% faster)** | 0.04222 µs | 0.17628 µs |
| `size` | 0.01406 µs | **0.00756 µs (86.1% faster)** | — |
| `slice` | 0.03950 µs | — | — |
| `some` / `any` | 0.61027 µs | 5.125 µs | **0.51099 µs (19.4% faster)** |
| `sortBy` | **33.599 µs (183.2% faster)** | — | 95.156 µs |
| `sortKeys` | 30.505 µs | — | — |
| `sortKeys.deep` | 144.786 µs | — | — |
| `sortKeys.with` | 28.353 µs | — | — |
| `split` | 0.82474 µs | — | **0.82036 µs (0.5% faster)** |
| `startsWith` | 0.01163 µs | — | — |
| `switchCase` / `switcher` | **0.02702 µs (5.7% faster)** | 0.02856 µs | 0.02988 µs |
| `take` | **0.16350 µs (287.9% faster)** | — | 0.63424 µs |
| `tap` | 0.01163 µs | 0.01488 µs | **0.00380 µs (206.2% faster)** |
| `tap.if` | 0.02930 µs | **0.02495 µs (17.4% faster)** | — |
| `toLowerCase` | 0.08273 µs | — | — |
| `toUpperCase` | 0.09175 µs | — | — |
| `trace` | **0.01823 µs (9.6% faster)** | 0.01997 µs | — |
| `Transducer.filter` | 15.223 µs | **14.884 µs (2.3% faster)** | — |
| `Transducer.flatMap` | **5.657 µs (18.7% faster)** | 6.714 µs | — |
| `Transducer.forEach` | **5.383 µs (4.3% faster)** | 5.613 µs | — |
| `Transducer.map` | **4.660 µs (3.3% faster)** | 4.815 µs | — |
| `Transducer.passthrough` | 4.360 µs | **4.324 µs (0.8% faster)** | — |
| `Transducer.tryCatch` | **4.520 µs (4.1% faster)** | 4.706 µs | — |
| `transform` | **13.458 µs (1.6% faster)** | 13.671 µs | — |
| `trim` | 0.01300 µs | — | — |
| `tryCatch` | 0.01487 µs | 0.01573 µs | **0.00394 µs (277.4% faster)** |
| `unionWith` | **740.000 µs (14.2% faster)** | 845.083 µs | 1608.708 µs |
| `uniq` | **12.228 µs (0.5% faster)** | 12.285 µs | 46.016 µs |
| `uniqBy` | **27.071 µs (78.6% faster)** | — | 48.339 µs |
| `unless` | 0.01916 µs | 0.00895 µs | **0.00833 µs (7.5% faster)** |
| `values` | 0.01708 µs | **0.01554 µs (9.9% faster)** | — |
| `values.deep` | 30.090 µs | — | — |
| `when` | 0.02047 µs | 0.00935 µs | **0.00911 µs (2.7% faster)** |

### Async

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | **0.20956 µs (2.5% faster)** | 0.21470 µs | — |
| `all.series` | **0.25453 µs (22.4% faster)** | 0.31145 µs | — |
| `and` | **0.13320 µs (29.8% faster)** | 0.17286 µs | — |
| `applyTo` | 0.03341 µs | — | — |
| `assign` | **0.09896 µs (322.6% faster)** | 0.41823 µs | — |
| `compose` | 0.09775 µs | **0.09369 µs (4.3% faster)** | — |
| `countBy` | 102.636 µs | — | — |
| `differenceWith` | **41.984 µs (2708.9% faster)** | 1179.291 µs | — |
| `eq` | **0.23690 µs (0.9% faster)** | 0.23899 µs | — |
| `every` | **27.979 µs (82.5% faster)** | 51.047 µs | — |
| `filter` / `filterAsync` | 48.687 µs | **42.646 µs (14.2% faster)** | 50.094 µs |
| `filter.deep` | 218.000 µs | — | — |
| `filterOut` | **45.843 µs (58.1% faster)** | 72.479 µs | — |
| `filterOut.deep` | 181.354 µs | — | — |
| `find` | **29.470 µs (5.4% faster)** | 31.057 µs | — |
| `findIndex` | **27.663 µs (4.8% faster)** | 28.978 µs | — |
| `flatMap` | **66.588 µs (2.5% faster)** | 68.260 µs | — |
| `forEach` | 52.458 µs | **49.010 µs (7.0% faster)** | — |
| `forEach.series` | 39.792 µs | **30.743 µs (29.4% faster)** | — |
| `groupBy` | **58.875 µs (48.4% faster)** | 87.365 µs | — |
| `gt` | **0.22936 µs (2.6% faster)** | 0.23524 µs | — |
| `gte` | **0.22378 µs (7.3% faster)** | 0.24018 µs | — |
| `indexBy` | 113.239 µs | — | — |
| `intersectionWith` | 58.187 µs | — | — |
| `lazyAsync` | 171.250 µs | — | — |
| `lt` | **0.23012 µs (1.1% faster)** | 0.23260 µs | — |
| `lte` | **0.22650 µs (4.7% faster)** | 0.23724 µs | — |
| `map` / `mapParallelAsync` | **43.457 µs (0.3% faster)** | 44.026 µs | 43.583 µs |
| `map → filter → reduce` | 48.281 µs | 49.229 µs | **47.714 µs (1.2% faster)** |
| `map.call` | 41.704 µs | **41.420 µs (0.7% faster)** | — |
| `map.deep` | 136.297 µs | — | — |
| `map.entries` | **0.50635 µs (132.3% faster)** | 1.176 µs | — |
| `map.pool` / `mapParallelAsync` | **39.941 µs (39.0% faster)** | 152.458 µs | 55.511 µs |
| `map.series` / `mapAsync` | 39.096 µs | **34.604 µs (13.0% faster)** | 51.542 µs |
| `maxBy` | 75.901 µs | — | — |
| `memoize` | 0.03680 µs | — | — |
| `minBy` | 80.484 µs | — | — |
| `not` | **0.06582 µs (6.6% faster)** | 0.07014 µs | — |
| `or` | **0.13316 µs (40.2% faster)** | 0.18665 µs | — |
| `partition` | 55.011 µs | — | — |
| `pipe` / `pipeAsync` | **0.10934 µs (2.2% faster)** | 0.11177 µs | 0.28841 µs |
| `reduce` | 40.351 µs | **31.967 µs (26.2% faster)** | — |
| `reduceRight` | 47.156 µs | — | — |
| `reject` | 0.35755 µs | — | — |
| `scan` | 60.563 µs | — | — |
| `set` | **0.11119 µs (17.5% faster)** | 0.13061 µs | — |
| `some` | **33.422 µs (54147.8% faster)** | 18130.625 µs | — |
| `sortBy` | 121.375 µs | — | — |
| `switchCase` | **0.10306 µs (37.6% faster)** | 0.14177 µs | — |
| `tap` | **0.06562 µs (11.4% faster)** | 0.07307 µs | — |
| `tap.if` | **0.14194 µs (18.6% faster)** | 0.16838 µs | — |
| `Transducer.filter` | **89.406 µs (0.7% faster)** | 90.026 µs | — |
| `Transducer.flatMap` | **65.469 µs (4.0% faster)** | 68.115 µs | — |
| `Transducer.forEach` | 62.104 µs | **56.094 µs (10.7% faster)** | — |
| `Transducer.map` | **61.761 µs (114.5% faster)** | 132.469 µs | — |
| `Transducer.passthrough` | 41.991 µs | **41.574 µs (1.0% faster)** | — |
| `Transducer.tryCatch` | **82.011 µs (87.1% faster)** | 153.464 µs | — |
| `transform` | **88.766 µs (0.8% faster)** | 89.469 µs | — |
| `tryCatch` | **0.06755 µs (4.8% faster)** | 0.07082 µs | — |
| `unionWith` | **98.391 µs (70.1% faster)** | 167.333 µs | — |
| `uniqBy` | 118.875 µs | — | — |
| `unless` | 0.08080 µs | **0.07396 µs (9.2% faster)** | — |
| `when` | 0.08000 µs | **0.06759 µs (18.4% faster)** | — |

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
| `forEach` | 2.468 kB / 1.103 kB | **2.257 kB (8.5% smaller)** / **0.779 kB (29.4% smaller)** | — |
| `forEach.series` | 2.468 kB / 1.103 kB | **2.257 kB (8.5% smaller)** / **0.779 kB (29.4% smaller)** | — |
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
