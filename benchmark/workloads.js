import assert from "node:assert/strict";
import * as rio from "../index.js";
import * as r from "rambda";
import core from "rubico/dist/rubico.mjs";
import Transducer from "rubico/dist/Transducer.mjs";
import extensions from "rubico/x/index.js";

// Rubico captures console.log at import time. Route both traces to the same sink.
let logged;
const log = console.log;
export const capture = (value) => {
  logged = value;
};
console.log = capture;
const extras = Object.fromEntries(
  await Promise.all(
    Object.keys(extensions).map(async (name) => [
      name,
      (await import("rubico/dist/x/" + name + ".mjs")).default,
    ])
  )
);
console.log = log;
export const rubico = { ...core, ...extras, Transducer };
export const rubicoPath = (name) =>
  "rubico/dist/" + (name in extensions ? "x/" : "") + name + ".mjs";
export const workloads = [];
const numbers = Array.from({ length: 1000 }, (_, i) => i);
const rows = numbers.map((i) => ({
  id: "id-" + ((i * 137) % 500),
  price: (i * 613) % 1009,
  type: "type-" + (i % 20),
  active: i % 3 === 0,
}));
const left = rows.slice(0, 500);
const right = left
  .slice(250)
  .concat(left.slice(0, 250).map((row) => ({ ...row, id: "other-" + row.id })));
const id = (row) => row.id,
  price = (row) => row.price,
  type = (row) => row.type,
  active = (row) => row.active;
const same = (a, b) => a.id === b.id;
const record = { id: 42, profile: { points: 12 }, active: true };
const inc = (value) => value + 1,
  double = (value) => value * 2,
  even = (value) => value % 2 === 0,
  positive = (value) => value >= 0;
const late = (value) => value === 999,
  pair = (value) => [value, value + 1],
  add = (a, b) => a + b;
const ignore = () => {},
  constant = () => 7;
const names = ["id", "active"];
const predicates = [positive, even];
const callbacks = [inc, double];
const lookup = (api, name) =>
  name.split(".").reduce((target, key) => target?.[key], api);
function addCase(name, input, args = null, alias = null, overrides = {}) {
  const bind = (api, key) => {
    const fn = lookup(api, key);
    return fn && (args ? fn(...args) : fn);
  };
  const funcs = [
    overrides.rio ?? bind(rio, name),
    overrides.rub ?? bind(rubico, name),
    alias ? overrides.ram ?? bind(r, alias) : undefined,
  ];
  assert.equal(typeof funcs[0], "function", name);
  if (alias) assert.equal(typeof funcs[2], "function", alias);
  workloads.push({ name, input, funcs, alias, args, async: name === "reject" });
}
for (const name of ["identity", "noop", "trace"]) addCase(name, 42);
addCase("isFunction", inc);
addCase("isString", "hello");
for (const name of [
  "isObject",
  "isPlainObject",
  "keys",
  "values",
  "size",
  "isEmpty",
])
  addCase(name, record);
addCase("has", record, ["id"]);
addCase("memoize", 42, null, null, { rio: rio.memoize()(inc) });
addCase("reject", "expected");
addCase("applyTo", inc, [42]);
addCase("objOf", 42, ["id"], "objOf");
addCase("callProp", "abcdef", ["slice", 1, 4]);
addCase("pipe", 42, callbacks, "pipe", {
  rio: (value) => rio.pipe(value, inc, double),
  rub: (value) => core.pipe(value, callbacks),
  ram: (value) => r.pipe(value, inc, double),
});
addCase("compose", 42, callbacks, null, { rub: core.compose(callbacks) });
addCase("tap", 42, [ignore], "tap");
addCase("tap.if", 42, [even, ignore]);
addCase("switchCase", 42, [even, constant, () => 0], "switcher", {
  rub: core.switchCase([even, constant, () => 0]),
  ram: (value) => r.switcher(value).is(even, 7).default(0),
});
addCase("tryCatch", 42, [inc, constant], "tryCatch", {
  ram: r.tryCatch(inc, 7),
});
addCase("when", 42, [even, inc], "when");
addCase("unless", 41, [even, inc], "unless");
addCase("not", 42, [even], "complement");
for (const [name, alias, input] of [
  ["and", "allPass", 42],
  ["or", "anyPass", -2],
])
  addCase(name, input, predicates, alias, {
    rub: core[name](predicates),
    ram: r[alias](predicates),
  });
for (const name of ["eq", "lt", "lte", "gt", "gte"])
  addCase(name, 42, [41], name === "eq" ? "equals" : null, {
    rub: core[name](41, rio.identity),
  });
for (const name of ["all", "all.series"]) addCase(name, 42, [callbacks]);
addCase("assign", record, [{ score: priceOf }]);
function priceOf(row) {
  return row.profile.points + 1;
}
addCase("evolve", record, [{ id: inc }], "evolve");
addCase("get", record, ["profile.points"], "path");
addCase("set", record, ["profile.points", 7], "modifyPath", {
  ram: r.modifyPath("profile.points", constant),
});
for (const name of ["pick", "omit"]) addCase(name, record, [names], name);
addCase("defaultsDeep", record, [{ profile: { rank: 1 } }]);
addCase(
  "mergeWith",
  [record, { profile: { rank: 1 } }],
  [{ customizer: ignore }]
);
const structuredRecord = structuredClone(record);
addCase("isDeepEqual", record, [structuredRecord], "equals", {
  rub: (value) => rubico.isDeepEqual(structuredRecord, value),
});
addCase("includes", numbers, [999], "includes", {
  ram: (values) => r.includes(values)(999),
});
addCase("isIn", 999, [numbers], "includes");
for (const [name, alias] of [
  ["first", "head"],
  ["last", "last"],
  ["flatten", "flatten"],
])
  addCase(name, name === "flatten" ? numbers.map(pair) : numbers, null, alias);
for (const name of ["append", "prepend"]) addCase(name, numbers, [1000], name);
addCase(
  "uniq",
  numbers.map((value) => value % 500),
  null,
  "uniq"
);
addCase("pluck", rows, ["id"], "pluck");
addCase("map", numbers, [inc], "map");
addCase("map.call", numbers, [
  function (value) {
    return value + this.delta;
  },
  { delta: 1 },
]);
addCase("map.entries", { a: 1, b: 2, c: 3 }, [
  ([key, value]) => [key, value + 1],
]);
addCase("map.pool", numbers, [8, inc]);
addCase("map.series", numbers, [inc]);
for (const name of ["forEach", "forEach.series"])
  addCase(name, numbers, [ignore]);
addCase("filter", numbers, [even], "filter");
addCase("filterOut", numbers, [even], "reject");
addCase("flatMap", numbers, [pair], "flatMap");
// Rambda 11 retains the accumulator in the curried function.
const finish = (values) => r.reduce(add, 0)(values);
addCase("reduce", numbers, [add, 0], "reduce", { ram: finish });
for (const name of ["scan", "reduceRight"]) addCase(name, numbers, [add, 0]);
for (const name of ["find", "findIndex"]) addCase(name, numbers, [late], name);
addCase("some", numbers, [late], "any");
addCase("every", numbers, [positive], "all");
for (const [name, fn] of [
  ["groupBy", type],
  ["countBy", type],
  ["sortBy", price],
  ["uniqBy", id],
  ["partition", active],
])
  addCase(name, rows, [fn], name);
addCase("indexBy", rows, ["id"], "indexBy");
const minimum = (best, item) => r.minBy(price, best)(item);
const maximum = (best, item) => r.maxBy(price, best)(item);
addCase("minBy", rows, [price], "minBy", {
  ram: (values) => values.reduce(minimum),
});
addCase("maxBy", rows, ["price"], "maxBy", {
  ram: (values) => values.reduce(maximum),
  rio: rio.maxBy(price),
});
addCase("differenceWith", right, [same, left]);
addCase("intersectionWith", [left, right], [same], "intersectionWith", {
  ram: adaptPair(r.intersectionWith(same, left)),
});
addCase("unionWith", [left, right], [same], "unionWith", {
  ram: adaptPair(r.unionWith(same, left)),
});
function adaptPair(fn) {
  return (pair) => fn(pair[1]);
}
const sentence = "The quick brown fox, the lazy dog, ".repeat(20);
for (const [name, args, alias] of [
  ["endsWith", ["dog, "]],
  ["startsWith", ["The"]],
  ["match", [/the/gi], "match"],
  ["replace", ["fox", "cat"], "replace"],
  ["replaceAll", ["fox", "cat"], "replaceAll"],
  ["split", [", "], "split"],
])
  addCase(name, sentence, args, alias, {
    // Rambda takes a list of patterns, and only replaces every match with a global one
    ram: name === "replaceAll" ? r.replaceAll([/fox/g], "cat") : undefined,
  });
for (const name of ["toLowerCase", "toUpperCase", "trim"])
  addCase(name, sentence);
addCase("at", numbers, [-1]);
addCase("slice", numbers, [100, 200]);
addCase("join", numbers, ["-"], "join");
for (const name of ["take", "drop"]) addCase(name, numbers, [500], name);
// Reading all the items is part of the cost of a lazy iterator
addCase("lazy", numbers, null, null, {
  rio: (values) => Array.from(rio.lazy(values)),
});
workloads.push({
  name: "lazyAsync",
  input: numbers,
  funcs: [
    (values) => Array.fromAsync(rio.lazyAsync(values)),
    undefined,
    undefined,
  ],
  alias: null,
  args: null,
  async: true,
});
const reverse = (a, b) => (a < b ? 1 : a > b ? -1 : 0);
const unsorted = Object.fromEntries(
  numbers.slice(0, 100).map((i) => ["key-" + ((i * 37) % 100), i])
);
addCase("sortKeys", unsorted);
addCase("sortKeys.with", unsorted, [reverse]);
const tree = {
  name: "root",
  children: numbers.slice(0, 100).map((i) => ({
    name: "node-" + i,
    size: i,
    children: [{ name: "leaf-" + i, size: i + 1 }],
  })),
};
const isLeafSize = (value) => typeof value !== "number" || even(value);
const addToSize = (value) => (typeof value === "number" ? value + 1 : value);
addCase("sortKeys.deep", tree, [{}]);
addCase("map.deep", tree, [addToSize]);
addCase("filter.deep", tree, [isLeafSize]);
addCase("filterOut.deep", tree, [isLeafSize]);
addCase("pluck.deep", tree, ["name"]);
addCase("values.deep", tree, []);
addCase("transform", numbers, null, null, {
  rio: rio.transform(rio.Transducer.map(inc), () => []),
  rub: core.transform(Transducer.map(inc), () => []),
});
for (const [name, fn] of Object.entries({
  map: inc,
  filter: even,
  flatMap: pair,
  forEach: ignore,
  passthrough: null,
  tryCatch: null,
})) {
  const build = (api) => {
    const transducer =
      name === "tryCatch"
        ? api.tryCatch(api.map(inc), ignore)
        : fn
        ? api[name](fn)
        : api[name];
    const step = transducer(add);
    return (input) => input.reduce(step, 0);
  };
  addCase("Transducer." + name, numbers, null, null, {
    rio: build(rio.Transducer),
    rub: build(Transducer),
  });
}
const expected = Object.entries(rio).flatMap(([name, fn]) => [
  ...(typeof fn === "function" ? [name] : []),
  ...Object.keys(fn).map((key) => name + "." + key),
]);
assert.deepEqual(workloads.map(({ name }) => name).sort(), expected.sort());
workloads.sort((left, right) => left.name.localeCompare(right.name));
export function checkTrace() {
  assert.equal(logged, 42);
  logged = undefined;
}

const sync = new Map(workloads.map((workload) => [workload.name, workload]));
const later = (fn) =>
  async function (...args) {
    return fn.apply(this, args);
  };
const increment = later(inc);
const isEven = later(even);
const stages = [increment, later(double)];
const asyncAliases = {
  pipe: "pipeAsync",
  map: "mapParallelAsync",
  "map.series": "mapAsync",
  "map.pool": "mapParallelAsync",
  filter: "filterAsync",
};

function asyncCase(name, args, options = {}) {
  const original = sync.get(name);
  const input = options.input ?? original.input;
  const alias = asyncAliases[name];
  const funcs = [
    options.rio ?? lookup(rio, name)(...args),
    options.rub === null
      ? undefined
      : options.rub ?? lookup(rubico, name)?.(...args),
    options.ram ?? (alias ? r[alias](...args) : undefined),
  ];
  workloads.push({
    name,
    input,
    funcs,
    alias,
    async: true,
    reference: options.reference ?? original.funcs[0],
  });
}

for (const name of [
  "map",
  "map.call",
  "map.deep",
  "map.entries",
  "map.series",
  "forEach",
  "forEach.series",
  "filter",
  "filter.deep",
  "filterOut",
  "filterOut.deep",
  "flatMap",
  "reduce",
  "reduceRight",
  "scan",
  "find",
  "findIndex",
  "some",
  "every",
  "groupBy",
  "sortBy",
  "uniqBy",
  "partition",
  "countBy",
  "tap",
  "when",
  "unless",
  "not",
  "tryCatch",
]) {
  const [fn, ...args] = sync.get(name).args;
  asyncCase(name, [later(fn), ...args]);
}
asyncCase("map.pool", [8, increment], {
  ram: r.mapParallelAsync(increment, 8),
});
asyncCase("pipe", stages, {
  rio: (value) => rio.pipe(value, ...stages),
  rub: (value) => core.pipe(value, stages),
  ram: (value) => r.pipeAsync(value, ...stages),
});
asyncCase("compose", stages, { rub: core.compose(stages) });
asyncCase("tap.if", [isEven, later(ignore)]);
const branches = [isEven, later(constant), () => 0];
asyncCase("switchCase", branches, { rub: core.switchCase(branches) });
for (const name of ["and", "or"]) {
  const checks = predicates.map(later);
  asyncCase(name, checks, { rub: core[name](checks) });
}
for (const name of ["eq", "lt", "lte", "gt", "gte"])
  asyncCase(name, [41, later(rio.identity)]);
for (const name of ["all", "all.series"]) asyncCase(name, [stages]);
asyncCase("assign", [{ score: later(priceOf) }]);
asyncCase("evolve", [{ id: increment }]);
asyncCase("set", ["profile.points", later(constant)]);
asyncCase("applyTo", [42], { input: increment, reference: () => 43 });
asyncCase("memoize", [], { rio: rio.memoize()(increment) });
asyncCase("indexBy", [later(id)]);
asyncCase("minBy", [later(price)]);
asyncCase("maxBy", [later(price)], { rub: null });
asyncCase("transform", [rio.Transducer.map(increment), () => []], {
  rub: core.transform(Transducer.map(increment), () => []),
});
for (const [name, fn] of Object.entries({
  map: inc,
  filter: even,
  flatMap: pair,
  forEach: ignore,
  tryCatch: inc,
  passthrough: null,
})) {
  const build = (api) => {
    const transducer =
      name === "tryCatch"
        ? api.tryCatch(api.map(increment), ignore)
        : fn
        ? api[name](later(fn))
        : api[name];
    const step = transducer(fn ? add : later(add));
    return async (input) => {
      let total = 0;
      for (const item of input) total = await step(total, item);
      return total;
    };
  };
  asyncCase("Transducer." + name, [], {
    rio: build(rio.Transducer),
    rub: build(Transducer),
  });
}
// Bound quadratic promise workloads while retaining 50% overlap.
const smallLeft = left.slice(0, 40),
  smallRight = left.slice(20, 60);
asyncCase("differenceWith", [later(same), smallLeft], {
  input: smallRight,
  reference: rio.differenceWith(same, smallLeft),
});
for (const name of ["intersectionWith", "unionWith"])
  asyncCase(name, [later(same)], { input: [smallLeft, smallRight] });

for (const async of [false, true]) {
  const mapper = async ? increment : inc;
  const steps = [rio.map(mapper), rio.filter(even), rio.reduce(add, 0)];
  const operations = [core.map(mapper), core.filter(even), core.reduce(add, 0)];
  const pipeline = async ? r.pipeAsync : r.pipe;
  const map = async ? r.mapParallelAsync(mapper) : r.map(mapper);
  const filter = r.filter(even);
  workloads.push({
    name: "map → filter → reduce",
    async,
    input: numbers,
    composite: true,
    reference: () => 250500,
    funcs: [
      (values) => rio.pipe(values, ...steps),
      (values) => core.pipe(values, operations),
      (values) => pipeline(values, map, filter, finish),
    ],
  });
}

// Only Riocuru has lazy iterators: compare each lazy row with the eager one above it
const firstTen = (values) => values.slice(0, 10);
const eagerSteps = [rio.map(inc), rio.filter(even)];
for (const [end, reference, rioEnd, rubEnd, ramEnd] of [
  [
    "take(10)",
    () => [2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
    rio.take(10),
    firstTen,
    r.take(10),
  ],
  ["first", () => 2, rio.first, rubico.first, r.head],
]) {
  const operations = [core.map(inc), core.filter(even), rubEnd];
  const map = r.map(inc),
    filter = r.filter(even);
  workloads.push(
    {
      name: `map → filter → ${end}`,
      async: false,
      input: numbers,
      composite: true,
      reference,
      funcs: [
        (values) => rio.pipe(values, ...eagerSteps, rioEnd),
        (values) => core.pipe(values, operations),
        (values) => r.pipe(values, map, filter, ramEnd),
      ],
    },
    {
      name: `map → filter → ${end}, lazy`,
      async: false,
      input: numbers,
      composite: true,
      reference,
      funcs: [
        end === "first"
          ? (values) => rio.pipe(values, rio.lazy, ...eagerSteps, rioEnd)
          : (values) =>
              rio.pipe(values, rio.lazy, ...eagerSteps, rioEnd, Array.from),
        undefined,
        undefined,
      ],
    }
  );
}
const lazySteps = [rio.lazy, ...eagerSteps, rio.reduce(add, 0)];
workloads.push({
  name: "map → filter → reduce, lazy",
  async: false,
  input: numbers,
  composite: true,
  reference: () => 250500,
  funcs: [(values) => rio.pipe(values, ...lazySteps), undefined, undefined],
});

workloads.sort(
  (a, b) => Number(a.async) - Number(b.async) || a.name.localeCompare(b.name)
);
