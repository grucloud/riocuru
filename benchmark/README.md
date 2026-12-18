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
| Three scalar increments | 0.00555 | 0.01156 | 0.01153 | 0.01355 | 0.01255 |
| Map | 5.910 | 5.621 | 5.661 | 5.661 | 5.650 |
| Filter | 6.808 | 3.348 | 1.827 | 2.141 | 2.134 |
| Reduce | 4.960 | 1.644 | 0.806 | 0.791 | 0.767 |
| Map → filter → reduce | 15.18 | 10.77 | 8.178 | 9.348 | 9.284 |
| Async map → filter → reduce | 45.11 | 40.77 | 37.55 | 43.07 | 43.10 |
| Async filter | 43.91 | 36.05 | 35.85 | 36.84 | 36.57 |
| Async reduce | 31.50 | 32.08 | 29.47 | 32.28 | 32.48 |

Each collection contains the integers 0 through 999. The pipeline adds one, keeps even values and sums them. Async callbacks use promises without I/O. Each process builds reusable functions before timing, verifies outputs against native JavaScript, rotates implementation order, warms up for four batches and takes the median of eight measured batches. A checksum consumes results during timing. Use `node benchmark/performance.js --json` for one machine-readable run.

The before column comes from commit `0ccd366` on the same machine. The array loops now check for a callable `then` directly, and filtering skips falsy decisions before checking for promises. Small timing differences can vary between runs.

## Browser bundle size

Bytes from esbuild 0.28.2 targeting modern browser ESM. Each row uses the Rubico import strategy with the smallest gzip output among the three tested. The script prints all strategies. Raw means bundled before minification. Gzip uses level 9 on the minified bundle.

| Shared exports | Library | Raw | Minified | Gzip |
| --- | --- | ---: | ---: | ---: |
| pipe, map, filter, reduce | Riocuru | 7,523 | 3,681 | 1,654 |
| Same four | Rubico individual ESM | 47,082 | 16,180 | 4,273 |
| 26 core | Riocuru | 11,401 | 5,695 | 2,458 |
| 26 core | Rubico ESM | 91,280 | 30,850 | 7,869 |
| 58 core and extension | Riocuru | 15,380 | 7,939 | 3,322 |
| 58 core and extension | Rubico ESM plus individual extensions | 206,312 | 70,291 | 15,640 |

All 60 riocuru exports together weigh 3,345 bytes minified and gzipped, up from 3,327 bytes. Matching export names does not imply identical behavior. Rubico supports more calling conventions and collection types. Its standalone extension bundles can also contain duplicated helpers. These numbers measure the tested browser builds and exclude TypeScript declarations and npm metadata.
