# Riocuru 0.1.0 vs Rubico 2.24.0

Run from the project root on Node 26. Only the isolated benchmark package installs Rubico and esbuild. Neither ships in riocuru.

```sh
npm ci --prefix benchmark
npm run bench:compare
```

## Execution time

Apple M2, Node 26.15.1. The before column comes from commit `75a8aca` on this machine. Each cell is the median of five independent Node processes in **microseconds per operation**. Lower is better. The npm column uses Rubico’s default Node entry point and ESM uses its published `dist/rubico.mjs`. Extension helpers use the corresponding npm or individual ESM builds.

Riocuru had lower median times on 49 of 58 workloads against Rubico ESM. Counting gaps within 5% of Rubico's time as close gives the following breakdown. This threshold is a practical convention, not a statistical confidence interval.

| Mode | Riocuru faster | Within 5% | Rubico ESM faster |
| --- | ---: | ---: | ---: |
| Sync | 27 | 5 | 0 |
| Async | 19 | 5 | 2 |
| Total | 46 | 10 | 2 |

### Reading the results

- The number array contains 0 through 999. The pipeline increments, keeps even values, then sums. Flat mapping emits two values per input. Grouping uses ten buckets. Uniqueness uses ten distinct numbers repeated throughout the array.
- The scalar cases use small integers. Object operations use one record with an ID, a team and nested points. Plucking reads all 1,000 records. Recovery cases throw or reject with the same prebuilt error.
- Searches match only the last element. Every predicate succeeds for `every`. Async callbacks resolve in memory. Libraries may schedule those callbacks differently. These tests do not measure network throughput or latency.
- Each process constructs the functions outside timing, checks results against native JavaScript, checks synchronous versus promise returns and verifies that inputs remain unchanged. It rotates implementation order, discards four warm-up batches and takes the median of eight timed batches. Timed batches consume results with a checksum.
- Run `node benchmark/performance.js --json` for one process. Batch sizes are in [performance.js](performance.js) and [extended.js](extended.js). The native column is a workload-specific JavaScript baseline.
- Async `some` is an outlier. A separate last-match check confirmed 1,000 predicate calls in each library and reproduced the large timing gap. Compare individual workloads instead of averaging ratios across unrelated operations.

### Synchronous

| Workload | Native | Riocuru before | Riocuru now | Rubico npm | Rubico ESM |
| --- | ---: | ---: | ---: | ---: | ---: |
| pipe (3 scalar stages) | 0.005319 | 0.01133 | 0.008621 | 0.0132 | 0.01204 |
| map | 5.943 | 1.086 | 1.085 | 5.675 | 5.651 |
| filter | 6.98 | 1.811 | 1.836 | 2.197 | 2.137 |
| reduce | 4.791 | 0.6145 | 0.6121 | 0.7744 | 0.765 |
| map → filter → reduce | 15.2 | 3.609 | 3.553 | 9.286 | 9.276 |
| compose | 0.007095 | 0.0166 | 0.01917 | 0.0234 | 0.02281 |
| tap | 0.007092 | 0.02051 | 0.00758 | 0.02357 | 0.02296 |
| switchCase | 0.007143 | 0.03793 | 0.02475 | 0.03121 | 0.03043 |
| when | 0.007142 | 0.02785 | 0.007426 | 0.007432 | 0.007159 |
| unless | 0.007144 | 0.03867 | 0.007441 | 0.007448 | 0.007239 |
| and | 0.007361 | 0.05666 | 0.02924 | 0.04306 | 0.04118 |
| eq | 0.007342 | 0.04393 | 0.008471 | 0.02899 | 0.02885 |
| tryCatch success | 0.007192 | 0.01837 | 0.007638 | 0.02361 | 0.02319 |
| tryCatch recovery | 0.1823 | 0.2101 | 0.2064 | 0.1967 | 0.197 |
| get nested | 0.007272 | 0.01871 | 0.01936 | 0.03567 | 0.03405 |
| pick | 0.008236 | 0.04849 | 0.04824 | 0.1016 | 0.09928 |
| omit | 0.05169 | 0.2749 | 0.1257 | 0.1992 | 0.1937 |
| set nested | 0.02076 | 0.1903 | 0.05389 | 0.07251 | 0.0682 |
| assign | 0.01495 | 0.04308 | 0.03674 | 0.06317 | 0.06255 |
| all object | 0.008382 | 0.2395 | 0.06728 | 0.07336 | 0.07244 |
| all.series | 0.09533 | 0.1527 | 0.07965 | 0.05577 | 0.1497 |
| pluck nested | 6.479 | 25.02 | 20.5 | 34.5 | 27.21 |
| uniq | 5.492 | 5.45 | 5.498 | 5.473 | 5.446 |
| map.series | 5.921 | 14.11 | 5.58 | 6.226 | 6.226 |
| map.pool (8) | 5.986 | 14.32 | 5.654 | 6.163 | 6.167 |
| flatMap | 25.96 | 18.53 | 17.88 | 19.17 | 19.18 |
| filterOut | 6.966 | 18.12 | 2.097 | 12.64 | 11.58 |
| find last | 4.711 | 0.9008 | 0.9009 | 2.11 | 0.9249 |
| findIndex last | 4.637 | 0.7501 | 0.7504 | 1.796 | 0.8931 |
| some last | 4.641 | 5.054 | 5.043 | 5.337 | 5.342 |
| every full | 4.756 | 0.7508 | 0.7509 | 5.051 | 5.044 |
| groupBy | 11.5 | 21.05 | 8.007 | 9.135 | 8.583 |

### Asynchronous

| Workload | Native | Riocuru before | Riocuru now | Rubico npm | Rubico ESM |
| --- | ---: | ---: | ---: | ---: | ---: |
| map → filter → reduce | 45.76 | 38.43 | 37.76 | 43.53 | 43.17 |
| filter | 44.24 | 34.64 | 36.03 | 36.94 | 36.9 |
| reduce | 32.25 | 29.66 | 29.56 | 32.38 | 32.83 |
| compose | 0.08057 | 0.06857 | 0.06975 | 0.0659 | 0.06611 |
| tap | 0.07329 | 0.07136 | 0.0635 | 0.0786 | 0.07814 |
| switchCase | 0.08503 | 0.09064 | 0.08797 | 0.1177 | 0.1207 |
| when | 0.08482 | 0.08679 | 0.09722 | 0.0965 | 0.09594 |
| unless | 0.0846 | 0.1179 | 0.08726 | 0.09297 | 0.09894 |
| and | 0.0849 | 0.1176 | 0.1004 | 0.1692 | 0.1636 |
| eq | 0.07924 | 0.2506 | 0.2234 | 0.2398 | 0.248 |
| tryCatch success | 0.07997 | 0.07325 | 0.08465 | 0.08342 | 0.08319 |
| tryCatch recovery | 0.6826 | 0.5947 | 0.5986 | 0.6031 | 0.6061 |
| set nested | 0.1052 | 0.2529 | 0.121 | 0.1484 | 0.1492 |
| assign | 0.09958 | 0.09767 | 0.1775 | 0.4434 | 0.4341 |
| all object | 0.09808 | 0.4322 | 0.3166 | 0.3464 | 0.3472 |
| all.series | 0.1385 | 0.4194 | 0.2441 | 0.4098 | 0.403 |
| map | 39.7 | 38.89 | 38.67 | 47.17 | 46.93 |
| map.series | 27.53 | 70.39 | 34.62 | 34.06 | 33.63 |
| map.pool (8) | 36.29 | 75.03 | 37.11 | 168.5 | 168.4 |
| flatMap | 90.58 | 67.11 | 70.12 | 76.03 | 81.06 |
| filterOut | 46.56 | 72.77 | 43.72 | 72.02 | 69.88 |
| find last | 25.67 | 30.18 | 30.36 | 28.47 | 28.76 |
| findIndex last | 29.9 | 26.11 | 26.36 | 27.72 | 28.06 |
| some last | 31.44 | 41.99 | 43.65 | 17340 | 17340 |
| every full | 39.05 | 32.89 | 33.32 | 50.95 | 50.99 |
| groupBy | 51.66 | 107.2 | 43.76 | 80.07 | 81.72 |

## Browser bundle size

Bytes from esbuild 0.28.2 targeting modern browser ESM. Each row uses the Rubico import strategy with the smallest gzip output among the three tested. The script prints all strategies. Raw means bundled before minification. Gzip uses level 9 on the minified bundle.

| Shared exports | Library | Raw | Minified | Gzip |
| --- | --- | ---: | ---: | ---: |
| pipe, map, filter, reduce | Riocuru | 9,828 | 4,835 | 2,032 |
| Same four | Rubico individual ESM | 47,082 | 16,180 | 4,273 |
| 26 core | Riocuru | 16,278 | 8,135 | 3,185 |
| 26 core | Rubico ESM | 91,280 | 30,850 | 7,869 |
| 58 core and extension | Riocuru | 21,942 | 11,249 | 4,218 |
| 58 core and extension | Rubico ESM plus individual extensions | 206,312 | 70,291 | 15,640 |

All 60 riocuru exports together weigh 4,247 bytes minified and gzipped, up from 3,728 bytes. Matching export names does not imply identical behavior. Rubico supports more calling conventions and collection types. Its standalone extension bundles can also contain duplicated helpers. These numbers measure the tested browser builds and exclude TypeScript declarations and npm metadata.
