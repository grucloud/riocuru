import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { writeFileSync, readFileSync } from "node:fs";
import { cpus } from "node:os";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { build, version } from "esbuild";
import { workloads, capture, checkTrace, rubicoPath } from "./workloads.js";

function normalize(value, name) {
  if (["indexBy", "groupBy", "countBy"].includes(name))
    return value instanceof Map ? Object.fromEntries(value) : { ...value };
  return value;
}
async function verify() {
  for (const { name, input, funcs, async, reference } of workloads) {
    const initial =
      typeof input === "function" ? input : structuredClone(input);
    let expected = reference ? normalize(reference(input), name) : undefined;
    for (const [index, fn] of funcs.entries()) {
      if (!fn) continue;
      try {
        const raw = fn(input);
        if (name === "reject") {
          await assert.rejects(raw, (error) => error === input);
          continue;
        }
        assert.equal(
          typeof raw?.then === "function",
          async,
          "unexpected return mode"
        );
        if (name === "trace") checkTrace();
        const result = normalize(async ? await raw : raw, name);
        if (index === 0 && !reference) expected = result;
        else assert.deepEqual(result, expected);
        assert.deepEqual(input, initial);
      } catch (error) {
        console.error(name, async, index, error.message.slice(0, 140));
        process.exitCode = 1;
      }
    }
  }
}
const isWorker = process.argv[2] === "--worker";
const log = console.log;
// Not in the workers: V8 no longer inlines a callback once a function has received several ones,
// and Riocuru and Rubico take sync and async callbacks in the same function.
if (!isWorker) {
  console.log = capture;
  await verify();
  await verify();
  console.log = log;
  if (process.exitCode) process.exit(1);
}

const libs = ["Riocuru", "Rubico", "Rambda"];
const median = (values) =>
  values.toSorted((a, b) => a - b)[Math.floor(values.length / 2)];
let sink;
const ignore = () => {};
async function measure({ name, input, funcs, async }, index, count) {
  const fn = funcs[index];
  const start = performance.now();
  if (name === "reject") {
    for (let i = 0; i < count; i++) await fn(input).catch(ignore);
  } else if (async) {
    for (let i = 0; i < count; i++) sink = await fn(input);
  } else {
    for (let i = 0; i < count; i++) sink = fn(input);
  }
  return ((performance.now() - start) * 1000) / count;
}
const modes = ["Sync", "Async"];
const inMode = (mode) =>
  workloads.filter(({ async }) => async === (mode === "Async"));
async function worker(mode, seed) {
  const results = [];
  for (const workload of inMode(mode)) {
    const { funcs } = workload;
    const counts = [],
      samples = funcs.map(() => []);
    for (const [index, fn] of funcs.entries()) {
      if (!fn) continue;
      let count = 1;
      while (count < 100000) {
        const time = await measure(workload, index, count);
        if (time * count >= 500) break;
        count = Math.min(count * 8, 100000);
      }
      counts[index] = count;
    }
    for (let round = 0; round < 10; round++) {
      for (let offset = 0; offset < 3; offset++) {
        const index = (seed + offset + round) % 3;
        if (!funcs[index]) continue;
        const time = await measure(workload, index, counts[index]);
        if (round >= 3) samples[index].push(time);
      }
    }
    results.push(
      samples.map((sample) => (sample.length ? median(sample) : null))
    );
  }
  return results;
}
const directory = fileURLToPath(new URL(".", import.meta.url));
const cache = new Map();
function bundle(index, names, combined = false) {
  const roots = [...new Set(names.map((name) => name.split(".")[0]))];
  const core = roots.filter(
    (name) => !rubicoPath(name).includes("/x/") && name !== "Transducer"
  );
  const whole = combined
    ? "export {" + core.join(",") + '} from "rubico/dist/rubico.mjs";\n'
    : "";
  const source =
    index === 1
      ? whole +
        roots
          .filter((name) => !combined || !core.includes(name))
          .map(
            (name) =>
              "export {default as " +
              name +
              '} from "' +
              rubicoPath(name) +
              '";'
          )
          .join("\n")
      : "export {" +
        roots.join(",") +
        '} from "' +
        (index === 0 ? "../index.js" : "rambda") +
        '";';
  if (!cache.has(source))
    cache.set(
      source,
      build({
        stdin: { contents: source, resolveDir: directory },
        platform: "browser",
        format: "esm",
        bundle: true,
        target: "esnext",
        minify: true,
        legalComments: "none",
        write: false,
      }).then(({ outputFiles }) => {
        const bytes = outputFiles[0].contents;
        return [bytes.length, gzipSync(bytes).length];
      })
    );
  return cache.get(source);
}
const moduleName = (workload, index) =>
  index === 2 ? workload.alias : workload.name;
const pkg = (path) =>
  JSON.parse(readFileSync(directory + path + "/package.json")).version;
const table =
  "| Function | Riocuru | Rubico | Rambda |\n|---|---:|---:|---:|\n";
const row = (name, values) => "| " + name + " | " + values.join(" | ") + " |\n";
const code = (name) => "`" + name + "`";
const label = (w) =>
  code(w.name) + (w.alias && w.alias !== w.name ? " / " + code(w.alias) : "");
function rank(values, metric) {
  const [best, second] = values.filter(Number.isFinite).sort((a, b) => a - b);
  const winner = best < second ? values.indexOf(best) : -1;
  const cells = values.map((value, index) => {
    if (!Number.isFinite(value)) return "—";
    const text =
      metric === "faster"
        ? value.toFixed(value < 1 ? 5 : 3) + " µs"
        : (value / 1000).toFixed(3) + " kB";
    if (second === undefined || value !== best) return text;
    if (winner === -1) return `**${text} (tie)**`;
    const percent =
      (100 * (second - best)) / (metric === "faster" ? best : second);
    const margin = percent < 0.05 ? "<0.1" : percent.toFixed(1);
    return `**${text} (${margin}% ${metric})**`;
  });
  return { winner, cells };
}

function sizeCells(pairs) {
  const min = rank(
    pairs.map((pair) => pair?.[0]),
    "smaller"
  ).cells;
  const gzip = rank(
    pairs.map((pair) => pair?.[1]),
    "smaller"
  ).cells;
  return pairs.map((pair, i) => (pair ? min[i] + " / " + gzip[i] : "—"));
}

const run = (mode, seed) =>
  JSON.parse(
    execFileSync(
      process.execPath,
      [fileURLToPath(import.meta.url), "--worker", mode, seed],
      { encoding: "utf8" }
    )
  );

function measureMode(mode) {
  // About one process in six is slower as a whole: a median of five leaves it out
  const runs = [0, 1, 2, 3, 4].map((seed) => run(mode, seed));
  const total = {
    mode,
    times: table,
    counts: [0, 0, 0],
    wins: [0, 0, 0],
    shared: 0,
    commonWins: [0, 0, 0],
  };
  for (const [id, w] of inMode(mode).entries()) {
    const values = libs.map((_, i) => {
      if (!w.funcs[i]) return Infinity;
      total.counts[i]++;
      return median(runs.map((results) => results[id][i]));
    });
    const { winner, cells } = rank(values, "faster");
    if (winner >= 0) total.wins[winner]++;
    if (w.funcs.every(Boolean)) {
      total.shared++;
      if (winner >= 0) total.commonWins[winner]++;
    }
    total.times += row(label(w), cells);
  }
  return total;
}

async function report() {
  const totals = modes.map(measureMode);
  let sizes = table;
  const imports = new Map();
  for (const w of workloads)
    if (!w.composite && !imports.has(label(w))) imports.set(label(w), w);
  const exports = [...imports.values()].sort((a, b) =>
    a.name.localeCompare(b.name)
  );
  for (const w of exports) {
    const bytes = await Promise.all(
      libs.map((_, i) => (w.funcs[i] ? bundle(i, [moduleName(w, i)]) : null))
    );
    sizes += row(label(w), sizeCells(bytes));
  }
  const common = exports.filter((w) => w.funcs.every(Boolean));
  const total = await Promise.all(
    libs.map((_, i) =>
      bundle(
        i,
        common.map((w) => moduleName(w, i))
      )
    )
  );
  const combined = await bundle(
    1,
    common.map((w) => w.name),
    true
  );
  if (combined[1] < total[1][1]) total[1] = combined;
  const summary =
    table +
    totals
      .map(
        ({ mode, counts, wins, shared, commonWins }) =>
          row(mode + " workloads", counts) +
          row(mode + " wins across comparable workloads", wins) +
          row(
            mode + " wins across " + shared + " three-way comparisons",
            commonWins
          )
      )
      .join("") +
    row("Shared imports, min / gzip", sizeCells(total));
  const contents = `# Riocuru, Rubico and Rambda

Run from the repository root with Node 26.

\`\`\`sh
npm ci --prefix benchmark
npm run bench
\`\`\`

Node ${process.version}, ${
    cpus()[0].model
  }. Riocuru working tree (package ${pkg("..")}), Rubico ${pkg(
    "node_modules/rubico"
  )}, Rambda ${pkg("node_modules/rambda")}.

${summary}
## Runtime

Median microseconds per call. Bold percentages compare the winner with the runner-up using unrounded measurements. Faster means more calls per second. Ties and single-library results earn no wins. Small gaps can change between runs. A dash means no comparable direct API was measured. The second name after a slash identifies Rambda’s equivalent. Counts give each operation equal weight.

${totals.map(({ mode, times }) => "### " + mode + "\n\n" + times).join("\n")}
## Method

- The runner checks every Riocuru function, attached method and Transducer member against its workload inventory. It checks outputs and unchanged inputs twice before timing to catch stateful functions. For indexBy, countBy and groupBy it compares Map and object entries outside the timer.
- Sync and async cases run in separate Node processes, five of each, one after the other. V8 no longer inlines a callback once a function has received several ones, sync or async, and each call then costs about 4 ns more. Riocuru and Rubico take both in the same function, whereas Rambda has separate ones: in one process, Rambda alone would avoid this cost. An application with several callbacks for one function pays this cost with every library.
- The five processes rotate implementation order. Each calibrates batch counts, warms up for three rounds and reports the median of seven rounds. The table takes the median of the five process medians, as some processes are slower as a whole.
- Async cases await each call, including rejection handling for reject. Callbacks return promises without network or timer delays. Rambda mapParallelAsync uses batches of eight for map.pool and unbounded parallelism for map. Rambda mapAsync and filterAsync run serially. Trace writes to a memory sink. Memoize measures a warm cache. Sync transducers use array reduction. Async transducers await each step. The tryCatch cases measure success.
- Collection inputs generally contain 1,000 integers or records with 500 IDs, 20 groups and dense integer prices. Sync set operations use two arrays of 500 unique IDs and async ones use 40 IDs per array, both with 50% overlap in the same order. Rambda intersectionWith retains duplicates. Riocuru checks for duplicates and can reuse comparisons here.
- Text functions read a text of 700 characters, and deep ones a tree of 201 objects. Rambda replaceAll takes a list of global patterns. The lazy case reads all the items of its iterator. Only Riocuru has lazy iterators, so each lazy pipeline has a single result, to compare with the eager pipeline above it: laziness pays when the pipeline stops early, and costs time when it reads everything.
- Timings apply to these inputs. APIs can differ on other types, missing values, duplicates or promises. Functions are prebuilt where possible. Rambda minBy and maxBy compare two items, so the timer includes native reduction. Rambda 11 retains the accumulator across calls, so each reduction starts with a fresh reducer. Rambda includes takes the container first. Pipe runs eagerly in all three libraries. Rambda equals also handles scalar equality in the eq row.
- See [workloads.js](workloads.js) for exact arguments, adapters and inputs.

## Bundle size

Minified / gzipped sizes in kB (1 kB = 1,000 bytes). Each percentage shows the reduction against the next smallest bundle for that metric. esbuild ${version} bundles browser ESM exports targeting esnext. Attached methods use the whole parent export. Rubico uses individual ESM builds, including extensions. The shared Rubico result uses the smaller gzip of individual builds and a combined core build with extensions. The shared bundle counts each root export once and excludes workload adapters. Individual sizes include common code and cannot be added together. Repeated imports across modes appear once. The composite pipeline has no standalone export.

${sizes}`;
  writeFileSync(directory + "README.md", contents);
  console.log(summary);
}
if (isWorker) {
  console.log = capture;
  const results = await worker(process.argv[3], Number(process.argv[4]));
  console.log = log;
  log(JSON.stringify(results));
} else await report();
