# Riocuru 0.1.0 vs Rubico 2.24.0

Run from the project root on Node 26. Only the isolated benchmark package installs Rubico and esbuild. Neither ships in riocuru.

```sh
npm ci --prefix benchmark
npm run bench:compare
```

## Execution time

Apple M2, Node 26.15.1, microseconds per operation. Lower is better. Each row reports the median of five independent Node processes for the current run. The npm column uses Rubico’s default Node entry point and ESM uses its published `dist/rubico.mjs`.

| Workload | Native | Riocuru before | Riocuru now | Rubico npm | Rubico ESM |
| --- | ---: | ---: | ---: | ---: | ---: |
| Three scalar increments | 0.00556 | 0.01153 | 0.01162 | 0.01357 | 0.01248 |
| Map | 5.872 | 5.661 | 1.128 | 5.659 | 5.681 |
| Filter | 6.834 | 1.827 | 1.784 | 2.091 | 2.101 |
| Reduce | 4.903 | 0.806 | 0.613 | 0.761 | 0.766 |
| Map → filter → reduce | 15.26 | 8.178 | 3.571 | 9.294 | 9.248 |
| Async map → filter → reduce | 46.09 | 37.55 | 38.17 | 42.69 | 42.71 |
| Async filter | 43.58 | 35.85 | 33.92 | 36.84 | 36.47 |
| Async reduce | 31.91 | 29.47 | 29.28 | 32.15 | 31.32 |

Each collection contains the integers 0 through 999. The pipeline adds one, keeps even values and sums them. Async callbacks use promises without I/O. Each process builds reusable functions before timing, verifies outputs against native JavaScript, rotates implementation order, warms up for four batches and takes the median of eight measured batches. A checksum consumes results during timing. Use `node benchmark/performance.js --json` for one machine-readable run.

The before column is the median of three processes at commit `d08dc20`. Mapping now detects promises while collecting results. Reduction processes two items per loop and checks each result before proceeding. Async filtering preallocates space for the remaining decisions.

Riocuru finished ahead of Rubico ESM on all eight workloads in each of the five processes. These results apply to the callbacks, data and runtime above. Different data types, mixed callbacks, I/O or a different JavaScript engine can change the ranking.

## Browser bundle size

Bytes from esbuild 0.28.2 targeting modern browser ESM. Each row uses the Rubico import strategy with the smallest gzip output among the three tested. The script prints all strategies. Raw means bundled before minification. Gzip uses level 9 on the minified bundle.

| Shared exports | Library | Raw | Minified | Gzip |
| --- | --- | ---: | ---: | ---: |
| pipe, map, filter, reduce | Riocuru | 7,872 | 3,865 | 1,713 |
| Same four | Rubico individual ESM | 47,082 | 16,180 | 4,273 |
| 26 core | Riocuru | 11,750 | 5,879 | 2,513 |
| 26 core | Rubico ESM | 91,280 | 30,850 | 7,869 |
| 58 core and extension | Riocuru | 15,729 | 8,122 | 3,371 |
| 58 core and extension | Rubico ESM plus individual extensions | 206,312 | 70,291 | 15,640 |

All 60 riocuru exports together weigh 3,400 bytes minified and gzipped, up from 3,345 bytes. Matching export names does not imply identical behavior. Rubico supports more calling conventions and collection types. Its standalone extension bundles can also contain duplicated helpers. These numbers measure the tested browser builds and exclude TypeScript declarations and npm metadata.
