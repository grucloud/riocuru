# Riocuru 0.1.3 vs Rubico 2.24.0

Run from the project root on Node 26. Only the isolated benchmark package installs Rubico and esbuild. Neither ships in riocuru.

```sh
npm ci --prefix benchmark
npm run bench:compare
```

## Execution time

Apple M2, Node 26.13.1. Each cell is the median of five independent Node processes in **microseconds per operation**. Lower is better. Rubico runs from its published ESM build, `dist/rubico.mjs`, like riocuru an ES module, and its extension helpers from their individual ESM builds.

Riocuru had lower median times on 52 of 58 workloads. Counting gaps within 5% of Rubico's time as close gives the following breakdown. This threshold is a practical convention, not a statistical confidence interval.

| Mode  | Riocuru faster | Within 5% | Rubico faster |
| ----- | -------------: | --------: | ------------: |
| Sync  |             26 |         5 |             1 |
| Async |             19 |         7 |             0 |
| Total |             45 |        12 |             1 |

### Reading the results

- The number array contains 0 through 999. The pipeline increments, keeps even values, then sums. Flat mapping emits two values per input. Grouping uses ten buckets. Uniqueness uses ten distinct numbers repeated throughout the array.
- The scalar cases use small integers. Object operations use one record with an ID, a team and nested points. Plucking reads all 1,000 records. Recovery cases throw or reject with the same prebuilt error.
- Searches match only the last element. Every predicate succeeds for `every`. Async callbacks resolve in memory. Libraries may schedule those callbacks differently. These tests do not measure network throughput or latency.
- Each process constructs the functions outside timing, checks results against native JavaScript, checks synchronous versus promise returns and verifies that inputs remain unchanged. It rotates implementation order, discards four warm-up batches and takes the median of eight timed batches. Timed batches consume results with a checksum.
- Run `node benchmark/performance.js --json` for one process. Batch sizes are in [performance.js](performance.js) and [extended.js](extended.js). The native column is a workload-specific JavaScript baseline.
- Async `some` is an outlier. A separate last-match check confirmed 1,000 predicate calls in each library and reproduced the large timing gap. Compare individual workloads instead of averaging ratios across unrelated operations.

### Synchronous

| Workload               |   Native |                   Riocuru |                   Rubico |
| ---------------------- | -------: | ------------------------: | -----------------------: |
| pipe (3 scalar stages) | 0.005311 | **0.008639** (28% faster) |                  0.01199 |
| map                    |    5.952 |    **1.121** (80% faster) |                    5.574 |
| filter                 |    6.727 |     **1.78** (15% faster) |                    2.099 |
| reduce                 |    4.788 |   **0.6201** (19% faster) |                    0.768 |
| reduceRight            |    4.842 |                    0.6994 |                        — |
| map → filter → reduce  |    15.06 |    **3.571** (62% faster) |                     9.28 |
| compose                | 0.007103 |   **0.01554** (9% faster) |                  0.01707 |
| tap                    | 0.007065 | **0.007594** (56% faster) |                  0.01733 |
| switchCase             | 0.007125 |  **0.02157** (12% faster) |                   0.0244 |
| when                   | 0.007124 |                  0.007442 |  **0.00714** (4% faster) |
| unless                 |  0.00713 |                  0.007642 | **0.007172** (6% faster) |
| and                    | 0.007321 |  **0.02768** (21% faster) |                  0.03504 |
| eq                     | 0.007292 | **0.008668** (60% faster) |                  0.02162 |
| tryCatch success       | 0.007198 | **0.007681** (55% faster) |                  0.01722 |
| tryCatch recovery      |   0.1764 |     **0.189** (5% faster) |                   0.1986 |
| get nested             | 0.007226 |   **0.0192** (28% faster) |                  0.02654 |
| pick                   | 0.008264 |  **0.04622** (46% faster) |                   0.0857 |
| omit                   |  0.04557 |    **0.127** (29% faster) |                   0.1793 |
| set nested             |  0.02059 |   **0.0514** (10% faster) |                  0.05714 |
| assign                 |  0.01612 |  **0.03638** (37% faster) |                  0.05745 |
| all object             | 0.008583 |   **0.05845** (2% faster) |                  0.05944 |
| all.series             |  0.07214 |  **0.02958** (37% faster) |                  0.04685 |
| pluck nested           |    6.575 |     **20.55** (6% faster) |                    21.81 |
| uniq                   |    5.452 |                     5.446 |   **5.433** (<1% faster) |
| map.series             |    5.899 |    **1.437** (77% faster) |                    6.244 |
| map.pool (8)           |    6.046 |       **5.8** (6% faster) |                    6.173 |
| flatMap                |    26.39 |     **18.15** (8% faster) |                    19.79 |
| filterOut              |    6.927 |    **2.066** (82% faster) |                     11.5 |
| find last              |    4.669 |   **0.7534** (22% faster) |                   0.9705 |
| findIndex last         |    4.636 |   **0.7506** (16% faster) |                   0.8939 |
| some last              |    4.609 |   **0.8992** (83% faster) |                     5.43 |
| every full             |    4.636 |   **0.7511** (85% faster) |                    5.058 |
| groupBy                |    11.56 |     **8.149** (4% faster) |                    8.518 |

### Asynchronous

| Workload              |  Native |                  Riocuru |                   Rubico |
| --------------------- | ------: | -----------------------: | -----------------------: |
| map → filter → reduce |   46.51 |   **38.85** (10% faster) |                    43.35 |
| filter                |      44 |    **36.45** (2% faster) |                     37.3 |
| reduce                |   31.87 |    **30.77** (8% faster) |                    33.28 |
| reduceRight           |   25.44 |                    28.91 |                        — |
| compose               | 0.08008 |                  0.06131 | **0.06124** (<1% faster) |
| tap                   |   0.075 | **0.06074** (16% faster) |                  0.07235 |
| switchCase            | 0.08283 | **0.08508** (27% faster) |                   0.1167 |
| when                  | 0.08332 |    **0.088** (8% faster) |                  0.09614 |
| unless                | 0.08283 | **0.07544** (21% faster) |                  0.09586 |
| and                   | 0.08121 | **0.09326** (40% faster) |                   0.1555 |
| eq                    | 0.07822 |   **0.2235** (8% faster) |                   0.2426 |
| tryCatch success      |  0.0795 |                  0.08043 | **0.07974** (<1% faster) |
| tryCatch recovery     |   0.679 |   **0.5753** (2% faster) |                   0.5844 |
| set nested            |  0.1042 |  **0.1225** (10% faster) |                   0.1355 |
| assign                | 0.09854 |   **0.171** (59% faster) |                   0.4185 |
| all object            | 0.09604 |    **0.297** (8% faster) |                    0.324 |
| all.series            |  0.1403 |  **0.2418** (39% faster) |                   0.3995 |
| map                   |   39.53 |   **38.63** (10% faster) |                    42.74 |
| map.series            |   27.46 |                    33.78 |   **33.58** (<1% faster) |
| map.pool (8)          |    36.5 |   **38.39** (78% faster) |                    170.8 |
| flatMap               |   82.48 |   **66.99** (<1% faster) |                    67.32 |
| filterOut             |   47.08 |   **43.36** (34% faster) |                    66.02 |
| find last             |   25.78 |    **27.31** (8% faster) |                    29.66 |
| findIndex last        |   30.43 |   **28.67** (<1% faster) |                    28.86 |
| some last             |   30.98 |  **38.31** (100% faster) |                    17340 |
| every full            |   38.98 |   **33.21** (30% faster) |                    47.49 |
| groupBy               |   50.76 |   **45.67** (43% faster) |                    80.82 |

## Browser bundle size

What a browser app downloads for the functions it imports. Each row bundles only those imports with esbuild 0.28.2, minifies the bundle and gzips it at level 9, the size sent over the network. Rubico uses whichever of its two ESM builds gives the smaller bundle: its whole build, `dist/rubico.mjs`, or its one file per function. `node benchmark/size.js` also prints the minified sizes.

| Imports                                   |                   Riocuru |   Rubico |
| ----------------------------------------- | ------------------------: | -------: |
| `pipe`                                    |   **236 B** (36% smaller) |    368 B |
| `pipe`, `map`, `filter`, `reduce`         | **1,528 B** (64% smaller) |  4,273 B |
| The 26 core functions both libraries have | **3,302 B** (58% smaller) |  7,869 B |
| All 58 functions both libraries have      | **4,393 B** (72% smaller) | 15,640 B |

All 60 riocuru exports together are 4,432 B. Functions with the same name do not always behave the same: Rubico also accepts eager calls such as `map(array, fn)` and arrays of stages, and maps generators lazily, where riocuru reads them into arrays. The sizes exclude TypeScript declarations and npm metadata.
