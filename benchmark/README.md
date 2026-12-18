# Riocuru 0.1.0 vs Rubico 2.24.0

Run from the project root on Node 26. Only the isolated benchmark package installs Rubico and esbuild. Neither ships in riocuru.

```sh
npm ci --prefix benchmark
npm run bench:compare
```

## Execution time

Apple M2, Node 26.15.1. Each cell is the median of five independent Node processes in **microseconds per operation**. Lower is better. The npm column uses Rubico’s default Node entry point and ESM uses its published `dist/rubico.mjs`. Extension helpers use the corresponding npm or individual ESM builds.

Riocuru had lower median times on 32 of 58 workloads against Rubico ESM. Counting gaps within 5% of Rubico's time as close gives the following breakdown. This threshold is a practical convention, not a statistical confidence interval.

| Mode | Riocuru faster | Within 5% | Rubico ESM faster |
| --- | ---: | ---: | ---: |
| Sync | 12 | 3 | 17 |
| Async | 14 | 4 | 8 |
| Total | 26 | 7 | 25 |

### Reading the results

- The number array contains 0 through 999. The pipeline increments, keeps even values, then sums. Flat mapping emits two values per input. Grouping uses ten buckets. Uniqueness uses ten distinct numbers repeated throughout the array.
- The scalar cases use small integers. Object operations use one record with an ID, a team and nested points. Plucking reads all 1,000 records. Recovery cases throw or reject with the same prebuilt error.
- Searches match only the last element. Every predicate succeeds for `every`. Async callbacks resolve in memory. Libraries may schedule those callbacks differently. These tests do not measure network throughput or latency.
- Each process constructs the functions outside timing, checks results against native JavaScript, checks synchronous versus promise returns and verifies that inputs remain unchanged. It rotates implementation order, discards four warm-up batches and takes the median of eight timed batches. Timed batches consume results with a checksum.
- Run `node benchmark/performance.js --json` for one process. Batch sizes are in [performance.js](performance.js) and [extended.js](extended.js). The native column is a workload-specific JavaScript baseline.
- Async `some` is an outlier. A separate last-match check confirmed 1,000 predicate calls in each library and reproduced the large timing gap. Compare individual workloads instead of averaging ratios across unrelated operations.

### Synchronous

| Workload | Native | Riocuru | Rubico npm | Rubico ESM |
| --- | ---: | ---: | ---: | ---: |
| pipe (3 scalar stages) | 0.005432 | 0.01133 | 0.01337 | 0.01204 |
| map | 5.987 | 1.086 | 5.59 | 5.615 |
| filter | 6.891 | 1.811 | 2.128 | 2.096 |
| reduce | 4.811 | 0.6145 | 0.7672 | 0.7613 |
| map → filter → reduce | 15.29 | 3.609 | 9.3 | 9.316 |
| compose | 0.007119 | 0.0166 | 0.01809 | 0.01771 |
| tap | 0.007126 | 0.02051 | 0.01804 | 0.0184 |
| switchCase | 0.007143 | 0.03793 | 0.02549 | 0.02492 |
| when | 0.007169 | 0.02785 | 0.007462 | 0.007159 |
| unless | 0.007168 | 0.03867 | 0.007417 | 0.007256 |
| and | 0.007351 | 0.05666 | 0.03669 | 0.03485 |
| eq | 0.007387 | 0.04393 | 0.02259 | 0.02262 |
| tryCatch success | 0.007194 | 0.01837 | 0.01777 | 0.01746 |
| tryCatch recovery | 0.1809 | 0.2101 | 0.1963 | 0.1905 |
| get nested | 0.00724 | 0.01871 | 0.02878 | 0.0272 |
| pick | 0.008187 | 0.04849 | 0.08892 | 0.08803 |
| omit | 0.05195 | 0.2749 | 0.1863 | 0.1944 |
| set nested | 0.0199 | 0.1903 | 0.05847 | 0.05515 |
| assign | 0.01495 | 0.04308 | 0.05792 | 0.05744 |
| all object | 0.00866 | 0.2395 | 0.06104 | 0.0601 |
| all.series | 0.009194 | 0.1527 | 0.04695 | 0.04542 |
| pluck nested | 6.588 | 25.02 | 26.78 | 22.96 |
| uniq | 5.432 | 5.45 | 5.497 | 5.468 |
| map.series | 5.982 | 14.11 | 6.227 | 6.276 |
| map.pool (8) | 5.969 | 14.32 | 6.164 | 6.243 |
| flatMap | 25.9 | 18.53 | 19.05 | 18.96 |
| filterOut | 6.985 | 18.12 | 12.66 | 11.3 |
| find last | 4.736 | 0.9008 | 2.111 | 0.9249 |
| findIndex last | 4.671 | 0.7501 | 1.788 | 0.8935 |
| some last | 4.687 | 5.054 | 5.398 | 5.379 |
| every full | 4.738 | 0.7508 | 5.072 | 5.047 |
| groupBy | 11.44 | 21.05 | 9.065 | 8.791 |

### Asynchronous

| Workload | Native | Riocuru | Rubico npm | Rubico ESM |
| --- | ---: | ---: | ---: | ---: |
| map → filter → reduce | 45.51 | 38.43 | 43.74 | 43.38 |
| filter | 44.15 | 34.64 | 37.1 | 37 |
| reduce | 32.04 | 29.66 | 32.09 | 32.36 |
| compose | 0.08018 | 0.06857 | 0.06493 | 0.06419 |
| tap | 0.07397 | 0.07136 | 0.07735 | 0.07356 |
| switchCase | 0.08368 | 0.09064 | 0.1154 | 0.1174 |
| when | 0.08522 | 0.08679 | 0.0981 | 0.09536 |
| unless | 0.08544 | 0.1179 | 0.08881 | 0.09496 |
| and | 0.08315 | 0.1176 | 0.1668 | 0.1726 |
| eq | 0.07921 | 0.2506 | 0.2438 | 0.2529 |
| tryCatch success | 0.07986 | 0.07325 | 0.08151 | 0.08082 |
| tryCatch recovery | 0.6925 | 0.5947 | 0.6039 | 0.6031 |
| set nested | 0.1069 | 0.2529 | 0.1364 | 0.1351 |
| assign | 0.09613 | 0.09767 | 0.43 | 0.4276 |
| all object | 0.097 | 0.4322 | 0.3365 | 0.3378 |
| all.series | 0.1394 | 0.4194 | 0.4087 | 0.4158 |
| map | 39.04 | 38.89 | 42.45 | 42.5 |
| map.series | 27.76 | 70.39 | 33.46 | 33.39 |
| map.pool (8) | 34.01 | 75.03 | 170.3 | 162.9 |
| flatMap | 80.07 | 67.11 | 75.1 | 75.53 |
| filterOut | 46.59 | 72.77 | 67.79 | 66.48 |
| find last | 25.54 | 30.18 | 28.24 | 28.28 |
| findIndex last | 29.85 | 26.11 | 27.54 | 28.26 |
| some last | 31.22 | 41.99 | 17290 | 17290 |
| every full | 38.68 | 32.89 | 48.91 | 49 |
| groupBy | 50.57 | 107.2 | 79.63 | 79.59 |

## Browser bundle size

Bytes from esbuild 0.28.2 targeting modern browser ESM. Each row uses the Rubico import strategy with the smallest gzip output among the three tested. The script prints all strategies. Raw means bundled before minification. Gzip uses level 9 on the minified bundle.

| Shared exports | Library | Raw | Minified | Gzip |
| --- | --- | ---: | ---: | ---: |
| pipe, map, filter, reduce | Riocuru | 7,601 | 3,734 | 1,669 |
| Same four | Rubico individual ESM | 47,082 | 16,180 | 4,273 |
| 26 core | Riocuru | 13,524 | 6,766 | 2,792 |
| 26 core | Rubico ESM | 91,280 | 30,850 | 7,869 |
| 58 core and extension | Riocuru | 17,935 | 9,286 | 3,701 |
| 58 core and extension | Rubico ESM plus individual extensions | 206,312 | 70,291 | 15,640 |

All 60 riocuru exports together weigh 3,728 bytes minified and gzipped, up from 3,400 bytes. Matching export names does not imply identical behavior. Rubico supports more calling conventions and collection types. Its standalone extension bundles can also contain duplicated helpers. These numbers measure the tested browser builds and exclude TypeScript declarations and npm metadata.
