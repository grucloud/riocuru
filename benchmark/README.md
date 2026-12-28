# Riocuru, Rubico and Rambda

Run from the repository root with Node 26.

```sh
npm ci --prefix benchmark
npm run bench
```

Node v26.15.1, Apple M2. Riocuru working tree (package 0.20.0), Rubico 2.24.0, Rambda 11.4.0.

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| Sync workloads | 87 | 73 | 45 |
| Sync wins across comparable workloads | 26 | 29 | 26 |
| Sync wins across 37 three-way comparisons | 10 | 5 | 22 |
| Async workloads | 59 | 46 | 6 |
| Async wins across comparable workloads | 29 | 16 | 1 |
| Async wins across 6 three-way comparisons | 2 | 3 | 1 |
| Shared imports, min / gzip | 10.835 kB / 4.013 kB | 64.649 kB / 14.538 kB | **8.213 kB (24.2% smaller)** / **2.898 kB (27.8% smaller)** |

## Runtime

Median microseconds per call. Bold percentages compare the winner with the runner-up using unrounded measurements. Faster means more calls per second. Ties and single-library results earn no wins. Small gaps can change between runs. A dash means no comparable direct API was measured. The second name after a slash identifies Rambda’s equivalent. Counts give each operation equal weight.

### Sync

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 0.03958 µs | **0.03529 µs (12.1% faster)** | — |
| `all.series` | **0.03194 µs (35.4% faster)** | 0.04325 µs | — |
| `and` / `allPass` | 0.02596 µs | 0.03568 µs | **0.01652 µs (57.2% faster)** |
| `append` | 3.053 µs | 1.684 µs | **0.96688 µs (74.2% faster)** |
| `applyTo` | 0.00413 µs | — | — |
| `assign` | **0.03463 µs (41.1% faster)** | 0.04885 µs | — |
| `callProp` | **0.01624 µs (0.8% faster)** | 0.01636 µs | — |
| `compose` | 0.01627 µs | **0.01383 µs (17.7% faster)** | — |
| `countBy` | **16.198 µs (62.6% faster)** | — | 26.335 µs |
| `defaultsDeep` | 0.29691 µs | **0.04582 µs (548.0% faster)** | — |
| `differenceWith` | 1715.250 µs | **1225.625 µs (39.9% faster)** | — |
| `eq` / `equals` | **0.02172 µs (0.8% faster)** | 0.02190 µs | 0.05323 µs |
| `every` / `all` | 4.648 µs | 7.949 µs | **0.63704 µs (629.6% faster)** |
| `filter` | 16.961 µs | 20.251 µs | **14.974 µs (13.3% faster)** |
| `filterOut` / `reject` | 16.841 µs | 24.981 µs | **10.676 µs (57.7% faster)** |
| `find` | 4.787 µs | 4.574 µs | **0.63395 µs (621.5% faster)** |
| `findIndex` | 4.502 µs | 4.922 µs | **0.78231 µs (475.5% faster)** |
| `first` / `head` | 0.00426 µs | **0.00424 µs (0.6% faster)** | 0.00429 µs |
| `flatMap` | 20.751 µs | **19.605 µs (5.8% faster)** | 23.161 µs |
| `flatten` | 10.108 µs | **7.795 µs (29.7% faster)** | 15.180 µs |
| `forEach` | 5.750 µs | **4.082 µs (40.8% faster)** | — |
| `forEach.series` | 5.574 µs | **4.163 µs (33.9% faster)** | — |
| `get` / `path` | **0.01852 µs (33.9% faster)** | 0.02479 µs | 0.09460 µs |
| `groupBy` | **13.697 µs (9.7% faster)** | 15.204 µs | 15.021 µs |
| `gt` | **0.02136 µs (8.4% faster)** | 0.02317 µs | — |
| `gte` | **0.02104 µs (4.9% faster)** | 0.02208 µs | — |
| `has` | 0.00973 µs | **0.00409 µs (137.9% faster)** | — |
| `identity` | **0.00381 µs (1.0% faster)** | 0.00385 µs | — |
| `includes` | **0.47618 µs (1.8% faster)** | 0.48467 µs | 63.138 µs |
| `indexBy` | **34.806 µs (91.4% faster)** | — | 66.609 µs |
| `intersectionWith` | 991.542 µs | — | **317.005 µs (212.8% faster)** |
| `isDeepEqual` / `equals` | 0.16798 µs | **0.09926 µs (69.2% faster)** | 0.24749 µs |
| `isEmpty` | 0.01863 µs | **0.00767 µs (142.9% faster)** | — |
| `isFunction` | **0.00394 µs (0.3% faster)** | 0.00395 µs | — |
| `isIn` / `includes` | **0.48868 µs (20.6% faster)** | 0.58927 µs | 62.854 µs |
| `isObject` | **0.00447 µs (11.8% faster)** | 0.00500 µs | — |
| `isPlainObject` | 0.01379 µs | — | — |
| `isString` | 0.00402 µs | **0.00397 µs (1.1% faster)** | — |
| `keys` | 0.01188 µs | **0.01121 µs (6.0% faster)** | — |
| `last` | **0.00424 µs (0.2% faster)** | 0.00425 µs | 0.00431 µs |
| `lt` | **0.02140 µs (4.4% faster)** | 0.02233 µs | — |
| `lte` | 0.02256 µs | **0.02217 µs (1.7% faster)** | — |
| `map` | 9.617 µs | 9.383 µs | **1.345 µs (597.5% faster)** |
| `map → filter → reduce` | 31.099 µs | 34.362 µs | **19.436 µs (60.0% faster)** |
| `map.call` | 10.660 µs | **9.934 µs (7.3% faster)** | — |
| `map.entries` | 0.21246 µs | **0.08046 µs (164.0% faster)** | — |
| `map.pool` | **5.631 µs (55.7% faster)** | 8.766 µs | — |
| `map.series` | **5.631 µs (59.3% faster)** | 8.968 µs | — |
| `maxBy` | 22.433 µs | 17.368 µs | **5.964 µs (191.2% faster)** |
| `memoize` | 0.01127 µs | — | — |
| `mergeWith` | 0.58325 µs | — | — |
| `minBy` | 7.127 µs | — | **5.709 µs (24.8% faster)** |
| `noop` | 0.00380 µs | **0.00380 µs (0.2% faster)** | — |
| `not` / `complement` | 0.01833 µs | 0.02281 µs | **0.01117 µs (64.1% faster)** |
| `objOf` | 0.00722 µs | — | **0.00717 µs (0.7% faster)** |
| `omit` | 0.56999 µs | 0.18847 µs | **0.04395 µs (328.8% faster)** |
| `or` / `anyPass` | 0.02229 µs | 0.03221 µs | **0.01374 µs (62.1% faster)** |
| `partition` | 7.308 µs | — | **3.079 µs (137.4% faster)** |
| `pick` | 0.05879 µs | 0.08525 µs | **0.05113 µs (15.0% faster)** |
| `pipe` | **0.02675 µs (11.3% faster)** | 0.02978 µs | 0.06806 µs |
| `pluck` | 17.213 µs | **11.995 µs (0.9% faster)** | 12.107 µs |
| `prepend` | 2.959 µs | 3.204 µs | **0.52549 µs (463.1% faster)** |
| `reduce` | 8.103 µs | 8.067 µs | **4.429 µs (82.2% faster)** |
| `reduceRight` | 2.843 µs | — | — |
| `scan` | 24.171 µs | — | — |
| `set` / `modifyPath` | **0.03985 µs (4.7% faster)** | 0.04170 µs | 0.22933 µs |
| `size` | 0.01049 µs | **0.00744 µs (41.2% faster)** | — |
| `some` / `any` | 5.358 µs | 7.453 µs | **0.63330 µs (746.1% faster)** |
| `sortBy` | **22.685 µs (304.7% faster)** | — | 91.813 µs |
| `switchCase` / `switcher` | **0.02642 µs (2.3% faster)** | 0.02703 µs | 0.02931 µs |
| `tap` | 0.00985 µs | 0.01497 µs | **0.00373 µs (164.2% faster)** |
| `tap.if` | 0.02743 µs | **0.02525 µs (8.6% faster)** | — |
| `trace` | **0.01724 µs (6.4% faster)** | 0.01834 µs | — |
| `Transducer.filter` | 42.366 µs | **20.112 µs (110.6% faster)** | — |
| `Transducer.flatMap` | 36.469 µs | **13.320 µs (173.8% faster)** | — |
| `Transducer.forEach` | 25.933 µs | **8.235 µs (214.9% faster)** | — |
| `Transducer.map` | 29.529 µs | **12.714 µs (132.3% faster)** | — |
| `Transducer.passthrough` | 4.778 µs | **4.746 µs (0.7% faster)** | — |
| `Transducer.tryCatch` | 43.011 µs | **13.841 µs (210.7% faster)** | — |
| `transform` | 35.546 µs | **17.508 µs (103.0% faster)** | — |
| `tryCatch` | 0.01447 µs | 0.01556 µs | **0.00387 µs (273.6% faster)** |
| `unionWith` | 4221.625 µs | 2575.084 µs | **1604.833 µs (60.5% faster)** |
| `uniq` | **12.087 µs (3.6% faster)** | 12.527 µs | 45.771 µs |
| `uniqBy` | **26.548 µs (84.2% faster)** | — | 48.896 µs |
| `unless` | 0.01589 µs | 0.00871 µs | **0.00822 µs (5.9% faster)** |
| `values` | 0.01612 µs | **0.01550 µs (4.0% faster)** | — |
| `when` | 0.02060 µs | 0.00906 µs | **0.00894 µs (1.3% faster)** |

### Async

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 0.20570 µs | **0.20246 µs (1.6% faster)** | — |
| `all.series` | **0.27781 µs (32.8% faster)** | 0.36891 µs | — |
| `and` | **0.13809 µs (29.0% faster)** | 0.17820 µs | — |
| `applyTo` | 0.03972 µs | — | — |
| `assign` | **0.09907 µs (310.6% faster)** | 0.40679 µs | — |
| `compose` | 0.09775 µs | **0.09232 µs (5.9% faster)** | — |
| `countBy` | 103.875 µs | — | — |
| `differenceWith` | **56.458 µs (1879.6% faster)** | 1117.667 µs | — |
| `eq` | 0.24531 µs | **0.23121 µs (6.1% faster)** | — |
| `every` | **27.524 µs (80.4% faster)** | 49.654 µs | — |
| `filter` / `filterAsync` | 58.667 µs | **44.891 µs (14.5% faster)** | 51.380 µs |
| `filterOut` | **57.129 µs (42.0% faster)** | 81.146 µs | — |
| `find` | **27.946 µs (4.7% faster)** | 29.273 µs | — |
| `findIndex` | **27.248 µs (7.0% faster)** | 29.152 µs | — |
| `flatMap` | **67.078 µs (9.6% faster)** | 73.484 µs | — |
| `forEach` | **40.906 µs (10.4% faster)** | 45.158 µs | — |
| `forEach.series` | 36.846 µs | **31.648 µs (16.4% faster)** | — |
| `groupBy` | **41.130 µs (105.9% faster)** | 84.672 µs | — |
| `gt` | **0.23073 µs (3.1% faster)** | 0.23800 µs | — |
| `gte` | **0.23219 µs (1.8% faster)** | 0.23646 µs | — |
| `indexBy` | 111.927 µs | — | — |
| `intersectionWith` | 86.864 µs | — | — |
| `lt` | 0.23215 µs | **0.23195 µs (0.1% faster)** | — |
| `lte` | 0.23193 µs | **0.22970 µs (1.0% faster)** | — |
| `map` / `mapParallelAsync` | **41.119 µs (1.0% faster)** | 45.068 µs | 41.534 µs |
| `map → filter → reduce` | 62.564 µs | 68.682 µs | **59.281 µs (5.5% faster)** |
| `map.call` | **42.093 µs (6.9% faster)** | 45.012 µs | — |
| `map.entries` | **0.48448 µs (120.2% faster)** | 1.067 µs | — |
| `map.pool` / `mapParallelAsync` | **38.476 µs (47.5% faster)** | 158.156 µs | 56.766 µs |
| `map.series` / `mapAsync` | 36.854 µs | **34.453 µs (7.0% faster)** | 49.479 µs |
| `maxBy` | 85.906 µs | — | — |
| `memoize` | 0.03620 µs | — | — |
| `minBy` | 91.953 µs | — | — |
| `not` | **0.07122 µs (0.9% faster)** | 0.07190 µs | — |
| `or` | **0.13793 µs (30.4% faster)** | 0.17990 µs | — |
| `partition` | 50.563 µs | — | — |
| `pipe` / `pipeAsync` | 0.12116 µs | **0.10855 µs (11.6% faster)** | 0.28971 µs |
| `reduce` | **43.487 µs (1.0% faster)** | 43.920 µs | — |
| `reduceRight` | 32.503 µs | — | — |
| `reject` | 0.35936 µs | — | — |
| `scan` | 78.016 µs | — | — |
| `set` | **0.12590 µs (6.5% faster)** | 0.13410 µs | — |
| `some` | **38.406 µs (45835.4% faster)** | 17641.750 µs | — |
| `sortBy` | 109.063 µs | — | — |
| `switchCase` | **0.11681 µs (26.9% faster)** | 0.14818 µs | — |
| `tap` | **0.06836 µs (6.7% faster)** | 0.07295 µs | — |
| `tap.if` | **0.13700 µs (27.3% faster)** | 0.17434 µs | — |
| `Transducer.filter` | 97.521 µs | **96.802 µs (0.7% faster)** | — |
| `Transducer.flatMap` | 104.562 µs | **93.026 µs (12.4% faster)** | — |
| `Transducer.forEach` | 79.537 µs | **64.563 µs (23.2% faster)** | — |
| `Transducer.map` | **78.823 µs (81.2% faster)** | 142.865 µs | — |
| `Transducer.passthrough` | 41.266 µs | **40.669 µs (1.5% faster)** | — |
| `Transducer.tryCatch` | **107.932 µs (53.5% faster)** | 165.729 µs | — |
| `transform` | 106.208 µs | **90.062 µs (17.9% faster)** | — |
| `tryCatch` | **0.06970 µs (3.6% faster)** | 0.07223 µs | — |
| `unionWith` | **128.536 µs (6.3% faster)** | 136.609 µs | — |
| `uniqBy` | 115.531 µs | — | — |
| `unless` | 0.07848 µs | **0.07745 µs (1.3% faster)** | — |
| `when` | 0.08004 µs | **0.07443 µs (7.5% faster)** | — |

## Method

- The runner checks every Riocuru function, attached method and Transducer member against its workload inventory. It checks outputs and unchanged inputs twice before timing to catch stateful functions. For indexBy, countBy and groupBy it compares Map and object entries outside the timer.
- Three sequential Node processes rotate implementation order. Each calibrates batch counts, warms up for three rounds and reports the median of seven rounds. The table takes the median of the three process medians.
- Async cases await each call, including rejection handling for reject. Callbacks return promises without network or timer delays. Rambda mapParallelAsync uses batches of eight for map.pool and unbounded parallelism for map. Rambda mapAsync and filterAsync run serially. Trace writes to a memory sink. Memoize measures a warm cache. Sync transducers use array reduction. Async transducers await each step. The tryCatch cases measure success.
- Collection inputs generally contain 1,000 integers or records with 500 IDs, 20 groups and dense integer prices. Sync set operations use two arrays of 500 unique IDs and async ones use 40 IDs per array, both with 50% overlap in the same order. Rambda intersectionWith retains duplicates. Riocuru checks for duplicates and can reuse comparisons here.
- Timings apply to these inputs. APIs can differ on other types, missing values, duplicates or promises. Functions are prebuilt where possible. Rambda minBy and maxBy compare two items, so the timer includes native reduction. Rambda 11 retains the accumulator across calls, so each reduction starts with a fresh reducer. Rambda includes takes the container first. Pipe runs eagerly in all three libraries. Rambda equals also handles scalar equality in the eq row.
- See [workloads.js](workloads.js) for exact arguments, adapters and inputs.

## Bundle size

Minified / gzipped sizes in kB (1 kB = 1,000 bytes). Each percentage shows the reduction against the next smallest bundle for that metric. esbuild 0.28.2 bundles browser ESM exports targeting esnext. Attached methods use the whole parent export. Rubico uses individual ESM builds, including extensions. The shared Rubico result uses the smaller gzip of individual builds and a combined core build with extensions. The shared bundle counts each root export once and excludes workload adapters. Individual sizes include common code and cannot be added together. Repeated imports across modes appear once. The composite pipeline has no standalone export.

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 3.190 kB / 1.425 kB | **3.184 kB (0.2% smaller)** / **1.134 kB (20.4% smaller)** | — |
| `all.series` | 3.190 kB / 1.425 kB | **3.184 kB (0.2% smaller)** / **1.134 kB (20.4% smaller)** | — |
| `and` / `allPass` | 0.644 kB / 0.365 kB | 1.660 kB / 0.599 kB | **0.148 kB (77.0% smaller)** / **0.144 kB (60.5% smaller)** |
| `and` | **0.644 kB (61.2% smaller)** / **0.365 kB (39.1% smaller)** | 1.660 kB / 0.599 kB | — |
| `append` | **0.073 kB (53.2% smaller)** / **0.089 kB (38.6% smaller)** | 0.310 kB / 0.222 kB | 0.156 kB / 0.145 kB |
| `applyTo` | 0.039 kB / 0.059 kB | — | — |
| `assign` | 3.355 kB / 1.491 kB | **0.816 kB (75.7% smaller)** / **0.400 kB (73.2% smaller)** | — |
| `callProp` | **0.053 kB (28.4% smaller)** / **0.069 kB (24.2% smaller)** | 0.074 kB / 0.091 kB | — |
| `compose` | **0.477 kB (34.3% smaller)** / **0.267 kB (28.6% smaller)** | 0.726 kB / 0.374 kB | — |
| `countBy` | 2.075 kB / 0.987 kB | — | **0.152 kB (92.7% smaller)** / **0.145 kB (85.3% smaller)** |
| `defaultsDeep` | **0.431 kB (48.6% smaller)** / **0.276 kB (34.8% smaller)** | 0.839 kB / 0.423 kB | — |
| `differenceWith` | 3.359 kB / 1.456 kB | **1.384 kB (58.8% smaller)** / **0.618 kB (57.6% smaller)** | — |
| `eq` / `equals` | **0.375 kB (78.8% smaller)** / **0.257 kB (58.3% smaller)** | 1.771 kB / 0.616 kB | 1.948 kB / 0.886 kB |
| `eq` | **0.375 kB (78.8% smaller)** / **0.257 kB (58.3% smaller)** | 1.771 kB / 0.616 kB | — |
| `every` / `all` | 1.531 kB / 0.756 kB | 1.563 kB / 0.695 kB | **0.141 kB (90.8% smaller)** / **0.140 kB (79.9% smaller)** |
| `every` | **1.531 kB (2.0% smaller)** / 0.756 kB | 1.563 kB / **0.695 kB (8.1% smaller)** | — |
| `filter` | 2.105 kB / 0.980 kB | 3.189 kB / 1.224 kB | **0.208 kB (90.1% smaller)** / **0.190 kB (80.6% smaller)** |
| `filter` / `filterAsync` | 2.105 kB / 0.980 kB | 3.189 kB / 1.224 kB | **0.166 kB (92.1% smaller)** / **0.158 kB (83.9% smaller)** |
| `filterOut` / `reject` | 2.441 kB / 1.106 kB | 3.679 kB / 1.378 kB | **0.247 kB (89.9% smaller)** / **0.206 kB (81.4% smaller)** |
| `filterOut` | **2.441 kB (33.7% smaller)** / **1.106 kB (19.7% smaller)** | 3.679 kB / 1.378 kB | — |
| `find` | 1.494 kB / 0.718 kB | 1.329 kB / 0.505 kB | **0.148 kB (88.9% smaller)** / **0.144 kB (71.5% smaller)** |
| `findIndex` | 1.434 kB / 0.708 kB | 0.614 kB / 0.307 kB | **0.151 kB (75.4% smaller)** / **0.147 kB (52.1% smaller)** |
| `first` / `head` | **0.036 kB (10.0% smaller)** / **0.056 kB (6.7% smaller)** | 0.040 kB / 0.060 kB | 0.113 kB / 0.124 kB |
| `flatMap` | 2.895 kB / 1.311 kB | 7.111 kB / 2.202 kB | **0.109 kB (96.2% smaller)** / **0.122 kB (90.7% smaller)** |
| `flatten` | 0.751 kB / 0.438 kB | 7.217 kB / 2.236 kB | **0.167 kB (77.8% smaller)** / **0.156 kB (64.4% smaller)** |
| `forEach` | **2.156 kB (4.5% smaller)** / 1.008 kB | 2.257 kB / **0.779 kB (22.7% smaller)** | — |
| `forEach.series` | **2.156 kB (4.5% smaller)** / 1.008 kB | 2.257 kB / **0.779 kB (22.7% smaller)** | — |
| `get` / `path` | 0.393 kB / 0.278 kB | 1.144 kB / 0.566 kB | **0.299 kB (23.9% smaller)** / **0.226 kB (18.7% smaller)** |
| `groupBy` | 2.044 kB / 0.950 kB | 3.228 kB / 1.069 kB | **0.237 kB (88.4% smaller)** / **0.184 kB (80.6% smaller)** |
| `gt` | **0.308 kB (82.5% smaller)** / **0.225 kB (63.4% smaller)** | 1.755 kB / 0.614 kB | — |
| `gte` | **0.310 kB (82.4% smaller)** / **0.226 kB (63.3% smaller)** | 1.757 kB / 0.616 kB | — |
| `has` | **0.102 kB (37.4% smaller)** / **0.112 kB (22.2% smaller)** | 0.163 kB / 0.144 kB | — |
| `identity` | **0.034 kB (10.5% smaller)** / **0.054 kB (6.9% smaller)** | 0.038 kB / 0.058 kB | — |
| `includes` | **0.170 kB (32.0% smaller)** / **0.141 kB (23.8% smaller)** | 0.250 kB / 0.185 kB | 2.081 kB / 0.928 kB |
| `indexBy` | 1.959 kB / 0.932 kB | — | **0.173 kB (91.2% smaller)** / **0.163 kB (82.5% smaller)** |
| `intersectionWith` | 2.009 kB / 0.945 kB | — | **0.290 kB (85.6% smaller)** / **0.215 kB (77.2% smaller)** |
| `isDeepEqual` / `equals` | **0.467 kB (68.6% smaller)** / **0.285 kB (54.6% smaller)** | 1.488 kB / 0.628 kB | 1.948 kB / 0.886 kB |
| `isEmpty` | 0.287 kB / 0.195 kB | **0.226 kB (21.3% smaller)** / **0.171 kB (12.3% smaller)** | — |
| `isFunction` | **0.055 kB (6.8% smaller)** / **0.070 kB (5.4% smaller)** | 0.059 kB / 0.074 kB | — |
| `isIn` / `includes` | **0.186 kB (67.8% smaller)** / **0.149 kB (54.2% smaller)** | 0.578 kB / 0.325 kB | 2.081 kB / 0.928 kB |
| `isObject` | **0.098 kB (8.4% smaller)** / **0.104 kB (9.6% smaller)** | 0.107 kB / 0.115 kB | — |
| `isPlainObject` | 0.145 kB / 0.118 kB | — | — |
| `isString` | **0.072 kB (30.8% smaller)** / **0.082 kB (26.8% smaller)** | 0.104 kB / 0.112 kB | — |
| `keys` | **0.102 kB (tie)** / **0.110 kB (1.8% smaller)** | **0.102 kB (tie)** / 0.112 kB | — |
| `last` | **0.044 kB (58.9% smaller)** / **0.064 kB (45.8% smaller)** | 0.107 kB / 0.118 kB | 0.131 kB / 0.132 kB |
| `lt` | **0.308 kB (82.5% smaller)** / **0.225 kB (63.5% smaller)** | 1.755 kB / 0.616 kB | — |
| `lte` | **0.310 kB (82.4% smaller)** / **0.226 kB (63.4% smaller)** | 1.757 kB / 0.617 kB | — |
| `map` | 2.402 kB / 1.132 kB | 9.117 kB / 2.727 kB | **0.176 kB (92.7% smaller)** / **0.154 kB (86.4% smaller)** |
| `map` / `mapParallelAsync` | 2.402 kB / 1.132 kB | 9.117 kB / 2.727 kB | **0.263 kB (89.1% smaller)** / **0.213 kB (81.2% smaller)** |
| `map.call` | **2.402 kB (73.7% smaller)** / **1.132 kB (58.5% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.entries` | **2.402 kB (73.7% smaller)** / **1.132 kB (58.5% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.pool` | **2.402 kB (73.7% smaller)** / **1.132 kB (58.5% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.pool` / `mapParallelAsync` | 2.402 kB / 1.132 kB | 9.117 kB / 2.727 kB | **0.263 kB (89.1% smaller)** / **0.213 kB (81.2% smaller)** |
| `map.series` | **2.402 kB (73.7% smaller)** / **1.132 kB (58.5% smaller)** | 9.117 kB / 2.727 kB | — |
| `map.series` / `mapAsync` | 2.402 kB / 1.132 kB | 9.117 kB / 2.727 kB | **0.155 kB (93.5% smaller)** / **0.150 kB (86.7% smaller)** |
| `maxBy` | 1.710 kB / 0.848 kB | 1.302 kB / 0.631 kB | **0.100 kB (92.3% smaller)** / **0.114 kB (81.9% smaller)** |
| `memoize` | 0.439 kB / 0.302 kB | — | — |
| `mergeWith` | 2.355 kB / 1.071 kB | — | — |
| `minBy` | 2.091 kB / 1.027 kB | — | **0.100 kB (95.2% smaller)** / **0.113 kB (89.0% smaller)** |
| `noop` | **0.032 kB (23.8% smaller)** / **0.052 kB (16.1% smaller)** | 0.042 kB / 0.062 kB | — |
| `not` / `complement` | 0.220 kB / 0.171 kB | 0.723 kB / 0.355 kB | **0.102 kB (53.6% smaller)** / **0.111 kB (35.1% smaller)** |
| `not` | **0.220 kB (69.6% smaller)** / **0.171 kB (51.8% smaller)** | 0.723 kB / 0.355 kB | — |
| `objOf` | **0.042 kB (55.3% smaller)** / **0.062 kB (42.6% smaller)** | — | 0.094 kB / 0.108 kB |
| `omit` | 0.710 kB / 0.417 kB | 1.350 kB / 0.644 kB | **0.365 kB (48.6% smaller)** / **0.261 kB (37.4% smaller)** |
| `or` / `anyPass` | 0.643 kB / 0.364 kB | 1.656 kB / 0.594 kB | **0.147 kB (77.1% smaller)** / **0.143 kB (60.7% smaller)** |
| `or` | **0.643 kB (61.2% smaller)** / **0.364 kB (38.7% smaller)** | 1.656 kB / 0.594 kB | — |
| `partition` | 1.733 kB / 0.821 kB | — | **0.178 kB (89.7% smaller)** / **0.162 kB (80.3% smaller)** |
| `pick` | 0.557 kB / 0.390 kB | 1.275 kB / 0.644 kB | **0.294 kB (47.2% smaller)** / **0.230 kB (41.0% smaller)** |
| `pipe` | **0.358 kB (49.7% smaller)** / **0.235 kB (36.1% smaller)** | 0.712 kB / 0.368 kB | 1.428 kB / 0.517 kB |
| `pipe` / `pipeAsync` | 0.358 kB / **0.235 kB (8.6% smaller)** | 0.712 kB / 0.368 kB | **0.355 kB (0.8% smaller)** / 0.257 kB |
| `pluck` | 2.766 kB / 1.301 kB | 9.913 kB / 3.051 kB | **0.148 kB (94.6% smaller)** / **0.147 kB (88.7% smaller)** |
| `prepend` | **0.077 kB (23.0% smaller)** / **0.093 kB (18.4% smaller)** | 0.311 kB / 0.221 kB | 0.100 kB / 0.114 kB |
| `reduce` | 1.327 kB / 0.658 kB | 2.988 kB / 0.966 kB | **0.238 kB (82.1% smaller)** / **0.202 kB (69.3% smaller)** |
| `reduceRight` | 1.244 kB / 0.587 kB | — | — |
| `reject` | 0.048 kB / 0.064 kB | — | — |
| `scan` | 1.481 kB / 0.724 kB | — | — |
| `set` / `modifyPath` | **0.580 kB (0.7% smaller)** / 0.372 kB | 1.130 kB / 0.575 kB | 0.584 kB / **0.359 kB (3.5% smaller)** |
| `set` | **0.580 kB (48.7% smaller)** / **0.372 kB (35.3% smaller)** | 1.130 kB / 0.575 kB | — |
| `size` | **0.171 kB (18.2% smaller)** / **0.153 kB (5.6% smaller)** | 0.209 kB / 0.162 kB | — |
| `some` / `any` | 1.166 kB / 0.624 kB | 1.467 kB / 0.641 kB | **0.145 kB (87.6% smaller)** / **0.142 kB (77.2% smaller)** |
| `some` | **1.166 kB (20.5% smaller)** / **0.624 kB (2.7% smaller)** | 1.467 kB / 0.641 kB | — |
| `sortBy` | 2.522 kB / 1.203 kB | — | **0.194 kB (92.3% smaller)** / **0.165 kB (86.3% smaller)** |
| `switchCase` / `switcher` | **0.469 kB (27.2% smaller)** / **0.316 kB (11.5% smaller)** | 1.714 kB / 0.649 kB | 0.644 kB / 0.357 kB |
| `switchCase` | **0.469 kB (72.6% smaller)** / **0.316 kB (51.3% smaller)** | 1.714 kB / 0.649 kB | — |
| `tap` | 0.435 kB / 0.269 kB | 1.447 kB / 0.568 kB | **0.091 kB (79.1% smaller)** / **0.104 kB (61.3% smaller)** |
| `tap.if` | **0.435 kB (69.9% smaller)** / **0.269 kB (52.6% smaller)** | 1.447 kB / 0.568 kB | — |
| `trace` | **0.191 kB (88.1% smaller)** / **0.157 kB (75.1% smaller)** | 1.607 kB / 0.631 kB | — |
| `Transducer.filter` | **0.851 kB (76.2% smaller)** / **0.452 kB (60.2% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.flatMap` | **0.851 kB (76.2% smaller)** / **0.452 kB (60.2% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.forEach` | **0.851 kB (76.2% smaller)** / **0.452 kB (60.2% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.map` | **0.851 kB (76.2% smaller)** / **0.452 kB (60.2% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.passthrough` | **0.851 kB (76.2% smaller)** / **0.452 kB (60.2% smaller)** | 3.575 kB / 1.137 kB | — |
| `Transducer.tryCatch` | **0.851 kB (76.2% smaller)** / **0.452 kB (60.2% smaller)** | 3.575 kB / 1.137 kB | — |
| `transform` | **2.347 kB (46.1% smaller)** / **0.999 kB (30.1% smaller)** | 4.352 kB / 1.429 kB | — |
| `tryCatch` | 0.492 kB / 0.287 kB | 0.765 kB / 0.380 kB | **0.123 kB (75.0% smaller)** / **0.119 kB (58.5% smaller)** |
| `unionWith` | 1.846 kB / 0.864 kB | 2.098 kB / 0.829 kB | **0.149 kB (91.9% smaller)** / **0.146 kB (82.4% smaller)** |
| `uniq` | **0.044 kB (65.4% smaller)** / **0.064 kB (51.1% smaller)** | 0.127 kB / 0.131 kB | 2.411 kB / 1.057 kB |
| `uniqBy` | **2.017 kB (16.2% smaller)** / **0.962 kB (8.7% smaller)** | — | 2.407 kB / 1.054 kB |
| `unless` | 0.281 kB / 0.206 kB | 0.442 kB / 0.228 kB | **0.099 kB (64.8% smaller)** / **0.111 kB (46.1% smaller)** |
| `values` | **0.110 kB (tie)** / **0.112 kB (1.8% smaller)** | **0.110 kB (tie)** / 0.114 kB | — |
| `when` | 0.279 kB / 0.202 kB | 0.440 kB / 0.227 kB | **0.097 kB (65.2% smaller)** / **0.109 kB (46.0% smaller)** |
