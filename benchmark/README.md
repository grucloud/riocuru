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
| Sync wins across comparable workloads | 32 | 29 | 29 |
| Sync wins across 39 three-way comparisons | 10 | 6 | 23 |
| Async workloads | 63 | 46 | 6 |
| Async wins across comparable workloads | 29 | 16 | 1 |
| Async wins across 6 three-way comparisons | 2 | 3 | 1 |
| Shared imports, min / gzip | 15.447 kB / 5.644 kB | 64.649 kB / 14.538 kB | **8.213 kB (46.8% smaller)** / **2.898 kB (48.7% smaller)** |

## Runtime

Median microseconds per call. Bold percentages compare the winner with the runner-up using unrounded measurements. Faster means more calls per second. Ties and single-library results earn no wins. Small gaps can change between runs. A dash means no comparable direct API was measured. The second name after a slash identifies Rambda’s equivalent. Counts give each operation equal weight.

### Sync

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | 0.04007 µs | **0.03570 µs (12.2% faster)** | — |
| `all.series` | **0.03171 µs (34.9% faster)** | 0.04276 µs | — |
| `and` / `allPass` | 0.02641 µs | 0.03668 µs | **0.01692 µs (56.1% faster)** |
| `append` | **0.41423 µs (108.5% faster)** | 1.497 µs | 0.86377 µs |
| `applyTo` | 0.00396 µs | — | — |
| `assign` | **0.03395 µs (42.8% faster)** | 0.04848 µs | — |
| `at` | 0.00419 µs | — | — |
| `callProp` | **0.01610 µs (0.1% faster)** | 0.01611 µs | — |
| `compose` | 0.01621 µs | **0.01380 µs (17.5% faster)** | — |
| `countBy` | **19.999 µs (32.2% faster)** | — | 26.443 µs |
| `defaultsDeep` | 0.09419 µs | **0.04588 µs (105.3% faster)** | — |
| `differenceWith` | **1056.375 µs (15.4% faster)** | 1218.916 µs | — |
| `drop` | 0.13346 µs | — | **0.12608 µs (5.9% faster)** |
| `endsWith` | 0.01372 µs | — | — |
| `eq` / `equals` | **0.02110 µs (6.1% faster)** | 0.02239 µs | 0.05199 µs |
| `every` / `all` | 4.557 µs | 7.710 µs | **0.63623 µs (616.2% faster)** |
| `filter` | 16.764 µs | 20.345 µs | **15.031 µs (11.5% faster)** |
| `filter.deep` | 132.839 µs | — | — |
| `filterOut` / `reject` | 16.691 µs | 24.881 µs | **11.136 µs (49.9% faster)** |
| `filterOut.deep` | 156.318 µs | — | — |
| `find` | 4.761 µs | 4.473 µs | **0.63426 µs (605.2% faster)** |
| `findIndex` | 4.468 µs | 4.792 µs | **0.78215 µs (471.2% faster)** |
| `first` / `head` | 0.00645 µs | **0.00427 µs (2.5% faster)** | 0.00438 µs |
| `flatMap` | 20.489 µs | **19.097 µs (7.3% faster)** | 23.059 µs |
| `flatten` | 8.150 µs | **7.863 µs (3.7% faster)** | 14.994 µs |
| `forEach` | 5.797 µs | **4.120 µs (40.7% faster)** | — |
| `forEach.series` | 5.478 µs | **4.061 µs (34.9% faster)** | — |
| `get` / `path` | **0.01869 µs (28.2% faster)** | 0.02396 µs | 0.09534 µs |
| `groupBy` | **13.493 µs (10.1% faster)** | 15.451 µs | 14.857 µs |
| `gt` | **0.02109 µs (4.8% faster)** | 0.02211 µs | — |
| `gte` | **0.02106 µs (3.3% faster)** | 0.02175 µs | — |
| `has` | 0.00974 µs | **0.00415 µs (134.9% faster)** | — |
| `identity` | 0.00377 µs | **0.00376 µs (0.1% faster)** | — |
| `includes` | **0.47058 µs (1.7% faster)** | 0.47862 µs | 59.883 µs |
| `indexBy` | **37.786 µs (87.2% faster)** | — | 70.750 µs |
| `intersectionWith` | 1046.834 µs | — | **316.917 µs (230.3% faster)** |
| `isDeepEqual` / `equals` | 0.16192 µs | **0.09762 µs (65.9% faster)** | 0.23719 µs |
| `isEmpty` | 0.02024 µs | **0.00777 µs (160.5% faster)** | — |
| `isFunction` | 0.00402 µs | **0.00400 µs (0.6% faster)** | — |
| `isIn` / `includes` | **0.48535 µs (20.6% faster)** | 0.58512 µs | 59.883 µs |
| `isObject` | **0.00441 µs (13.4% faster)** | 0.00500 µs | — |
| `isPlainObject` | 0.01402 µs | — | — |
| `isString` | 0.00406 µs | **0.00400 µs (1.3% faster)** | — |
| `join` | **11.229 µs (0.3% faster)** | — | 11.262 µs |
| `keys` | 0.01172 µs | **0.01128 µs (3.9% faster)** | — |
| `last` | 0.00606 µs | **0.00433 µs (0.2% faster)** | 0.00434 µs |
| `lazy` | 24.200 µs | — | — |
| `lt` | **0.02154 µs (3.2% faster)** | 0.02223 µs | — |
| `lte` | **0.02153 µs (2.8% faster)** | 0.02214 µs | — |
| `map` | 9.554 µs | 9.409 µs | **1.326 µs (609.9% faster)** |
| `map → filter → first` | 26.760 µs | 29.917 µs | **17.066 µs (56.8% faster)** |
| `map → filter → first, lazy` | 0.62378 µs | — | — |
| `map → filter → reduce` | 30.844 µs | 33.932 µs | **19.191 µs (60.7% faster)** |
| `map → filter → reduce, lazy` | 88.349 µs | — | — |
| `map → filter → take(10)` | 26.303 µs | 30.303 µs | **16.738 µs (57.1% faster)** |
| `map → filter → take(10), lazy` | 1.922 µs | — | — |
| `map.call` | 10.559 µs | **9.690 µs (9.0% faster)** | — |
| `map.deep` | 124.802 µs | — | — |
| `map.entries` | 0.21587 µs | **0.07771 µs (177.8% faster)** | — |
| `map.pool` | **5.386 µs (62.4% faster)** | 8.745 µs | — |
| `map.series` | **5.389 µs (64.3% faster)** | 8.856 µs | — |
| `match` | **0.44681 µs (1.8% faster)** | — | 0.45482 µs |
| `maxBy` | **5.018 µs (17.9% faster)** | 17.245 µs | 5.916 µs |
| `memoize` | 0.01118 µs | — | — |
| `mergeWith` | 0.58765 µs | — | — |
| `minBy` | 7.199 µs | — | **5.687 µs (26.6% faster)** |
| `noop` | **0.00378 µs (0.5% faster)** | 0.00380 µs | — |
| `not` / `complement` | 0.02138 µs | 0.02222 µs | **0.01117 µs (91.3% faster)** |
| `objOf` | **0.00711 µs (0.5% faster)** | — | 0.00715 µs |
| `omit` | 0.06970 µs | 0.18815 µs | **0.04306 µs (61.9% faster)** |
| `or` / `anyPass` | 0.02285 µs | 0.03311 µs | **0.01377 µs (66.0% faster)** |
| `partition` | 7.292 µs | — | **3.007 µs (142.5% faster)** |
| `pick` | 0.06246 µs | 0.08761 µs | **0.05112 µs (22.2% faster)** |
| `pipe` | **0.02566 µs (12.1% faster)** | 0.02876 µs | 0.06754 µs |
| `pluck` | 17.651 µs | 11.992 µs | **8.269 µs (45.0% faster)** |
| `pluck.deep` | 37.677 µs | — | — |
| `prepend` | 0.52048 µs | 3.085 µs | **0.50400 µs (3.3% faster)** |
| `reduce` | 8.098 µs | 8.059 µs | **4.438 µs (81.6% faster)** |
| `reduceRight` | 2.806 µs | — | — |
| `replace` | **0.03082 µs (0.1% faster)** | — | 0.03084 µs |
| `replaceAll` | 0.45036 µs | — | **0.35634 µs (26.4% faster)** |
| `scan` | 24.057 µs | — | — |
| `set` / `modifyPath` | **0.03974 µs (3.8% faster)** | 0.04126 µs | 0.22875 µs |
| `size` | 0.01299 µs | **0.00738 µs (75.9% faster)** | — |
| `slice` | 0.03795 µs | — | — |
| `some` / `any` | 4.804 µs | 7.500 µs | **0.63541 µs (656.0% faster)** |
| `sortBy` | **25.326 µs (259.5% faster)** | — | 91.047 µs |
| `sortKeys` | 29.797 µs | — | — |
| `sortKeys.deep` | 138.229 µs | — | — |
| `sortKeys.with` | 27.779 µs | — | — |
| `split` | 0.80330 µs | — | **0.80302 µs (<0.1% faster)** |
| `startsWith` | 0.01074 µs | — | — |
| `switchCase` / `switcher` | **0.02622 µs (1.0% faster)** | 0.02648 µs | 0.03042 µs |
| `take` | **0.16060 µs (314.7% faster)** | — | 0.66596 µs |
| `tap` | 0.01305 µs | 0.01470 µs | **0.00374 µs (249.4% faster)** |
| `tap.if` | 0.02914 µs | **0.02478 µs (17.6% faster)** | — |
| `toLowerCase` | 0.07889 µs | — | — |
| `toUpperCase` | 0.08737 µs | — | — |
| `trace` | **0.01677 µs (9.9% faster)** | 0.01843 µs | — |
| `Transducer.filter` | 41.988 µs | **20.161 µs (108.3% faster)** | — |
| `Transducer.flatMap` | 37.124 µs | **12.721 µs (191.8% faster)** | — |
| `Transducer.forEach` | 26.004 µs | **8.245 µs (215.4% faster)** | — |
| `Transducer.map` | 29.374 µs | **12.684 µs (131.6% faster)** | — |
| `Transducer.passthrough` | 4.773 µs | **4.755 µs (0.4% faster)** | — |
| `Transducer.tryCatch` | 42.405 µs | **13.229 µs (220.6% faster)** | — |
| `transform` | 36.074 µs | **17.480 µs (106.4% faster)** | — |
| `trim` | 0.01098 µs | — | — |
| `tryCatch` | 0.01463 µs | 0.01569 µs | **0.00389 µs (275.7% faster)** |
| `unionWith` | 2275.000 µs | 2561.833 µs | **1583.250 µs (43.7% faster)** |
| `uniq` | 12.567 µs | **12.397 µs (1.4% faster)** | 46.187 µs |
| `uniqBy` | **30.644 µs (56.6% faster)** | — | 47.995 µs |
| `unless` | 0.01889 µs | 0.00870 µs | **0.00825 µs (5.5% faster)** |
| `values` | 0.01594 µs | **0.01551 µs (2.8% faster)** | — |
| `values.deep` | 29.898 µs | — | — |
| `when` | 0.02128 µs | 0.00905 µs | **0.00883 µs (2.5% faster)** |

### Async

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| `all` | **0.20224 µs (0.6% faster)** | 0.20343 µs | — |
| `all.series` | **0.28377 µs (28.4% faster)** | 0.36425 µs | — |
| `and` | **0.13759 µs (32.2% faster)** | 0.18197 µs | — |
| `applyTo` | 0.03879 µs | — | — |
| `assign` | **0.10029 µs (309.4% faster)** | 0.41056 µs | — |
| `compose` | 0.09998 µs | **0.09230 µs (8.3% faster)** | — |
| `countBy` | 109.974 µs | — | — |
| `differenceWith` | **43.195 µs (2456.7% faster)** | 1104.375 µs | — |
| `eq` | **0.24072 µs (2.2% faster)** | 0.24612 µs | — |
| `every` | **26.300 µs (88.3% faster)** | 49.519 µs | — |
| `filter` / `filterAsync` | 56.924 µs | **45.339 µs (14.2% faster)** | 51.776 µs |
| `filter.deep` | 152.198 µs | — | — |
| `filterOut` | **56.092 µs (43.5% faster)** | 80.490 µs | — |
| `filterOut.deep` | 172.828 µs | — | — |
| `find` | **27.035 µs (8.0% faster)** | 29.204 µs | — |
| `findIndex` | **26.357 µs (9.8% faster)** | 28.945 µs | — |
| `flatMap` | **66.297 µs (4.3% faster)** | 69.130 µs | — |
| `forEach` | **40.595 µs (9.2% faster)** | 44.334 µs | — |
| `forEach.series` | 36.101 µs | **31.708 µs (13.9% faster)** | — |
| `groupBy` | **41.234 µs (98.6% faster)** | 81.885 µs | — |
| `gt` | 0.24163 µs | **0.22980 µs (5.1% faster)** | — |
| `gte` | 0.23231 µs | **0.23075 µs (0.7% faster)** | — |
| `indexBy` | 116.990 µs | — | — |
| `intersectionWith` | 46.309 µs | — | — |
| `lazyAsync` | 164.891 µs | — | — |
| `lt` | 0.23126 µs | **0.23033 µs (0.4% faster)** | — |
| `lte` | **0.23334 µs (1.7% faster)** | 0.23725 µs | — |
| `map` / `mapParallelAsync` | **40.447 µs (1.3% faster)** | 44.720 µs | 40.987 µs |
| `map → filter → reduce` | 62.469 µs | 69.745 µs | **59.146 µs (5.6% faster)** |
| `map.call` | **41.609 µs (7.8% faster)** | 44.848 µs | — |
| `map.deep` | 134.063 µs | — | — |
| `map.entries` | **0.48390 µs (118.7% faster)** | 1.059 µs | — |
| `map.pool` / `mapParallelAsync` | **37.222 µs (51.3% faster)** | 153.271 µs | 56.302 µs |
| `map.series` / `mapAsync` | 35.833 µs | **33.908 µs (5.7% faster)** | 42.047 µs |
| `maxBy` | 85.573 µs | — | — |
| `memoize` | 0.03604 µs | — | — |
| `minBy` | 85.453 µs | — | — |
| `not` | 0.07236 µs | **0.07145 µs (1.3% faster)** | — |
| `or` | **0.13614 µs (31.1% faster)** | 0.17851 µs | — |
| `partition` | 36.178 µs | — | — |
| `pipe` / `pipeAsync` | 0.11807 µs | **0.11003 µs (7.3% faster)** | 0.28583 µs |
| `reduce` | **40.779 µs (1.7% faster)** | 41.492 µs | — |
| `reduceRight` | 31.917 µs | — | — |
| `reject` | 0.35659 µs | — | — |
| `scan` | 72.646 µs | — | — |
| `set` | **0.11437 µs (10.8% faster)** | 0.12671 µs | — |
| `some` | **30.262 µs (56574.2% faster)** | 17150.583 µs | — |
| `sortBy` | 112.849 µs | — | — |
| `switchCase` | **0.12298 µs (19.1% faster)** | 0.14644 µs | — |
| `tap` | 0.07095 µs | **0.07093 µs (<0.1% faster)** | — |
| `tap.if` | **0.14478 µs (13.4% faster)** | 0.16412 µs | — |
| `Transducer.filter` | 97.302 µs | **97.031 µs (0.3% faster)** | — |
| `Transducer.flatMap` | 104.838 µs | **93.083 µs (12.6% faster)** | — |
| `Transducer.forEach` | 78.958 µs | **64.193 µs (23.0% faster)** | — |
| `Transducer.map` | **77.411 µs (86.1% faster)** | 144.073 µs | — |
| `Transducer.passthrough` | **40.568 µs (0.8% faster)** | 40.884 µs | — |
| `Transducer.tryCatch` | **107.750 µs (56.1% faster)** | 168.182 µs | — |
| `transform` | 106.276 µs | **90.896 µs (16.9% faster)** | — |
| `tryCatch` | 0.07179 µs | **0.06963 µs (3.1% faster)** | — |
| `unionWith` | **98.786 µs (38.1% faster)** | 136.396 µs | — |
| `uniqBy` | 115.839 µs | — | — |
| `unless` | **0.07734 µs (0.7% faster)** | 0.07789 µs | — |
| `when` | 0.07970 µs | **0.07312 µs (9.0% faster)** | — |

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
