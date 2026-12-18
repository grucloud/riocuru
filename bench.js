import { pipe, map, filter, reduce } from "riocuru";
import assert from "node:assert/strict";
import { gzipSync } from "node:zlib";
import { readFileSync, globSync } from "node:fs";
const data = Array.from({ length: 1000 }, (_, i) => i);
const inc = (x) => x + 1;
const even = (x) => x % 2 === 0;
const add = (a, b) => a + b;
const workload = pipe(map(inc), filter(even), reduce(add, 0));
const increment = async (x) => x + 1;
const asyncWork = pipe(map(increment), filter(even), reduce(add, 0));
const plain = (xs) => xs.map(inc).filter(even).reduce(add, 0);
const baseline = async (xs) =>
  (await Promise.all(xs.map(increment))).filter(even).reduce(add, 0);
async function measure(name, fn, asyncMode) {
  const count = asyncMode ? 100 : 500;
  const samples = [];
  for (let batch = 0; batch < 8; batch++) {
    let checksum = 0;
    const start = performance.now();
    for (let i = 0; i < count; i++)
      checksum += asyncMode ? await fn(data) : fn(data);
    const elapsed = performance.now() - start;
    assert.equal(checksum, 250500 * count);
    if (batch) samples.push((elapsed * 1000) / count);
  }
  console.log(
    name,
    samples.sort((a, b) => a - b)[3].toFixed(2),
    "µs per 1000 items (median of 7 batches)"
  );
}
console.log(process.version, process.arch);
await measure("native sync", plain, false);
await measure("riocuru sync", workload, false);
await measure("native async", baseline, true);
await measure("riocuru async", asyncWork, true);
const source = ["index.js", ...globSync("lib/*.js")]
  .map((file) => readFileSync(file, "utf8"))
  .join("\n");
console.log(
  Buffer.byteLength(source),
  "JS bytes,",
  gzipSync(source).length,
  "bytes concatenated + gzip"
);
