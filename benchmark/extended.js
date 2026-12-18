import x from "rubico/x/index.js";
import find from "rubico/dist/x/find.mjs";
import findIndex from "rubico/dist/x/findIndex.mjs";
import groupBy from "rubico/dist/x/groupBy.mjs";
import uniq from "rubico/dist/x/uniq.mjs";
import pluck from "rubico/dist/x/pluck.mjs";
import when from "rubico/dist/x/when.mjs";
import unless from "rubico/dist/x/unless.mjs";
import filterOut from "rubico/dist/x/filterOut.mjs";

export const extras = {
  "rubico npm": x,
  "rubico esm": {
    find,
    findIndex,
    groupBy,
    uniq,
    pluck,
    when,
    unless,
    filterOut,
  },
};

const numbers = Array.from({ length: 1000 }, (_, i) => i);
const records = numbers.map((id) => ({
  id,
  team: id % 10,
  profile: { points: id + 1 },
}));
const record = records[42];
const point = (x) => x.profile.points;
const inc = (x) => x + 1;
const double = (x) => x * 2;
const even = (x) => x % 2 === 0;
const late = (x) => x === 999;
const positive = (x) => x >= 0;
const bucket = (x) => x % 10;
const pair = (x) => [x, x + 1];
const value = (x) => x;
const length = (xs) => xs.length + xs[0] + xs.at(-1);
const groups = (m) => m.size + m.get(0).length;
const asyncFn = (fn) => async (x) => fn(x);
const failure = new Error("expected");
const fail = () => {
  throw failure;
};
const recover = (_, n) => n + 1;

async function serialMap(xs, fn, limit = 1) {
  let i = 0;
  const result = new Array(xs.length);
  async function worker() {
    while (i < xs.length) {
      const index = i++;
      result[index] = await fn(xs[index]);
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return result;
}
async function locate(xs, test) {
  for (let i = 0; i < xs.length; i++) if (await test(xs[i])) return i;
  return -1;
}

export const cases = [];
function add(name, input, build, plain, score = value, count = 3000) {
  cases.push({ name, input, build, plain, score, count });
}
function both(
  name,
  input,
  fn,
  build,
  sync,
  asyncBaseline,
  score = value,
  count = 200,
  asyncCount = 12
) {
  add(name, input, (api) => build(api, fn), sync(fn), score, count);
  const callback = asyncFn(fn);
  add(
    "async " + name,
    input,
    (api) => build(api, callback),
    asyncBaseline(callback),
    score,
    asyncCount
  );
}

both(
  "compose",
  42,
  inc,
  (r, f) => r.compose(double, f),
  (f) => (n) => double(f(n)),
  (f) => async (n) => double(await f(n)),
  value,
  40000,
  1500
);
both(
  "tap",
  42,
  inc,
  (r, f) => r.tap(f),
  (f) => (n) => {
    f(n);
    return n;
  },
  (f) => async (n) => {
    await f(n);
    return n;
  },
  value,
  40000,
  1500
);
both(
  "switchCase",
  42,
  even,
  (r, f) => r.switchCase(f, double, inc),
  (f) => (n) => f(n) ? double(n) : inc(n),
  (f) => async (n) => (await f(n)) ? double(n) : inc(n),
  value,
  40000,
  1500
);
both(
  "when",
  42,
  even,
  (r, f) => r.when(f, double),
  (f) => (n) => f(n) ? double(n) : n,
  (f) => async (n) => (await f(n)) ? double(n) : n,
  value,
  40000,
  1500
);
both(
  "unless",
  41,
  even,
  (r, f) => r.unless(f, double),
  (f) => (n) => f(n) ? n : double(n),
  (f) => async (n) => (await f(n)) ? n : double(n),
  value,
  40000,
  1500
);
both(
  "and",
  42,
  even,
  (r, f) => r.and([positive, f]),
  (f) => (n) => positive(n) && f(n),
  (f) => async (n) => positive(n) && (await f(n)),
  value,
  40000,
  1500
);
both(
  "eq",
  record,
  point,
  (r, f) => r.eq(f, 43),
  (f) => (row) => f(row) === 43,
  (f) => async (row) => (await f(row)) === 43,
  value,
  40000,
  1500
);
both(
  "tryCatch success",
  42,
  inc,
  (r, f) => r.tryCatch(f, recover),
  (f) => (n) => {
    try {
      return f(n);
    } catch (e) {
      return recover(e, n);
    }
  },
  (f) => async (n) => {
    try {
      return await f(n);
    } catch (e) {
      return recover(e, n);
    }
  },
  value,
  30000,
  1200
);
both(
  "tryCatch recovery",
  42,
  fail,
  (r, f) => r.tryCatch(f, recover),
  (f) => (n) => {
    try {
      return f(n);
    } catch (e) {
      return recover(e, n);
    }
  },
  (f) => async (n) => {
    try {
      return await f(n);
    } catch (e) {
      return recover(e, n);
    }
  },
  value,
  1500,
  150
);

add("get nested", record, (r) => r.get("profile.points"), point, value, 50000);
add(
  "pick",
  record,
  (r) => r.pick("id", "team"),
  ({ id, team }) => ({ id, team }),
  (x) => x.id + x.team
);
add(
  "omit",
  record,
  (r) => r.omit("profile"),
  ({ profile, ...rest }) => rest,
  (x) => x.id + x.team
);
both(
  "set nested",
  record,
  point,
  (r, f) => r.set("profile.copy", f),
  (f) => (x) => ({ ...x, profile: { ...x.profile, copy: f(x) } }),
  (f) => async (x) => ({ ...x, profile: { ...x.profile, copy: await f(x) } }),
  (x) => x.profile.copy,
  3000,
  500
);
both(
  "assign",
  record,
  point,
  (r, f) => r.assign({ copy: f }),
  (f) => (x) => ({ ...x, copy: f(x) }),
  (f) => async (x) => ({ ...x, copy: await f(x) }),
  (x) => x.copy,
  3000,
  500
);
both(
  "all object",
  42,
  inc,
  (r, f) => r.all({ a: f, b: double }),
  (f) => (n) => ({ a: f(n), b: double(n) }),
  (f) => async (n) => {
    const a = f(n),
      b = double(n);
    return { a: await a, b };
  },
  (x) => x.a + x.b,
  3000,
  500
);
both(
  "all.series",
  42,
  inc,
  (r, f) => r.all.series([f, f]),
  (f) => (n) => [f(n), f(n)],
  (f) => async (n) => [await f(n), await f(n)],
  length,
  3000,
  500
);

add(
  "pluck nested",
  records,
  (r) => r.pluck("profile.points"),
  (xs) => xs.map(point),
  length,
  100
);
add(
  "uniq",
  numbers.map(bucket),
  (r) => r.uniq,
  (xs) => [...new Set(xs)],
  length,
  200
);
const asyncInc = asyncFn(inc);
add(
  "async map",
  numbers,
  (r) => r.map(asyncInc),
  (xs) => Promise.all(xs.map(asyncInc)),
  length,
  40
);
both(
  "map.series",
  numbers,
  inc,
  (r, f) => r.map.series(f),
  (f) => (xs) => xs.map(f),
  (f) => (xs) => serialMap(xs, f),
  length
);
both(
  "map.pool 8",
  numbers,
  inc,
  (r, f) => r.map.pool(8, f),
  (f) => (xs) => xs.map(f),
  (f) => (xs) => serialMap(xs, f, 8),
  length,
  150,
  5
);
both(
  "flatMap",
  numbers,
  pair,
  (r, f) => r.flatMap(f),
  (f) => (xs) => xs.flatMap(f),
  (f) => async (xs) => (await Promise.all(xs.map(f))).flat(),
  length,
  50,
  8
);
both(
  "filterOut",
  numbers,
  even,
  (r, f) => r.filterOut(f),
  (f) => (xs) => xs.filter((n) => !f(n)),
  (f) => async (xs) => {
    const flags = await Promise.all(xs.map(f));
    return xs.filter((_, i) => !flags[i]);
  },
  length
);
both(
  "find last",
  numbers,
  late,
  (r, f) => r.find(f),
  (f) => (xs) => xs.find(f),
  (f) => async (xs) => xs[await locate(xs, f)]
);
both(
  "findIndex last",
  numbers,
  late,
  (r, f) => r.findIndex(f),
  (f) => (xs) => xs.findIndex(f),
  (f) => (xs) => locate(xs, f)
);
both(
  "some last",
  numbers,
  late,
  (r, f) => r.some(f),
  (f) => (xs) => xs.some(f),
  (f) => async (xs) => (await locate(xs, f)) >= 0,
  value,
  200,
  4
);
both(
  "every full",
  numbers,
  positive,
  (r, f) => r.every(f),
  (f) => (xs) => xs.every(f),
  (f) => async (xs) => {
    for (const v of xs) if (!(await f(v))) return false;
    return true;
  },
  value,
  200,
  4
);
both(
  "groupBy",
  numbers,
  bucket,
  (r, f) => r.groupBy(f),
  (f) => (xs) => Map.groupBy(xs, f),
  (f) => async (xs) => {
    const keys = await Promise.all(xs.map(f));
    return Map.groupBy(xs, (_, i) => keys[i]);
  },
  groups,
  70,
  10
);
