# Riocuru, Rubico and Rambda

Run from the repository root with Node 26.

```sh
npm ci --prefix benchmark
npm run bench
```

Node v26.15.1, Apple M2. Riocuru working tree (package 0.23.0), Rubico 2.24.0, Rambda 11.4.0.

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| Sync workloads | 115 | 75 | 54 |
| Sync wins across comparable workloads | 44 | 20 | 26 |
| Sync wins across 39 three-way comparisons | 15 | 5 | 19 |
| Async workloads | 63 | 46 | 6 |
| Async wins across comparable workloads | 35 | 10 | 1 |
| Async wins across 6 three-way comparisons | 2 | 3 | 1 |
| Shared imports, minified | 15.81 kB | 64.65 kB | **8.21 kB (48% smaller)** |
| Shared imports, gzipped | 5.76 kB | 14.54 kB | **2.90 kB (50% smaller)** |

## Results

Each cell has three lines: the median time of a sync call, the median time of an async call and the minified size (1 kB = 1,000 bytes). The best of the three libraries is in bold for each of these values, with its margin over the second best: 100% faster means half the time, 50% smaller means half the size. A dash means that no comparable direct API was measured, or no size for a composite pipeline. The second name after a slash is Rambda’s equivalent. Its async ones are `filterAsync` for `filter`, `mapParallelAsync` for `map`, `mapParallelAsync` for `map.pool`, `mapAsync` for `map.series`, `pipeAsync` for `pipe`. Small gaps can change between runs.

| Function | Riocuru | Rubico | Rambda |
|---|---|---|---|
| `all` | **0.0323 µs (1% faster)**<br>0.209 µs<br>4.33 kB | 0.0328 µs<br>**0.209 µs (<1% faster)**<br>**3.18 kB (26% smaller)** | — |
| `all.series` | **0.0242 µs (93% faster)**<br>**0.252 µs (23% faster)**<br>4.33 kB | 0.0468 µs<br>0.309 µs<br>**3.18 kB (26% smaller)** | — |
| `and` / `allPass` | 0.0293 µs<br>**0.139 µs (27% faster)**<br>0.64 kB | 0.0261 µs<br>0.177 µs<br>1.66 kB | **0.0142 µs (84% faster)**<br>—<br>**0.15 kB (77% smaller)** |
| `append` | **0.440 µs (91% faster)**<br>—<br>0.56 kB | 0.865 µs<br>—<br>0.31 kB | 0.839 µs<br>—<br>**0.16 kB (50% smaller)** |
| `applyTo` | 0.00393 µs<br>0.0333 µs<br>0.04 kB | — | — |
| `assign` | **0.0396 µs (7% faster)**<br>**0.0991 µs (325% faster)**<br>4.49 kB | 0.0423 µs<br>0.422 µs<br>**0.82 kB (82% smaller)** | — |
| `at` | 0.00409 µs<br>—<br>0.04 kB | — | — |
| `callProp` | **0.0162 µs (<1% faster)**<br>—<br>**0.05 kB (28% smaller)** | 0.0162 µs<br>—<br>0.07 kB | — |
| `compose` | 0.00966 µs<br>0.103 µs<br>**0.48 kB (34% smaller)** | **0.00744 µs (30% faster)**<br>**0.0948 µs (9% faster)**<br>0.73 kB | — |
| `countBy` | **8.49 µs (168% faster)**<br>102 µs<br>2.26 kB | — | 22.7 µs<br>—<br>**0.15 kB (93% smaller)** |
| `defaultsDeep` | 0.105 µs<br>—<br>**0.53 kB (37% smaller)** | **0.0553 µs (89% faster)**<br>—<br>0.84 kB | — |
| `differenceWith` | **370 µs (9% faster)**<br>**41.2 µs (2832% faster)**<br>5.33 kB | 403 µs<br>1208 µs<br>**1.38 kB (74% smaller)** | — |
| `drop` | 0.134 µs<br>—<br>1.04 kB | — | **0.122 µs (10% faster)**<br>—<br>**0.10 kB (90% smaller)** |
| `endsWith` | 0.0168 µs<br>—<br>0.06 kB | — | — |
| `eq` / `equals` | **0.0105 µs (30% faster)**<br>**0.227 µs (3% faster)**<br>**0.38 kB (79% smaller)** | 0.0137 µs<br>0.233 µs<br>1.77 kB | 0.101 µs<br>—<br>1.95 kB |
| `every` / `all` | **0.484 µs (<1% faster)**<br>**28.3 µs (104% faster)**<br>1.62 kB | 0.618 µs<br>57.7 µs<br>1.56 kB | 0.485 µs<br>—<br>**0.14 kB (91% smaller)** |
| `filter` | 1.52 µs<br>45.1 µs<br>3.30 kB | 1.76 µs<br>**37.7 µs (18% faster)**<br>3.19 kB | **1.48 µs (3% faster)**<br>44.3 µs<br>**0.21 kB (93% smaller)** |
| `filter.deep` | 139 µs<br>134 µs<br>3.30 kB | — | — |
| `filterOut` / `reject` | 5.84 µs<br>**46.1 µs (51% faster)**<br>3.67 kB | 11.8 µs<br>69.5 µs<br>3.68 kB | **2.13 µs (175% faster)**<br>—<br>**0.25 kB (93% smaller)** |
| `filterOut.deep` | 59.0 µs<br>76.0 µs<br>3.67 kB | — | — |
| `find` | **0.491 µs (1% faster)**<br>**27.8 µs (2% faster)**<br>1.59 kB | 0.753 µs<br>28.2 µs<br>1.33 kB | 0.497 µs<br>—<br>**0.15 kB (89% smaller)** |
| `findIndex` | **0.488 µs (31% faster)**<br>**27.3 µs (6% faster)**<br>1.53 kB | 0.751 µs<br>28.8 µs<br>0.61 kB | 0.641 µs<br>—<br>**0.15 kB (75% smaller)** |
| `first` / `head` | 0.00564 µs<br>—<br>0.67 kB | **0.00412 µs (4% faster)**<br>—<br>**0.04 kB (65% smaller)** | 0.00427 µs<br>—<br>0.11 kB |
| `flatMap` | **15.4 µs (18% faster)**<br>**65.7 µs (14% faster)**<br>4.07 kB | 18.2 µs<br>74.7 µs<br>7.11 kB | 22.4 µs<br>—<br>**0.11 kB (97% smaller)** |
| `flatten` | **7.82 µs (<1% faster)**<br>—<br>0.99 kB | 7.83 µs<br>—<br>7.22 kB | 15.5 µs<br>—<br>**0.17 kB (83% smaller)** |
| `forEach` | **0.313 µs (62% faster)**<br>50.1 µs<br>3.08 kB | 0.506 µs<br>**45.5 µs (10% faster)**<br>**2.26 kB (27% smaller)** | — |
| `forEach.series` | **0.306 µs (61% faster)**<br>**26.7 µs (7% faster)**<br>3.08 kB | 0.493 µs<br>28.5 µs<br>**2.26 kB (27% smaller)** | — |
| `get` / `path` | **0.0189 µs (42% faster)**<br>—<br>0.39 kB | 0.0269 µs<br>—<br>1.14 kB | 0.109 µs<br>—<br>**0.30 kB (24% smaller)** |
| `groupBy` | **9.79 µs (9% faster)**<br>**56.2 µs (59% faster)**<br>2.23 kB | 10.6 µs<br>89.2 µs<br>3.23 kB | 15.3 µs<br>—<br>**0.24 kB (89% smaller)** |
| `gt` | **0.0125 µs (149% faster)**<br>**0.224 µs (3% faster)**<br>**0.31 kB (82% smaller)** | 0.0310 µs<br>0.232 µs<br>1.75 kB | — |
| `gte` | **0.0131 µs (155% faster)**<br>**0.223 µs (3% faster)**<br>**0.31 kB (82% smaller)** | 0.0332 µs<br>0.229 µs<br>1.76 kB | — |
| `has` | 0.0102 µs<br>—<br>**0.10 kB (37% smaller)** | **0.00418 µs (144% faster)**<br>—<br>0.16 kB | — |
| `identity` | 0.00384 µs<br>—<br>**0.03 kB (11% smaller)** | **0.00376 µs (2% faster)**<br>—<br>0.04 kB | — |
| `includes` | **0.493 µs (1% faster)**<br>—<br>0.92 kB | 0.498 µs<br>—<br>**0.25 kB (73% smaller)** | 72.4 µs<br>—<br>2.08 kB |
| `indexBy` | 35.9 µs<br>114 µs<br>2.14 kB | — | **17.2 µs (109% faster)**<br>—<br>**0.17 kB (92% smaller)** |
| `intersectionWith` | 332 µs<br>54.9 µs<br>2.27 kB | — | **293 µs (13% faster)**<br>—<br>**0.29 kB (87% smaller)** |
| `isDeepEqual` / `equals` | 0.188 µs<br>—<br>**0.47 kB (69% smaller)** | **0.115 µs (64% faster)**<br>—<br>1.49 kB | 0.256 µs<br>—<br>1.95 kB |
| `isEmpty` | 0.0210 µs<br>—<br>0.68 kB | **0.00775 µs (171% faster)**<br>—<br>**0.23 kB (67% smaller)** | — |
| `isFunction` | 0.00401 µs<br>—<br>**0.06 kB (7% smaller)** | **0.00394 µs (2% faster)**<br>—<br>0.06 kB | — |
| `isIn` / `includes` | 0.494 µs<br>—<br>0.94 kB | **0.485 µs (2% faster)**<br>—<br>**0.58 kB (38% smaller)** | 68.2 µs<br>—<br>2.08 kB |
| `isObject` | **0.00441 µs (14% faster)**<br>—<br>**0.10 kB (8% smaller)** | 0.00503 µs<br>—<br>0.11 kB | — |
| `isPlainObject` | 0.0141 µs<br>—<br>0.14 kB | — | — |
| `isString` | 0.00401 µs<br>—<br>**0.07 kB (31% smaller)** | **0.00395 µs (1% faster)**<br>—<br>0.10 kB | — |
| `join` | 11.5 µs<br>—<br>**0.04 kB (56% smaller)** | — | **11.5 µs (1% faster)**<br>—<br>0.09 kB |
| `keys` | 0.0119 µs<br>—<br>0.10 kB | **0.0113 µs (5% faster)**<br>—<br>0.10 kB | — |
| `last` | 0.00578 µs<br>—<br>0.43 kB | **0.00422 µs (1% faster)**<br>—<br>**0.11 kB (18% smaller)** | 0.00427 µs<br>—<br>0.13 kB |
| `lazy` | 23.6 µs<br>—<br>0.91 kB | — | — |
| `lazyAsync` | —<br>165 µs<br>2.03 kB | — | — |
| `lt` | **0.0130 µs (148% faster)**<br>**0.222 µs (4% faster)**<br>**0.31 kB (82% smaller)** | 0.0322 µs<br>0.230 µs<br>1.75 kB | — |
| `lte` | **0.0129 µs (143% faster)**<br>**0.222 µs (3% faster)**<br>**0.31 kB (82% smaller)** | 0.0314 µs<br>0.230 µs<br>1.76 kB | — |
| `map` | 5.29 µs<br>41.4 µs<br>3.54 kB | 9.13 µs<br>**41.1 µs (1% faster)**<br>9.12 kB | **1.06 µs (399% faster)**<br>41.4 µs<br>**0.18 kB (95% smaller)** |
| `map → filter → first` | 7.70 µs<br>—<br>— | 16.6 µs<br>—<br>— | **7.63 µs (1% faster)**<br>—<br>— |
| `map → filter → first, lazy` | 0.652 µs<br>—<br>— | — | — |
| `map → filter → reduce` | **9.62 µs (2% faster)**<br>49.1 µs<br>— | 18.9 µs<br>49.2 µs<br>— | 9.84 µs<br>**43.9 µs (12% faster)**<br>— |
| `map → filter → reduce, lazy` | 120 µs<br>—<br>— | — | — |
| `map → filter → take(10)` | 7.64 µs<br>—<br>— | 16.5 µs<br>—<br>— | **7.32 µs (4% faster)**<br>—<br>— |
| `map → filter → take(10), lazy` | 1.83 µs<br>—<br>— | — | — |
| `map.call` | **6.32 µs (52% faster)**<br>41.6 µs<br>**3.54 kB (61% smaller)** | 9.58 µs<br>**41.5 µs (<1% faster)**<br>9.12 kB | — |
| `map.deep` | 61.1 µs<br>71.8 µs<br>3.54 kB | — | — |
| `map.entries` | 0.186 µs<br>**0.462 µs (150% faster)**<br>**3.54 kB (61% smaller)** | **0.0477 µs (289% faster)**<br>1.16 µs<br>9.12 kB | — |
| `map.pool` / `mapParallelAsync` | **1.09 µs (463% faster)**<br>**38.2 µs (45% faster)**<br>3.54 kB | 6.17 µs<br>154 µs<br>9.12 kB | —<br>55.5 µs<br>**0.26 kB (93% smaller)** |
| `map.series` / `mapAsync` | **1.10 µs (464% faster)**<br>37.6 µs<br>3.54 kB | 6.20 µs<br>**34.2 µs (10% faster)**<br>9.12 kB | —<br>43.7 µs<br>**0.15 kB (96% smaller)** |
| `match` | **0.528 µs (2% faster)**<br>—<br>**0.04 kB (65% smaller)** | — | 0.539 µs<br>—<br>0.12 kB |
| `maxBy` | **1.38 µs (333% faster)**<br>78.1 µs<br>2.17 kB | 17.4 µs<br>—<br>1.30 kB | 5.96 µs<br>—<br>**0.10 kB (92% smaller)** |
| `memoize` | 0.0168 µs<br>0.0375 µs<br>0.44 kB | — | — |
| `mergeWith` | 0.648 µs<br>—<br>2.54 kB | — | — |
| `minBy` | **2.69 µs (115% faster)**<br>75.7 µs<br>2.28 kB | — | 5.79 µs<br>—<br>**0.10 kB (96% smaller)** |
| `noop` | 0.00383 µs<br>—<br>**0.03 kB (24% smaller)** | **0.00381 µs (<1% faster)**<br>—<br>0.04 kB | — |
| `not` / `complement` | 0.0135 µs<br>**0.0621 µs (18% faster)**<br>0.22 kB | 0.0276 µs<br>0.0730 µs<br>0.72 kB | **0.00660 µs (104% faster)**<br>—<br>**0.10 kB (54% smaller)** |
| `objOf` | 0.00782 µs<br>—<br>**0.04 kB (55% smaller)** | — | **0.00740 µs (6% faster)**<br>—<br>0.09 kB |
| `omit` | 0.0753 µs<br>—<br>1.83 kB | 0.209 µs<br>—<br>1.35 kB | **0.0497 µs (51% faster)**<br>—<br>**0.36 kB (73% smaller)** |
| `or` / `anyPass` | 0.0392 µs<br>**0.136 µs (34% faster)**<br>0.64 kB | 0.0493 µs<br>0.183 µs<br>1.66 kB | **0.0210 µs (87% faster)**<br>—<br>**0.15 kB (77% smaller)** |
| `partition` | **2.74 µs (5% faster)**<br>54.8 µs<br>1.92 kB | — | 2.86 µs<br>—<br>**0.18 kB (91% smaller)** |
| `pick` | 0.0614 µs<br>—<br>1.11 kB | 0.104 µs<br>—<br>1.27 kB | **0.0602 µs (2% faster)**<br>—<br>**0.29 kB (74% smaller)** |
| `pipe` | **0.0267 µs (33% faster)**<br>**0.108 µs (3% faster)**<br>**0.36 kB (50% smaller)** | 0.0354 µs<br>0.112 µs<br>0.71 kB | 0.0854 µs<br>0.309 µs<br>1.43 kB |
| `pluck` | 18.1 µs<br>—<br>4.25 kB | 12.1 µs<br>—<br>9.91 kB | **12.0 µs (1% faster)**<br>—<br>**0.15 kB (97% smaller)** |
| `pluck.deep` | 38.8 µs<br>—<br>4.25 kB | — | — |
| `prepend` | 0.527 µs<br>—<br>0.56 kB | 3.09 µs<br>—<br>0.31 kB | **0.510 µs (3% faster)**<br>—<br>**0.10 kB (68% smaller)** |
| `reduce` | 8.97 µs<br>39.8 µs<br>1.51 kB | 5.10 µs<br>**31.6 µs (26% faster)**<br>2.99 kB | **4.49 µs (14% faster)**<br>—<br>**0.24 kB (84% smaller)** |
| `reduceRight` | 0.694 µs<br>29.9 µs<br>1.35 kB | — | — |
| `reject` | —<br>0.363 µs<br>0.05 kB | — | — |
| `replace` | **0.0391 µs (4% faster)**<br>—<br>**0.05 kB (49% smaller)** | — | 0.0405 µs<br>—<br>0.10 kB |
| `replaceAll` | 0.530 µs<br>—<br>**0.06 kB (59% smaller)** | — | **0.406 µs (30% faster)**<br>—<br>0.14 kB |
| `scan` | 28.6 µs<br>57.9 µs<br>1.67 kB | — | — |
| `set` / `modifyPath` | **0.0450 µs (26% faster)**<br>**0.110 µs (25% faster)**<br>**0.58 kB (1% smaller)** | 0.0569 µs<br>0.138 µs<br>1.13 kB | 0.186 µs<br>—<br>0.58 kB |
| `size` | 0.0130 µs<br>—<br>0.56 kB | **0.00742 µs (75% faster)**<br>—<br>**0.21 kB (63% smaller)** | — |
| `slice` | 0.0379 µs<br>—<br>0.05 kB | — | — |
| `some` / `any` | 0.612 µs<br>**31.7 µs (54612% faster)**<br>1.26 kB | 5.08 µs<br>17363 µs<br>1.47 kB | **0.497 µs (23% faster)**<br>—<br>**0.14 kB (88% smaller)** |
| `sortBy` | **34.0 µs (172% faster)**<br>119 µs<br>2.71 kB | — | 92.7 µs<br>—<br>**0.19 kB (93% smaller)** |
| `sortKeys` | 16.8 µs<br>—<br>0.94 kB | — | — |
| `sortKeys.deep` | 82.6 µs<br>—<br>0.94 kB | — | — |
| `sortKeys.with` | 14.9 µs<br>—<br>0.94 kB | — | — |
| `split` | 0.824 µs<br>—<br>**0.05 kB (48% smaller)** | — | **0.818 µs (1% faster)**<br>—<br>0.10 kB |
| `startsWith` | 0.0112 µs<br>—<br>0.06 kB | — | — |
| `switchCase` / `switcher` | 0.0366 µs<br>**0.111 µs (31% faster)**<br>**0.47 kB (27% smaller)** | 0.0456 µs<br>0.146 µs<br>1.71 kB | **0.0290 µs (26% faster)**<br>—<br>0.64 kB |
| `take` | **0.162 µs (280% faster)**<br>—<br>1.04 kB | — | 0.616 µs<br>—<br>**0.27 kB (74% smaller)** |
| `tap` | 0.00882 µs<br>**0.0634 µs (20% faster)**<br>0.43 kB | 0.0204 µs<br>0.0763 µs<br>1.45 kB | **0.00378 µs (133% faster)**<br>—<br>**0.09 kB (79% smaller)** |
| `tap.if` | **0.0280 µs (68% faster)**<br>**0.139 µs (19% faster)**<br>**0.43 kB (70% smaller)** | 0.0470 µs<br>0.165 µs<br>1.45 kB | — |
| `toLowerCase` | 0.0800 µs<br>—<br>0.05 kB | — | — |
| `toUpperCase` | 0.0899 µs<br>—<br>0.05 kB | — | — |
| `trace` | 0.0220 µs<br>—<br>**0.19 kB (88% smaller)** | **0.0211 µs (4% faster)**<br>—<br>1.61 kB | — |
| `Transducer.filter` | **14.7 µs (1% faster)**<br>**87.2 µs (4% faster)**<br>**1.22 kB (66% smaller)** | 14.8 µs<br>90.5 µs<br>3.58 kB | — |
| `Transducer.flatMap` | **5.62 µs (18% faster)**<br>**65.0 µs (10% faster)**<br>**1.22 kB (66% smaller)** | 6.60 µs<br>71.8 µs<br>3.58 kB | — |
| `Transducer.forEach` | **5.28 µs (4% faster)**<br>63.7 µs<br>**1.22 kB (66% smaller)** | 5.51 µs<br>**55.9 µs (14% faster)**<br>3.58 kB | — |
| `Transducer.map` | **4.65 µs (3% faster)**<br>**61.6 µs (117% faster)**<br>**1.22 kB (66% smaller)** | 4.78 µs<br>133 µs<br>3.58 kB | — |
| `Transducer.passthrough` | 4.35 µs<br>**41.3 µs (2% faster)**<br>**1.22 kB (66% smaller)** | **4.32 µs (1% faster)**<br>42.0 µs<br>3.58 kB | — |
| `Transducer.tryCatch` | **4.49 µs (4% faster)**<br>**81.8 µs (86% faster)**<br>**1.22 kB (66% smaller)** | 4.67 µs<br>153 µs<br>3.58 kB | — |
| `transform` | 16.1 µs<br>**92.2 µs (4% faster)**<br>**2.53 kB (42% smaller)** | **13.2 µs (22% faster)**<br>96.2 µs<br>4.35 kB | — |
| `trim` | 0.0132 µs<br>—<br>0.04 kB | — | — |
| `tryCatch` | 0.0166 µs<br>**0.0676 µs (5% faster)**<br>0.49 kB | 0.0221 µs<br>0.0711 µs<br>0.77 kB | **0.00388 µs (327% faster)**<br>—<br>**0.12 kB (75% smaller)** |
| `unionWith` | **738 µs (13% faster)**<br>**98.4 µs (60% faster)**<br>0.60 kB | 833 µs<br>158 µs<br>2.10 kB | 1594 µs<br>—<br>**0.15 kB (75% smaller)** |
| `uniq` | 12.1 µs<br>—<br>**0.04 kB (65% smaller)** | **12.0 µs (1% faster)**<br>—<br>0.13 kB | 49.4 µs<br>—<br>2.41 kB |
| `uniqBy` | **27.5 µs (87% faster)**<br>109 µs<br>**2.20 kB (9% smaller)** | — | 51.6 µs<br>—<br>2.41 kB |
| `unless` | 0.0205 µs<br>0.0802 µs<br>0.28 kB | 0.00882 µs<br>**0.0712 µs (13% faster)**<br>0.44 kB | **0.00840 µs (5% faster)**<br>—<br>**0.10 kB (65% smaller)** |
| `values` | 0.0161 µs<br>—<br>0.50 kB | **0.0156 µs (3% faster)**<br>—<br>**0.11 kB (78% smaller)** | — |
| `values.deep` | 30.7 µs<br>—<br>0.50 kB | — | — |
| `when` | 0.0216 µs<br>**0.0803 µs (2% faster)**<br>0.28 kB | 0.00918 µs<br>0.0823 µs<br>0.44 kB | **0.00904 µs (1% faster)**<br>—<br>**0.10 kB (65% smaller)** |

## Method

- The runner checks every Riocuru function, attached method and Transducer member against its workload inventory. It checks outputs and unchanged inputs twice before timing to catch stateful functions. For indexBy, countBy and groupBy it compares Map and object entries outside the timer.
- Sync and async cases run in separate Node processes, five of each, one after the other. V8 no longer inlines a callback once a function has received several ones, sync or async, and each call then costs about 4 ns more. Riocuru and Rubico take both in the same function, whereas Rambda has separate ones: in one process, Rambda alone would avoid this cost. An application with several callbacks for one function pays this cost with every library.
- The five processes rotate implementation order. Each calibrates batch counts, warms up for three rounds and reports the median of seven rounds. The table takes the median of the five process medians, as some processes are slower as a whole.
- Async cases await each call, including rejection handling for reject. Callbacks return promises without network or timer delays. Rambda mapParallelAsync uses batches of eight for map.pool and unbounded parallelism for map. Rambda mapAsync and filterAsync run serially. Trace writes to a memory sink. Memoize measures a warm cache. Sync transducers use array reduction. Async transducers await each step. The tryCatch cases measure success.
- Collection inputs generally contain 1,000 integers or records with 500 IDs, 20 groups and dense integer prices. Sync set operations use two arrays of 500 unique IDs and async ones use 40 IDs per array, both with 50% overlap in the same order. Rambda intersectionWith retains duplicates. Riocuru checks for duplicates and can reuse comparisons here.
- Text functions read a text of 700 characters, and deep ones a tree of 201 objects. Rambda replaceAll takes a list of global patterns. The lazy case reads all the items of its iterator. Only Riocuru has lazy iterators, so each lazy pipeline has a single result, to compare with the eager pipeline above it: laziness pays when the pipeline stops early, and costs time when it reads everything.
- Timings apply to these inputs. APIs can differ on other types, missing values, duplicates or promises. Functions are prebuilt where possible. Rambda minBy and maxBy compare two items, so the timer includes native reduction. Rambda 11 retains the accumulator across calls, so each reduction starts with a fresh reducer. Rambda includes takes the container first. Pipe runs eagerly in all three libraries. Rambda equals also handles scalar equality in the eq row.
- See [workloads.js](workloads.js) for exact arguments, adapters and inputs.
- Counts give each operation equal weight. Ties and single-library results earn no wins.
- For the sizes, esbuild 0.28.2 bundles browser ESM exports targeting esnext. Attached methods use the whole parent export. Rubico uses individual ESM builds, including extensions. The shared Rubico result uses the smaller gzip of individual builds and a combined core build with extensions. The shared bundle counts each root export once and excludes workload adapters. Individual sizes include common code and cannot be added together. A composite pipeline has no standalone export.
