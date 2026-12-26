import { cases, extras } from "./extended.js";
import assert from "node:assert/strict";
import { cpus } from "node:os";
import * as rio from "../index.js";
import rubico from "rubico/dist/rubico.mjs";
import { createRequire } from "node:module";
const pkg = createRequire(import.meta.url)("rubico/package.json");

const input = Object.freeze(Array.from({ length: 1000 }, (_, i) => i));
// Keep the timed arrays in their ordinary mutable representation.
const data = [...input];
const inc = (x) => x + 1;
const even = (x) => x % 2 === 0;
const add = (a, b) => a + b;
const asyncInc = async (x) => x + 1;
const asyncEven = async (x) => x % 2 === 0;
const asyncAdd = async (a, b) => a + b;
const native = {
  pipe:
    (...stages) =>
    (x) =>
      stages.reduce((v, fn) => fn(v), x),
  map: (fn) => (xs) => xs.map(fn),
  filter: (fn) => (xs) => xs.filter(fn),
  reduce: (fn, start) => (xs) => xs.reduce(fn, start),
  reduceRight: (fn, start) => (xs) => xs.reduceRight(fn, start),
};
const pipeline = (api, mapper = inc) =>
  api.pipe(api.map(mapper), api.filter(even), api.reduce(add, 0));
const workloads = [
  ["pipe (3 scalar stages)", 200000, 1, (api) => api.pipe(inc, inc, inc)],
  ["map", 1000, data, (api) => api.map(inc)],
  ["filter", 1000, data, (api) => api.filter(even)],
  ["reduce", 1000, data, (api) => api.reduce(add, 0)],
  ["reduceRight", 1000, data, (api) => api.reduceRight?.(add, 0)],
  ["pipeline", 500, data, (api) => pipeline(api)],
  [
    "async map pipeline",
    100,
    data,
    (api) =>
      api === native
        ? async (xs) =>
            (await Promise.all(xs.map(asyncInc))).filter(even).reduce(add, 0)
        : pipeline(api, asyncInc),
  ],
  [
    "async filter",
    100,
    data,
    (api) =>
      api === native
        ? async (xs) => {
            const flags = await Promise.all(xs.map(asyncEven));
            return xs.filter((_, i) => flags[i]);
          }
        : api.filter(asyncEven),
  ],
  [
    "async reduce",
    40,
    data,
    (api) =>
      api === native
        ? async (xs) => {
            let sum = 0;
            for (const x of xs) sum = await asyncAdd(sum, x);
            return sum;
          }
        : api.reduce(asyncAdd, 0),
  ],
  [
    "async reduceRight",
    40,
    data,
    (api) =>
      api === native
        ? async (xs) => {
            let sum = 0;
            for (let i = xs.length - 1; i >= 0; i--)
              sum = await asyncAdd(sum, xs[i]);
            return sum;
          }
        : api.reduceRight?.(asyncAdd, 0),
  ],
];
const implementations = {
  native,
  riocuru: rio,
  rubico,
};
function median(samples) {
  const sorted = samples.toSorted((a, b) => a - b);
  const mid = sorted.length / 2;
  return (sorted[mid - 1] + sorted[mid]) / 2;
}
const defaultScore = (value) =>
  Array.isArray(value) ? value.length + value[0] + value.at(-1) : value;
async function time(fn, x, count, isAsync, expected, score) {
  let sum = 0;
  const start = performance.now();
  if (isAsync) for (let i = 0; i < count; i++) sum += score(await fn(x));
  else for (let i = 0; i < count; i++) sum += score(fn(x));
  const elapsed = performance.now() - start;
  assert.equal(sum, count * score(expected));
  return (1000 * elapsed) / count;
}
const json = process.argv.includes("--json");
if (!json)
  console.log(process.version, cpus()[0].model, "Rubico", pkg.version, "µs/op");
const results = {};
const extended = {
  ...implementations,
  rubico: { ...rubico, ...extras },
};
const suite = workloads.map(([name, count, input, build]) => ({
  name,
  count,
  input,
  build,
  score: defaultScore,
}));
for (const { name, count, input: x, build, plain, score } of [
  ...suite,
  ...cases,
]) {
  const original = structuredClone(x);
  const isAsync = name.startsWith("async");
  const runs = Object.entries(plain ? extended : implementations)
    .map(([label, api]) => ({
      label,
      fn: plain && label === "native" ? plain : build(api),
      samples: [],
    }))
    .filter(({ fn }) => fn);
  const expected = await runs[0].fn(x);
  for (const { fn, label } of runs) {
    const output = fn(x);
    assert.equal(
      typeof output?.then === "function",
      isAsync,
      name + " " + label + " async mode"
    );
    assert.deepEqual(await output, expected, name + " " + label);
    assert.deepEqual(x, original, name + " " + label + " mutated input");
  }
  for (let i = 0; i < 12; i++) {
    runs.push(runs.shift());
    for (const { fn, samples } of runs) {
      const value = await time(fn, x, count, isAsync, expected, score);
      if (i >= 4) samples.push(value);
    }
  }
  const row = Object.fromEntries(
    runs.map(({ label, samples }) => [
      label,
      Number(median(samples).toPrecision(4)),
    ])
  );
  results[name] = row;
  assert.deepEqual(x, original);
}
if (json) console.log(JSON.stringify(results));
else console.table(results);
