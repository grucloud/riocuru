# Riocuru, Rubico and Rambda

Run from the repository root with Node 26.

```sh
npm ci --prefix benchmark
npm run bench
```

Node v26.15.1, Apple M2. Riocuru working tree (package 0.23.0), Rubico 2.24.0, Rambda 11.4.0.

| Function | Riocuru | Rubico | Rambda |
|---|---:|---:|---:|
| Sync workloads | 116 | 75 | 55 |
| Sync wins across comparable workloads | 45 | 21 | 25 |
| Sync wins across 39 three-way comparisons | 12 | 7 | 20 |
| Async workloads | 64 | 46 | 6 |
| Async wins across comparable workloads | 31 | 13 | 2 |
| Async wins across 6 three-way comparisons | 1 | 3 | 2 |
| Shared imports, minified | 15.81 kB | 64.65 kB | **8.21 kB (48% smaller)** |
| Shared imports, gzipped | 5.76 kB | 14.54 kB | **2.90 kB (50% smaller)** |

## Results

Each cell has three lines: the median time of a sync call, the median time of an async call and the minified size (1 kB = 1,000 bytes). The best of the three libraries is in bold for each of these values, with its margin over the second best: 100% faster means half the time, 50% smaller means half the size. A dash means that no comparable direct API was measured, or no size for a composite pipeline. The second name after a slash is Rambda’s equivalent. Its async ones are `filterAsync` for `filter`, `mapParallelAsync` for `map`, `mapParallelAsync` for `map.pool`, `mapAsync` for `map.series`, `pipeAsync` for `pipe`. Small gaps can change between runs.

| Function | Riocuru | Rubico | Rambda |
|---|---|---|---|
| `all` | 0.0320 µs<br>**0.203 µs (6% faster)**<br>4.33 kB | **0.0309 µs (4% faster)**<br>0.214 µs<br>**3.18 kB (26% smaller)** | — |
| `all.series` | **0.0250 µs (71% faster)**<br>**0.252 µs (25% faster)**<br>4.33 kB | 0.0428 µs<br>0.314 µs<br>**3.18 kB (26% smaller)** | — |
| `and` / `allPass` | 0.0279 µs<br>**0.143 µs (23% faster)**<br>0.64 kB | 0.0256 µs<br>0.175 µs<br>1.66 kB | **0.0143 µs (80% faster)**<br>—<br>**0.15 kB (77% smaller)** |
| `append` | **0.443 µs (105% faster)**<br>—<br>0.56 kB | 0.949 µs<br>—<br>0.31 kB | 0.906 µs<br>—<br>**0.16 kB (50% smaller)** |
| `applyTo` | 0.00396 µs<br>0.0331 µs<br>0.04 kB | — | — |
| `assign` | **0.0372 µs (14% faster)**<br>**0.0996 µs (326% faster)**<br>4.49 kB | 0.0423 µs<br>0.425 µs<br>**0.82 kB (82% smaller)** | — |
| `at` | 0.00410 µs<br>—<br>0.04 kB | — | — |
| `callProp` | 0.0165 µs<br>—<br>**0.05 kB (28% smaller)** | **0.0162 µs (2% faster)**<br>—<br>0.07 kB | — |
| `compose` | 0.00967 µs<br>0.104 µs<br>**0.48 kB (34% smaller)** | **0.00742 µs (30% faster)**<br>**0.0982 µs (5% faster)**<br>0.73 kB | — |
| `countBy` | **7.87 µs (175% faster)**<br>98.5 µs<br>2.26 kB | — | 21.6 µs<br>—<br>**0.15 kB (93% smaller)** |
| `defaultsDeep` | 0.103 µs<br>—<br>**0.53 kB (37% smaller)** | **0.0544 µs (90% faster)**<br>—<br>0.84 kB | — |
| `differenceWith` | **364 µs (11% faster)**<br>**41.1 µs (2807% faster)**<br>5.33 kB | 405 µs<br>1194 µs<br>**1.38 kB (74% smaller)** | — |
| `drop` | 0.134 µs<br>—<br>1.04 kB | — | **0.130 µs (3% faster)**<br>—<br>**0.10 kB (90% smaller)** |
| `endsWith` | 0.0166 µs<br>—<br>0.06 kB | — | — |
| `eq` / `equals` | **0.0108 µs (28% faster)**<br>**0.229 µs (2% faster)**<br>**0.38 kB (79% smaller)** | 0.0137 µs<br>0.234 µs<br>1.77 kB | 0.0948 µs<br>—<br>1.95 kB |
| `every` / `all` | **0.484 µs (<1% faster)**<br>**27.9 µs (98% faster)**<br>1.62 kB | 0.621 µs<br>55.2 µs<br>1.56 kB | 0.485 µs<br>—<br>**0.14 kB (91% smaller)** |
| `evolve` | **0.0995 µs (13% faster)**<br>0.276 µs<br>0.72 kB | — | 0.112 µs<br>—<br>**0.42 kB (41% smaller)** |
| `filter` | 1.50 µs<br>49.8 µs<br>3.30 kB | 1.72 µs<br>45.2 µs<br>3.19 kB | **1.48 µs (1% faster)**<br>**37.3 µs (21% faster)**<br>**0.21 kB (93% smaller)** |
| `filter.deep` | 63.2 µs<br>84.6 µs<br>3.30 kB | — | — |
| `filterOut` / `reject` | 5.68 µs<br>**46.7 µs (52% faster)**<br>3.67 kB | 11.5 µs<br>70.8 µs<br>3.68 kB | **2.12 µs (169% faster)**<br>—<br>**0.25 kB (93% smaller)** |
| `filterOut.deep` | 48.9 µs<br>69.4 µs<br>3.67 kB | — | — |
| `find` | **0.491 µs (<1% faster)**<br>29.0 µs<br>1.59 kB | 0.755 µs<br>**28.6 µs (2% faster)**<br>1.33 kB | 0.493 µs<br>—<br>**0.15 kB (89% smaller)** |
| `findIndex` | **0.489 µs (31% faster)**<br>**27.0 µs (3% faster)**<br>1.53 kB | 0.760 µs<br>27.8 µs<br>0.61 kB | 0.641 µs<br>—<br>**0.15 kB (75% smaller)** |
| `first` / `head` | 0.00563 µs<br>—<br>0.67 kB | **0.00413 µs (1% faster)**<br>—<br>**0.04 kB (65% smaller)** | 0.00417 µs<br>—<br>0.11 kB |
| `flatMap` | **15.1 µs (23% faster)**<br>66.3 µs<br>4.07 kB | 18.5 µs<br>**64.4 µs (3% faster)**<br>7.11 kB | 22.3 µs<br>—<br>**0.11 kB (97% smaller)** |
| `flatten` | 8.44 µs<br>—<br>0.99 kB | **7.84 µs (8% faster)**<br>—<br>7.22 kB | 15.8 µs<br>—<br>**0.17 kB (83% smaller)** |
| `forEach` | **0.308 µs (59% faster)**<br>52.1 µs<br>3.08 kB | 0.492 µs<br>**45.7 µs (14% faster)**<br>**2.26 kB (27% smaller)** | — |
| `forEach.series` | **0.309 µs (59% faster)**<br>**26.7 µs (7% faster)**<br>3.08 kB | 0.493 µs<br>28.5 µs<br>**2.26 kB (27% smaller)** | — |
| `get` / `path` | **0.0181 µs (43% faster)**<br>—<br>0.39 kB | 0.0258 µs<br>—<br>1.14 kB | 0.104 µs<br>—<br>**0.30 kB (24% smaller)** |
| `groupBy` | **9.31 µs (8% faster)**<br>**55.9 µs (55% faster)**<br>2.23 kB | 10.1 µs<br>86.4 µs<br>3.23 kB | 15.5 µs<br>—<br>**0.24 kB (89% smaller)** |
| `gt` | **0.0125 µs (146% faster)**<br>**0.229 µs (3% faster)**<br>**0.31 kB (82% smaller)** | 0.0307 µs<br>0.236 µs<br>1.75 kB | — |
| `gte` | **0.0130 µs (142% faster)**<br>**0.225 µs (4% faster)**<br>**0.31 kB (82% smaller)** | 0.0313 µs<br>0.234 µs<br>1.76 kB | — |
| `has` | 0.00978 µs<br>—<br>**0.10 kB (37% smaller)** | **0.00409 µs (139% faster)**<br>—<br>0.16 kB | — |
| `identity` | **0.00374 µs (<1% faster)**<br>—<br>**0.03 kB (11% smaller)** | 0.00376 µs<br>—<br>0.04 kB | — |
| `includes` | 0.496 µs<br>—<br>0.92 kB | **0.485 µs (2% faster)**<br>—<br>**0.25 kB (73% smaller)** | 70.0 µs<br>—<br>2.08 kB |
| `indexBy` | 35.2 µs<br>116 µs<br>2.14 kB | — | **16.5 µs (113% faster)**<br>—<br>**0.17 kB (92% smaller)** |
| `intersectionWith` | 298 µs<br>56.7 µs<br>2.27 kB | — | **297 µs (<1% faster)**<br>—<br>**0.29 kB (87% smaller)** |
| `isDeepEqual` / `equals` | 0.185 µs<br>—<br>**0.47 kB (69% smaller)** | **0.115 µs (62% faster)**<br>—<br>1.49 kB | 0.245 µs<br>—<br>1.95 kB |
| `isEmpty` | 0.0211 µs<br>—<br>0.68 kB | **0.00776 µs (172% faster)**<br>—<br>**0.23 kB (67% smaller)** | — |
| `isFunction` | 0.00400 µs<br>—<br>**0.06 kB (7% smaller)** | **0.00400 µs (<1% faster)**<br>—<br>0.06 kB | — |
| `isIn` / `includes` | 0.493 µs<br>—<br>0.94 kB | **0.490 µs (1% faster)**<br>—<br>**0.58 kB (38% smaller)** | 67.7 µs<br>—<br>2.08 kB |
| `isObject` | **0.00460 µs (9% faster)**<br>—<br>**0.10 kB (8% smaller)** | 0.00500 µs<br>—<br>0.11 kB | — |
| `isPlainObject` | 0.0142 µs<br>—<br>0.14 kB | — | — |
| `isString` | 0.00410 µs<br>—<br>**0.07 kB (31% smaller)** | **0.00396 µs (4% faster)**<br>—<br>0.10 kB | — |
| `join` | **11.5 µs (<1% faster)**<br>—<br>**0.04 kB (56% smaller)** | — | 11.5 µs<br>—<br>0.09 kB |
| `keys` | 0.0118 µs<br>—<br>0.10 kB | **0.0113 µs (4% faster)**<br>—<br>0.10 kB | — |
| `last` | 0.00590 µs<br>—<br>0.43 kB | **0.00420 µs (1% faster)**<br>—<br>**0.11 kB (18% smaller)** | 0.00425 µs<br>—<br>0.13 kB |
| `lazy` | 23.5 µs<br>—<br>0.91 kB | — | — |
| `lazyAsync` | —<br>163 µs<br>2.03 kB | — | — |
| `lt` | **0.0130 µs (146% faster)**<br>**0.223 µs (5% faster)**<br>**0.31 kB (82% smaller)** | 0.0319 µs<br>0.233 µs<br>1.75 kB | — |
| `lte` | **0.0129 µs (149% faster)**<br>**0.223 µs (6% faster)**<br>**0.31 kB (82% smaller)** | 0.0321 µs<br>0.236 µs<br>1.76 kB | — |
| `map` | 5.41 µs<br>42.0 µs<br>3.54 kB | 9.08 µs<br>**41.4 µs (1% faster)**<br>9.12 kB | **1.13 µs (381% faster)**<br>42.2 µs<br>**0.18 kB (95% smaller)** |
| `map → filter → first` | 8.12 µs<br>—<br>— | 16.5 µs<br>—<br>— | **7.59 µs (7% faster)**<br>—<br>— |
| `map → filter → first, lazy` | 0.654 µs<br>—<br>— | — | — |
| `map → filter → reduce` | 9.78 µs<br>47.8 µs<br>— | 18.7 µs<br>47.7 µs<br>— | **9.44 µs (4% faster)**<br>**44.7 µs (7% faster)**<br>— |
| `map → filter → reduce, lazy` | 125 µs<br>—<br>— | — | — |
| `map → filter → take(10)` | 7.63 µs<br>—<br>— | 16.2 µs<br>—<br>— | **7.15 µs (7% faster)**<br>—<br>— |
| `map → filter → take(10), lazy` | 1.78 µs<br>—<br>— | — | — |
| `map.call` | **6.40 µs (49% faster)**<br>41.8 µs<br>**3.54 kB (61% smaller)** | 9.53 µs<br>**41.5 µs (1% faster)**<br>9.12 kB | — |
| `map.deep` | 56.5 µs<br>74.2 µs<br>3.54 kB | — | — |
| `map.entries` | 0.174 µs<br>**0.474 µs (149% faster)**<br>**3.54 kB (61% smaller)** | **0.0472 µs (268% faster)**<br>1.18 µs<br>9.12 kB | — |
| `map.pool` / `mapParallelAsync` | **1.14 µs (443% faster)**<br>**42.0 µs (33% faster)**<br>3.54 kB | 6.17 µs<br>166 µs<br>9.12 kB | —<br>56.0 µs<br>**0.26 kB (93% smaller)** |
| `map.series` / `mapAsync` | **1.12 µs (454% faster)**<br>40.6 µs<br>3.54 kB | 6.19 µs<br>**34.4 µs (18% faster)**<br>9.12 kB | —<br>42.8 µs<br>**0.15 kB (96% smaller)** |
| `match` | 0.534 µs<br>—<br>**0.04 kB (65% smaller)** | — | **0.530 µs (1% faster)**<br>—<br>0.12 kB |
| `maxBy` | **1.37 µs (330% faster)**<br>77.3 µs<br>2.17 kB | 17.5 µs<br>—<br>1.30 kB | 5.90 µs<br>—<br>**0.10 kB (92% smaller)** |
| `memoize` | 0.0148 µs<br>0.0414 µs<br>0.44 kB | — | — |
| `mergeWith` | 0.611 µs<br>—<br>2.54 kB | — | — |
| `minBy` | **2.69 µs (113% faster)**<br>77.7 µs<br>2.28 kB | — | 5.74 µs<br>—<br>**0.10 kB (96% smaller)** |
| `noop` | **0.00380 µs (1% faster)**<br>—<br>**0.03 kB (24% smaller)** | 0.00384 µs<br>—<br>0.04 kB | — |
| `not` / `complement` | 0.0133 µs<br>**0.0628 µs (30% faster)**<br>0.22 kB | 0.0262 µs<br>0.0819 µs<br>0.72 kB | **0.00660 µs (102% faster)**<br>—<br>**0.10 kB (54% smaller)** |
| `objOf` | **0.00715 µs (<1% faster)**<br>—<br>**0.04 kB (55% smaller)** | — | 0.00717 µs<br>—<br>0.09 kB |
| `omit` | 0.0746 µs<br>—<br>1.83 kB | 0.206 µs<br>—<br>1.35 kB | **0.0490 µs (52% faster)**<br>—<br>**0.36 kB (73% smaller)** |
| `or` / `anyPass` | 0.0404 µs<br>**0.150 µs (33% faster)**<br>0.64 kB | 0.0465 µs<br>0.200 µs<br>1.66 kB | **0.0223 µs (82% faster)**<br>—<br>**0.15 kB (77% smaller)** |
| `partition` | **2.69 µs (6% faster)**<br>55.7 µs<br>1.92 kB | — | 2.84 µs<br>—<br>**0.18 kB (91% smaller)** |
| `pick` | 0.0623 µs<br>—<br>1.11 kB | 0.0986 µs<br>—<br>1.27 kB | **0.0586 µs (6% faster)**<br>—<br>**0.29 kB (74% smaller)** |
| `pipe` | **0.0276 µs (27% faster)**<br>0.122 µs<br>**0.36 kB (50% smaller)** | 0.0351 µs<br>**0.118 µs (3% faster)**<br>0.71 kB | 0.0876 µs<br>0.303 µs<br>1.43 kB |
| `pluck` | 18.4 µs<br>—<br>4.25 kB | 12.3 µs<br>—<br>9.91 kB | **11.9 µs (4% faster)**<br>—<br>**0.15 kB (97% smaller)** |
| `pluck.deep` | 39.5 µs<br>—<br>4.25 kB | — | — |
| `prepend` | 0.524 µs<br>—<br>0.56 kB | 2.98 µs<br>—<br>0.31 kB | **0.496 µs (6% faster)**<br>—<br>**0.10 kB (68% smaller)** |
| `reduce` | 8.87 µs<br>43.4 µs<br>1.51 kB | 5.12 µs<br>**32.3 µs (34% faster)**<br>2.99 kB | **4.44 µs (15% faster)**<br>—<br>**0.24 kB (84% smaller)** |
| `reduceRight` | 0.695 µs<br>45.8 µs<br>1.35 kB | — | — |
| `reject` | —<br>0.391 µs<br>0.05 kB | — | — |
| `replace` | **0.0389 µs (1% faster)**<br>—<br>**0.05 kB (49% smaller)** | — | 0.0392 µs<br>—<br>0.10 kB |
| `replaceAll` | 0.535 µs<br>—<br>**0.06 kB (59% smaller)** | — | **0.409 µs (31% faster)**<br>—<br>0.14 kB |
| `scan` | 26.7 µs<br>60.6 µs<br>1.67 kB | — | — |
| `set` / `modifyPath` | **0.0457 µs (22% faster)**<br>**0.120 µs (18% faster)**<br>**0.58 kB (1% smaller)** | 0.0557 µs<br>0.142 µs<br>1.13 kB | 0.200 µs<br>—<br>0.58 kB |
| `size` | 0.0133 µs<br>—<br>0.56 kB | **0.00767 µs (74% faster)**<br>—<br>**0.21 kB (63% smaller)** | — |
| `slice` | 0.0377 µs<br>—<br>0.05 kB | — | — |
| `some` / `any` | 0.608 µs<br>**31.3 µs (55358% faster)**<br>1.26 kB | 5.09 µs<br>17384 µs<br>1.47 kB | **0.498 µs (22% faster)**<br>—<br>**0.14 kB (88% smaller)** |
| `sortBy` | **34.6 µs (169% faster)**<br>129 µs<br>2.71 kB | — | 93.0 µs<br>—<br>**0.19 kB (93% smaller)** |
| `sortKeys` | 16.6 µs<br>—<br>0.94 kB | — | — |
| `sortKeys.deep` | 82.4 µs<br>—<br>0.94 kB | — | — |
| `sortKeys.with` | 14.8 µs<br>—<br>0.94 kB | — | — |
| `split` | **0.813 µs (<1% faster)**<br>—<br>**0.05 kB (48% smaller)** | — | 0.817 µs<br>—<br>0.10 kB |
| `startsWith` | 0.0111 µs<br>—<br>0.06 kB | — | — |
| `switchCase` / `switcher` | 0.0368 µs<br>**0.115 µs (34% faster)**<br>**0.47 kB (27% smaller)** | 0.0428 µs<br>0.154 µs<br>1.71 kB | **0.0300 µs (23% faster)**<br>—<br>0.64 kB |
| `take` | **0.160 µs (280% faster)**<br>—<br>1.04 kB | — | 0.610 µs<br>—<br>**0.27 kB (74% smaller)** |
| `tap` | 0.00888 µs<br>**0.0634 µs (38% faster)**<br>0.43 kB | 0.0185 µs<br>0.0874 µs<br>1.45 kB | **0.00375 µs (137% faster)**<br>—<br>**0.09 kB (79% smaller)** |
| `tap.if` | **0.0274 µs (49% faster)**<br>**0.151 µs (29% faster)**<br>**0.43 kB (70% smaller)** | 0.0408 µs<br>0.194 µs<br>1.45 kB | — |
| `toLowerCase` | 0.0809 µs<br>—<br>0.05 kB | — | — |
| `toUpperCase` | 0.0910 µs<br>—<br>0.05 kB | — | — |
| `trace` | 0.0217 µs<br>—<br>**0.19 kB (88% smaller)** | **0.0212 µs (2% faster)**<br>—<br>1.61 kB | — |
| `Transducer.filter` | **14.7 µs (3% faster)**<br>93.8 µs<br>**1.22 kB (66% smaller)** | 15.1 µs<br>**89.1 µs (5% faster)**<br>3.58 kB | — |
| `Transducer.flatMap` | **5.62 µs (18% faster)**<br>**66.2 µs (10% faster)**<br>**1.22 kB (66% smaller)** | 6.64 µs<br>73.2 µs<br>3.58 kB | — |
| `Transducer.forEach` | **5.29 µs (5% faster)**<br>65.3 µs<br>**1.22 kB (66% smaller)** | 5.58 µs<br>**62.6 µs (4% faster)**<br>3.58 kB | — |
| `Transducer.map` | **4.62 µs (5% faster)**<br>**65.7 µs (109% faster)**<br>**1.22 kB (66% smaller)** | 4.85 µs<br>137 µs<br>3.58 kB | — |
| `Transducer.passthrough` | **4.32 µs (<1% faster)**<br>**48.8 µs (1% faster)**<br>**1.22 kB (66% smaller)** | 4.32 µs<br>49.3 µs<br>3.58 kB | — |
| `Transducer.tryCatch` | **4.45 µs (4% faster)**<br>**83.2 µs (92% faster)**<br>**1.22 kB (66% smaller)** | 4.64 µs<br>160 µs<br>3.58 kB | — |
| `transform` | 15.6 µs<br>**87.6 µs (9% faster)**<br>**2.53 kB (42% smaller)** | **13.1 µs (19% faster)**<br>95.7 µs<br>4.35 kB | — |
| `trim` | 0.0130 µs<br>—<br>0.04 kB | — | — |
| `tryCatch` | 0.0166 µs<br>**0.0725 µs (6% faster)**<br>0.49 kB | 0.0195 µs<br>0.0770 µs<br>0.77 kB | **0.00388 µs (329% faster)**<br>—<br>**0.12 kB (75% smaller)** |
| `unionWith` | **737 µs (13% faster)**<br>**103 µs (68% faster)**<br>0.60 kB | 834 µs<br>174 µs<br>2.10 kB | 1617 µs<br>—<br>**0.15 kB (75% smaller)** |
| `uniq` | 12.3 µs<br>—<br>**0.04 kB (65% smaller)** | **12.3 µs (1% faster)**<br>—<br>0.13 kB | 49.5 µs<br>—<br>2.41 kB |
| `uniqBy` | **27.4 µs (87% faster)**<br>109 µs<br>**2.20 kB (9% smaller)** | — | 51.3 µs<br>—<br>2.41 kB |
| `unless` | 0.0203 µs<br>0.101 µs<br>0.28 kB | 0.00872 µs<br>**0.0712 µs (42% faster)**<br>0.44 kB | **0.00829 µs (5% faster)**<br>—<br>**0.10 kB (65% smaller)** |
| `values` | 0.0163 µs<br>—<br>0.50 kB | **0.0155 µs (6% faster)**<br>—<br>**0.11 kB (78% smaller)** | — |
| `values.deep` | 30.8 µs<br>—<br>0.50 kB | — | — |
| `when` | 0.0216 µs<br>0.0986 µs<br>0.28 kB | 0.00906 µs<br>**0.0736 µs (34% faster)**<br>0.44 kB | **0.00887 µs (2% faster)**<br>—<br>**0.10 kB (65% smaller)** |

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
