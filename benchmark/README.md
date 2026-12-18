# Riocuru 0.1.0 vs Rubico 2.24.0

Run from the project root on Node 26. Only the isolated benchmark package installs Rubico and esbuild. Neither ships in riocuru.

```sh
npm ci --prefix benchmark
npm run bench:compare
```

## Execution time

Apple M2, Node 26.15.1, microseconds per operation. Lower is better. Each row reports the median of three independent Node processes. The npm column uses Rubico’s default Node entry point and ESM uses its published `dist/rubico.mjs`.

| Workload | Native | Riocuru before | Riocuru now | Rubico npm | Rubico ESM |
| --- | ---: | ---: | ---: | ---: | ---: |
| Three scalar increments | 0.00555 | 0.01165 | 0.01156 | 0.01355 | 0.01247 |
| Map | 5.859 | 5.726 | 5.621 | 5.609 | 5.642 |
| Filter | 6.824 | 17.750 | 3.348 | 2.085 | 2.087 |
| Reduce | 4.886 | 5.997 | 1.644 | 0.775 | 0.759 |
| Map → filter → reduce | 15.08 | 31.98 | 10.77 | 9.281 | 9.269 |
| Async map → filter → reduce | 45.06 | 57.28 | 40.77 | 43.17 | 42.78 |
| Async filter | 44.76 | 42.74 | 36.05 | 37.03 | 36.94 |
| Async reduce | 31.67 | 53.19 | 32.08 | 32.11 | 32.40 |

Each collection contains the integers 0 through 999. The pipeline adds one, keeps even values and sums them. Async callbacks use promises without I/O. Each process builds reusable functions before timing, verifies outputs against native JavaScript, rotates implementation order, warms up for four batches and takes the median of eight measured batches. A checksum consumes results during timing. Use `node benchmark/performance.js --json` for one machine-readable run.

The before column comes from the original run on the same machine. Array filtering now keeps synchronous matches in one pass and buffers decisions only from the first promise onward. Array reduction uses a dedicated loop and switches to sequential async execution at the first pending accumulator. Small timing differences can vary between runs.

## Browser bundle size

Bytes from esbuild 0.28.2 targeting modern browser ESM. Each row uses the Rubico import strategy with the smallest gzip output among the three tested. The script prints all strategies. Raw means bundled before minification. Gzip uses level 9 on the minified bundle.

| Shared exports | Library | Raw | Minified | Gzip |
| --- | --- | ---: | ---: | ---: |
| pipe, map, filter, reduce | Riocuru | 7,463 | 3,634 | 1,640 |
| Same four | Rubico individual ESM | 47,082 | 16,180 | 4,273 |
| 26 core | Riocuru | 11,341 | 5,648 | 2,442 |
| 26 core | Rubico ESM | 91,280 | 30,850 | 7,869 |
| 58 core and extension | Riocuru | 15,320 | 7,892 | 3,302 |
| 58 core and extension | Rubico ESM plus individual extensions | 206,312 | 70,291 | 15,640 |

All 60 riocuru exports together weigh 3,327 bytes minified and gzipped, up from 3,121 bytes. Matching export names does not imply identical behavior. Rubico supports more calling conventions and collection types. Its standalone extension bundles can also contain duplicated helpers. These numbers measure the tested browser builds and exclude TypeScript declarations and npm metadata.
