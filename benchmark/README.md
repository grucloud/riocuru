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
| Sync wins across comparable workloads | 28 | 29 | 33 |
| Sync wins across 39 three-way comparisons | 8 | 7 | 24 |
| Async workloads | 63 | 46 | 6 |
| Async wins across comparable workloads | 29 | 16 | 1 |
| Async wins across 6 three-way comparisons | 2 | 3 | 1 |
| Shared imports, min / gzip | 15.332 kB / 5.612 kB | 64.649 kB / 14.538 kB | **8.213 kB (46.4% smaller)** / **2.898 kB (48.4% smaller)** |

## Runtime

Median microseconds per call. Bold percentages compare the winner with the runner-up using unrounded measurements. Faster means more calls per second. Ties and single-library results earn no wins. Small gaps can change between runs. A dash means no comparable direct API was measured. The second name after a slash identifies Rambda’s equivalent. Counts give each operation equal weight.

### Sync

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 0.04022 µs | **0.03553 µs (13.2% faster)** | — |
| `all.series` | **0.03160 µs (35.1% faster)** | 0.04270 µs | — |
| `and` / `allPass` | 0.03511 µs | 0.03546 µs | **0.01663 µs (111.1% faster)** |
| `append` | 3.035 µs | 1.559 µs | **0.81120 µs (92.2% faster)** |
| `applyTo` | 0.00396 µs | — | — |
| `assign` | **0.03736 µs (31.1% faster)** | 0.04900 µs | — |
| `at` | 0.00409 µs | — | — |
| `callProp` | 0.01644 µs | **0.01619 µs (1.5% faster)** | — |
| `compose` | 0.01630 µs | **0.01492 µs (9.3% faster)** | — |
| `countBy` | **21.108 µs (24.5% faster)** | — | 26.286 µs |
| `defaultsDeep` | 0.09975 µs | **0.04582 µs (117.7% faster)** | — |
| `differenceWith` | 1701.167 µs | **1238.750 µs (37.3% faster)** | — |
| `drop` | 0.13125 µs | — | **0.12051 µs (8.9% faster)** |
| `endsWith` | 0.01371 µs | — | — |
| `eq` / `equals` | **0.02105 µs (7.1% faster)** | 0.02255 µs | 0.05302 µs |
| `every` / `all` | 4.636 µs | 7.886 µs | **0.64031 µs (624.1% faster)** |
| `filter` | 16.900 µs | 20.608 µs | **15.184 µs (11.3% faster)** |
| `filter.deep` | 135.776 µs | — | — |
| `filterOut` / `reject` | 16.585 µs | 25.055 µs | **11.337 µs (46.3% faster)** |
| `filterOut.deep` | 162.224 µs | — | — |
| `find` | 4.803 µs | 4.444 µs | **0.63420 µs (600.8% faster)** |
| `findIndex` | 4.514 µs | 4.834 µs | **0.79134 µs (470.4% faster)** |
| `first` / `head` | 0.00645 µs | **0.00420 µs (2.3% faster)** | 0.00429 µs |
| `flatMap` | 20.699 µs | **18.887 µs (9.6% faster)** | 22.607 µs |
| `flatten` | 8.151 µs | **7.514 µs (8.5% faster)** | 14.420 µs |
| `forEach` | 5.761 µs | **4.078 µs (41.3% faster)** | — |
| `forEach.series` | 5.549 µs | **4.045 µs (37.2% faster)** | — |
| `get` / `path` | **0.01851 µs (31.7% faster)** | 0.02438 µs | 0.09614 µs |
| `groupBy` | **14.155 µs (4.7% faster)** | 15.824 µs | 14.822 µs |
| `gt` | **0.02116 µs (3.4% faster)** | 0.02188 µs | — |
| `gte` | **0.02131 µs (2.6% faster)** | 0.02186 µs | — |
| `has` | 0.00978 µs | **0.00412 µs (137.1% faster)** | — |
| `identity` | **0.00373 µs (3.2% faster)** | 0.00385 µs | — |
| `includes` | **0.47307 µs (1.7% faster)** | 0.48096 µs | 64.047 µs |
| `indexBy` | **38.693 µs (68.5% faster)** | — | 65.208 µs |
| `intersectionWith` | 1054.875 µs | — | **318.568 µs (231.1% faster)** |
| `isDeepEqual` / `equals` | 0.16484 µs | **0.09906 µs (66.4% faster)** | 0.24497 µs |
| `isEmpty` | 0.02042 µs | **0.00772 µs (164.5% faster)** | — |
| `isFunction` | **0.00400 µs (1.0% faster)** | 0.00403 µs | — |
| `isIn` / `includes` | **0.48699 µs (19.7% faster)** | 0.58315 µs | 62.354 µs |
| `isObject` | **0.00444 µs (13.2% faster)** | 0.00502 µs | — |
| `isPlainObject` | 0.01419 µs | — | — |
| `isString` | **0.00402 µs (0.2% faster)** | 0.00403 µs | — |
| `join` | 11.477 µs | — | **11.359 µs (1.0% faster)** |
| `keys` | 0.01196 µs | **0.01135 µs (5.4% faster)** | — |
| `last` | 0.00606 µs | **0.00424 µs (3.3% faster)** | 0.00438 µs |
| `lazy` | 24.437 µs | — | — |
| `lt` | **0.02153 µs (6.5% faster)** | 0.02292 µs | — |
| `lte` | **0.02200 µs (1.2% faster)** | 0.02225 µs | — |
| `map` | 9.492 µs | 9.641 µs | **1.328 µs (614.6% faster)** |
| `map → filter → first` | 26.776 µs | 30.093 µs | **17.215 µs (55.5% faster)** |
| `map → filter → first, lazy` | 0.67944 µs | — | — |
| `map → filter → reduce` | 31.943 µs | 34.728 µs | **19.578 µs (63.2% faster)** |
| `map → filter → reduce, lazy` | 89.078 µs | — | — |
| `map → filter → take(10)` | 27.119 µs | 30.754 µs | **17.083 µs (58.8% faster)** |
| `map → filter → take(10), lazy` | 1.922 µs | — | — |
| `map.call` | 10.574 µs | **9.660 µs (9.5% faster)** | — |
| `map.deep` | 131.115 µs | — | — |
| `map.entries` | 0.21263 µs | **0.07852 µs (170.8% faster)** | — |
| `map.pool` | **5.462 µs (60.7% faster)** | 8.776 µs | — |
| `map.series` | **5.536 µs (59.5% faster)** | 8.831 µs | — |
| `match` | 0.46168 µs | — | **0.45941 µs (0.5% faster)** |
| `maxBy` | **5.106 µs (16.1% faster)** | 17.357 µs | 5.926 µs |
| `memoize` | 0.01117 µs | — | — |
| `mergeWith` | 0.59660 µs | — | — |
| `minBy` | 7.200 µs | — | **5.718 µs (25.9% faster)** |
| `noop` | **0.00380 µs (0.1% faster)** | 0.00381 µs | — |
| `not` / `complement` | 0.02136 µs | 0.02347 µs | **0.01128 µs (89.4% faster)** |
| `objOf` | 0.00735 µs | — | **0.00713 µs (3.2% faster)** |
| `omit` | 0.06975 µs | 0.19349 µs | **0.04397 µs (58.6% faster)** |
| `or` / `anyPass` | 0.03154 µs | 0.03223 µs | **0.01376 µs (129.3% faster)** |
| `partition` | 7.223 µs | — | **3.015 µs (139.6% faster)** |
| `pick` | 0.06377 µs | 0.08747 µs | **0.05195 µs (22.8% faster)** |
| `pipe` | **0.02619 µs (13.1% faster)** | 0.02962 µs | 0.07196 µs |
| `pluck` | 17.650 µs | 12.125 µs | **8.133 µs (49.1% faster)** |
| `pluck.deep` | 38.302 µs | — | — |
| `prepend` | 2.993 µs | 3.162 µs | **0.50510 µs (492.7% faster)** |
| `reduce` | 8.193 µs | 8.135 µs | **4.443 µs (83.1% faster)** |
| `reduceRight` | 2.821 µs | — | — |
| `replace` | **0.03149 µs (0.4% faster)** | — | 0.03160 µs |
| `replaceAll` | 0.45464 µs | — | **0.35493 µs (28.1% faster)** |
| `scan` | 24.081 µs | — | — |
| `set` / `modifyPath` | **0.03975 µs (5.5% faster)** | 0.04192 µs | 0.23579 µs |
| `size` | 0.01317 µs | **0.00746 µs (76.4% faster)** | — |
| `slice` | 0.03816 µs | — | — |
| `some` / `any` | 5.410 µs | 7.526 µs | **0.64053 µs (744.6% faster)** |
| `sortBy` | **25.605 µs (258.9% faster)** | — | 91.896 µs |
| `sortKeys` | 30.154 µs | — | — |
| `sortKeys.deep` | 141.521 µs | — | — |
| `sortKeys.with` | 28.350 µs | — | — |
| `split` | 0.80879 µs | — | **0.79871 µs (1.3% faster)** |
| `startsWith` | 0.01080 µs | — | — |
| `switchCase` / `switcher` | 0.02750 µs | **0.02709 µs (1.5% faster)** | 0.03116 µs |
| `take` | **0.16139 µs (316.2% faster)** | — | 0.67177 µs |
| `tap` | 0.01310 µs | 0.01471 µs | **0.00377 µs (247.7% faster)** |
| `tap.if` | 0.02942 µs | **0.02497 µs (17.8% faster)** | — |
| `toLowerCase` | 0.08125 µs | — | — |
| `toUpperCase` | 0.08961 µs | — | — |
| `trace` | **0.01837 µs (6.9% faster)** | 0.01963 µs | — |
| `Transducer.filter` | 43.067 µs | **20.081 µs (114.5% faster)** | — |
| `Transducer.flatMap` | 37.598 µs | **13.561 µs (177.3% faster)** | — |
| `Transducer.forEach` | 26.090 µs | **8.212 µs (217.7% faster)** | — |
| `Transducer.map` | 32.118 µs | **13.438 µs (139.0% faster)** | — |
| `Transducer.passthrough` | 4.829 µs | **4.777 µs (1.1% faster)** | — |
| `Transducer.tryCatch` | 43.137 µs | **13.093 µs (229.5% faster)** | — |
| `transform` | 36.916 µs | **17.520 µs (110.7% faster)** | — |
| `trim` | 0.01092 µs | — | — |
| `tryCatch` | 0.01469 µs | 0.01560 µs | **0.00392 µs (274.7% faster)** |
| `unionWith` | 2596.208 µs | 2599.500 µs | **1609.500 µs (61.3% faster)** |
| `uniq` | 12.402 µs | **12.247 µs (1.3% faster)** | 48.240 µs |
| `uniqBy` | **31.008 µs (55.7% faster)** | — | 48.292 µs |
| `unless` | 0.01906 µs | 0.00871 µs | **0.00828 µs (5.2% faster)** |
| `values` | 0.01611 µs | **0.01594 µs (1.1% faster)** | — |
| `values.deep` | 29.816 µs | — | — |
| `when` | 0.02165 µs | 0.00921 µs | **0.00892 µs (3.2% faster)** |

### Async

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | **0.20732 µs (1.9% faster)** | 0.21128 µs | — |
| `all.series` | **0.28092 µs (33.0% faster)** | 0.37376 µs | — |
| `and` | **0.18521 µs (9.4% faster)** | 0.20256 µs | — |
| `applyTo` | 0.03979 µs | — | — |
| `assign` | **0.09940 µs (324.4% faster)** | 0.42184 µs | — |
| `compose` | 0.10208 µs | **0.09541 µs (7.0% faster)** | — |
| `countBy` | 109.453 µs | — | — |
| `differenceWith` | **59.005 µs (1825.5% faster)** | 1136.167 µs | — |
| `eq` | 0.24707 µs | **0.24271 µs (1.8% faster)** | — |
| `every` | **27.047 µs (84.7% faster)** | 49.959 µs | — |
| `filter` / `filterAsync` | 56.432 µs | **45.927 µs (22.9% faster)** | 60.917 µs |
| `filter.deep` | 143.953 µs | — | — |
| `filterOut` | **57.324 µs (46.6% faster)** | 84.031 µs | — |
| `filterOut.deep` | 176.823 µs | — | — |
| `find` | **27.656 µs (2.8% faster)** | 28.443 µs | — |
| `findIndex` | **26.649 µs (5.7% faster)** | 28.178 µs | — |
| `flatMap` | **69.880 µs (1.5% faster)** | 70.911 µs | — |
| `forEach` | **41.342 µs (9.1% faster)** | 45.100 µs | — |
| `forEach.series` | 36.430 µs | **31.115 µs (17.1% faster)** | — |
| `groupBy` | **42.271 µs (102.5% faster)** | 85.594 µs | — |
| `gt` | **0.24123 µs (2.9% faster)** | 0.24816 µs | — |
| `gte` | 0.24415 µs | **0.24266 µs (0.6% faster)** | — |
| `indexBy` | 118.276 µs | — | — |
| `intersectionWith` | 46.885 µs | — | — |
| `lazyAsync` | 170.609 µs | — | — |
| `lt` | **0.23536 µs (4.0% faster)** | 0.24488 µs | — |
| `lte` | **0.24628 µs (0.5% faster)** | 0.24752 µs | — |
| `map` / `mapParallelAsync` | **40.988 µs (2.8% faster)** | 46.089 µs | 42.123 µs |
| `map → filter → reduce` | 64.159 µs | 68.771 µs | **60.271 µs (6.5% faster)** |
| `map.call` | **43.012 µs (11.4% faster)** | 47.911 µs | — |
| `map.deep` | 137.417 µs | — | — |
| `map.entries` | **0.50923 µs (119.9% faster)** | 1.120 µs | — |
| `map.pool` / `mapParallelAsync` | **40.509 µs (53.6% faster)** | 161.891 µs | 62.208 µs |
| `map.series` / `mapAsync` | 37.399 µs | **35.682 µs (4.8% faster)** | 43.823 µs |
| `maxBy` | 87.958 µs | — | — |
| `memoize` | 0.03795 µs | — | — |
| `minBy` | 86.271 µs | — | — |
| `not` | 0.07395 µs | **0.07289 µs (1.5% faster)** | — |
| `or` | **0.13872 µs (33.1% faster)** | 0.18463 µs | — |
| `partition` | 35.174 µs | — | — |
| `pipe` / `pipeAsync` | 0.12057 µs | **0.11151 µs (8.1% faster)** | 0.29553 µs |
| `reduce` | 43.363 µs | **42.404 µs (2.3% faster)** | — |
| `reduceRight` | 31.311 µs | — | — |
| `reject` | 0.37108 µs | — | — |
| `scan` | 78.693 µs | — | — |
| `set` | **0.11575 µs (12.0% faster)** | 0.12964 µs | — |
| `some` | **38.148 µs (45672.5% faster)** | 17461.209 µs | — |
| `sortBy` | 115.901 µs | — | — |
| `switchCase` | **0.13123 µs (12.3% faster)** | 0.14742 µs | — |
| `tap` | **0.07250 µs (0.8% faster)** | 0.07305 µs | — |
| `tap.if` | **0.14648 µs (23.1% faster)** | 0.18026 µs | — |
| `Transducer.filter` | 98.177 µs | **97.130 µs (1.1% faster)** | — |
| `Transducer.flatMap` | 105.318 µs | **97.036 µs (8.5% faster)** | — |
| `Transducer.forEach` | 81.385 µs | **63.839 µs (27.5% faster)** | — |
| `Transducer.map` | **79.552 µs (77.5% faster)** | 141.234 µs | — |
| `Transducer.passthrough` | **41.333 µs (0.8% faster)** | 41.673 µs | — |
| `Transducer.tryCatch` | **113.578 µs (46.2% faster)** | 166.016 µs | — |
| `transform` | 107.177 µs | **90.672 µs (18.2% faster)** | — |
| `tryCatch` | 0.07345 µs | **0.06996 µs (5.0% faster)** | — |
| `unionWith` | **100.349 µs (37.4% faster)** | 137.927 µs | — |
| `uniqBy` | 120.354 µs | — | — |
| `unless` | 0.07814 µs | **0.07699 µs (1.5% faster)** | — |
| `when` | 0.08125 µs | **0.07335 µs (10.8% faster)** | — |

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
| `unionWith` | 0.598 kB / 0.304 kB | 2.098 kB / 0.829 kB | **0.149 kB (75.1% smaller)** / **0.146 kB (52.0% smaller)** |
| `uniq` | **0.044 kB (65.4% smaller)** / **0.064 kB (51.1% smaller)** | 0.127 kB / 0.131 kB | 2.411 kB / 1.057 kB |
| `uniqBy` | **2.202 kB (8.5% smaller)** / **1.047 kB (0.7% smaller)** | — | 2.407 kB / 1.054 kB |
| `unless` | 0.281 kB / 0.206 kB | 0.442 kB / 0.228 kB | **0.099 kB (64.8% smaller)** / **0.111 kB (46.1% smaller)** |
| `values` | 0.500 kB / 0.324 kB | **0.110 kB (78.0% smaller)** / **0.114 kB (64.8% smaller)** | — |
| `values.deep` | 0.500 kB / 0.324 kB | — | — |
| `when` | 0.279 kB / 0.202 kB | 0.440 kB / 0.227 kB | **0.097 kB (65.2% smaller)** / **0.109 kB (46.0% smaller)** |
