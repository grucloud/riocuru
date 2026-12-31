import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";
import test from "node:test";
import * as r from "../index.js";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Counts the items which are read, and the times the source is closed
const watch = (items) => {
  const log = { read: 0, closed: 0 };
  let index = 0;
  const source = {
    next: async () =>
      index < items.length
        ? (log.read++, { value: items[index++], done: false })
        : { value: undefined, done: true },
    return: async () => {
      log.closed++;
      return { value: undefined, done: true };
    },
    [Symbol.asyncIterator]() {
      return this;
    },
  };
  return { log, source };
};

test("lazyAsync reads one item at a time, in order", async () => {
  const events = [];
  const items = async function* () {
    for (const n of [1, 2]) {
      events.push(`read ${n}`);
      yield n;
    }
  };
  const result = r.pipe(
    items(),
    r.lazyAsync,
    r.map(async (n) => {
      events.push(`start ${n}`);
      await sleep(1);
      events.push(`end ${n}`);
      return n * 10;
    })
  );
  assert.deepEqual(events, []);
  assert.deepEqual(await Array.fromAsync(result), [10, 20]);
  assert.deepEqual(events, [
    "read 1",
    "start 1",
    "end 1",
    "read 2",
    "start 2",
    "end 2",
  ]);
});

test("each stage takes synchronous and asynchronous callbacks", async () => {
  const run = (...stages) =>
    r.pipe([1, 2, 3, 4], r.lazyAsync, ...stages, (x) => Array.fromAsync(x));
  for (const as of [r.identity, async (value) => value]) {
    const isEven = (n) => as(n % 2 === 0);
    assert.deepEqual(await run(r.map((n) => as(n + 1))), [2, 3, 4, 5]);
    assert.deepEqual(
      await run(
        r.map.call(
          function (n) {
            return as(n + this.by);
          },
          { by: 1 }
        )
      ),
      [2, 3, 4, 5]
    );
    assert.deepEqual(await run(r.filter(isEven)), [2, 4]);
    assert.deepEqual(await run(r.filterOut(isEven)), [1, 3]);
    assert.deepEqual(await run(r.flatMap((n) => as(n % 2 ? [n, [n]] : n))), [
      1,
      [1],
      2,
      3,
      [3],
      4,
    ]);
  }
  assert.deepEqual(await run(r.take(0)), []);
  assert.deepEqual(await run(r.take(2)), [1, 2]);
  assert.deepEqual(await run(r.take(9)), [1, 2, 3, 4]);
  assert.deepEqual(await run(r.drop(0)), [1, 2, 3, 4]);
  assert.deepEqual(await run(r.drop(3)), [4]);
  assert.deepEqual(await run(r.drop(9)), []);
  assert.deepEqual(
    await r.pipe(
      [{ id: Promise.resolve(1) }],
      r.lazyAsync,
      r.pluck("id"),
      (x) => Array.fromAsync(x)
    ),
    [1]
  );
});

test("flatMap adds the items of an async iterable, and closes it", async () => {
  const run = (fn, ...stages) =>
    r.pipe([1, 2], r.lazyAsync, r.flatMap(fn), ...stages);
  const twice = async function* (n) {
    yield n;
    yield n * 10;
  };
  const toArray = (items) => Array.fromAsync(items);
  assert.deepEqual(await run(twice, toArray), [1, 10, 2, 20]);
  assert.deepEqual(await run(async (n) => twice(n), toArray), [1, 10, 2, 20]);
  assert.deepEqual(
    await run((n) => r.pipe(twice(n), r.lazyAsync, r.drop(1)), toArray),
    [10, 20]
  );
  assert.deepEqual(
    await run((n) => watch([Promise.resolve(n)]).source, toArray),
    [1, 2]
  );
  // A synchronous iterable stays one item, as in the eager flatMap
  assert.deepEqual(await run((n) => new Set([n]), toArray), [
    new Set([1]),
    new Set([2]),
  ]);

  const outer = watch([1, 2]);
  const inner = watch(["a", "b", "c"]);
  assert.equal(
    await r.pipe(
      outer.source,
      r.lazyAsync,
      r.flatMap(() => inner.source),
      r.find((item) => item === "b")
    ),
    "b"
  );
  assert.deepEqual(inner.log, { read: 2, closed: 1 });
  assert.deepEqual(outer.log, { read: 1, closed: 1 });
});

test("a failing inner source closes the outer one", async () => {
  const { log, source } = watch([1, 2]);
  const boom = new Error("boom");
  await assert.rejects(
    r.pipe(
      source,
      r.lazyAsync,
      r.flatMap(async function* () {
        throw boom;
      }),
      r.first
    ),
    boom
  );
  assert.deepEqual(log, { read: 1, closed: 1 });
});

test("each callback gets the item, its index and its source", async () => {
  for (const name of ["map", "filter", "filterOut", "flatMap"]) {
    const source = r.lazyAsync(["a", "b"]);
    const calls = [];
    await Array.fromAsync(
      r[name]((...args) => {
        calls.push(args);
      })(source)
    );
    assert.equal(calls.length, 2, name);
    calls.forEach(([item, index, from], position) => {
      assert.equal(item, ["a", "b"][position], name);
      assert.equal(index, position, name);
      assert.equal(from, source, name);
    });
  }
});

test("a search stops early, and closes the source once", async () => {
  const items = [1, 2, 3, 4, 5];
  const stages = {
    find: [r.find((n) => n === 20), 20, 2],
    "async find": [r.find(async (n) => n === 20), 20, 2],
    some: [r.some((n) => n === 30), true, 3],
    every: [r.every((n) => n < 20), false, 2],
    first: [r.first, 10, 1],
    "drop, first": [r.pipe(r.drop(2), r.first), 30, 3],
    take: [r.pipe(r.take(2), (x) => Array.fromAsync(x)), [10, 20], 2],
  };
  for (const [name, [stage, expected, read]] of Object.entries(stages)) {
    const { log, source } = watch(items);
    const result = await r.pipe(
      source,
      r.lazyAsync,
      r.map(async (n) => n * 10),
      stage
    );
    assert.deepEqual(result, expected, name);
    assert.deepEqual(log, { read, closed: 1 }, name);
  }
});

test("take(0) closes the source without reading it", async () => {
  const { log, source } = watch([1]);
  assert.deepEqual(
    await Array.fromAsync(r.pipe(source, r.lazyAsync, r.take(0))),
    []
  );
  assert.deepEqual(log, { read: 0, closed: 1 });
});

test("reduce reads all the items", async () => {
  const { log, source } = watch([1, 2, 3]);
  assert.equal(
    await r.pipe(
      source,
      r.lazyAsync,
      r.map(async (n) => n * 2),
      r.reduce((acc, n) => acc + n, 0)
    ),
    12
  );
  assert.deepEqual(log, { read: 3, closed: 0 });
});

test("return before a concurrent next closes the unread source exactly once", async () => {
  const { source, log } = watch([1]);
  const items = r.lazyAsync(source);
  const [end, read] = await Promise.all([items.return("end"), items.next()]);
  assert.deepEqual(end, { value: "end", done: true });
  assert.deepEqual(read, { value: undefined, done: true });
  await items.return();
  assert.deepEqual(log, { read: 0, closed: 1 });
});

test("return closes the source, before or after the first item", async () => {
  for (const reads of [0, 1]) {
    const { log, source } = watch([1, 2, 3]);
    const items = r.pipe(source, r.lazyAsync, r.map(r.identity), r.take(2));
    for (let i = 0; i < reads; i++) await items.next();
    assert.deepEqual(await items.return("end"), { value: "end", done: true });
    await items.return();
    assert.deepEqual(log, { read: reads, closed: 1 });
    assert.deepEqual(await items.next(), { value: undefined, done: true });
  }
  assert.deepEqual(await r.lazyAsync({ next() {} }).return(), {
    value: undefined,
    done: true,
  });
});

test("return closes the unread source when its value rejects", async () => {
  const { log, source } = watch([1]);
  const boom = new Error("boom");
  await assert.rejects(r.lazyAsync(source).return(Promise.reject(boom)), boom);
  assert.deepEqual(log, { read: 0, closed: 1 });
});

test("the unread promises of a set do not reject unhandled", async (t) => {
  const unhandled = t.mock.fn();
  process.on("unhandledRejection", unhandled);
  t.after(() => process.off("unhandledRejection", unhandled));
  const boom = new Error("boom");
  const items = new Set([Promise.resolve(1), Promise.reject(boom)]);
  assert.equal(await r.pipe(items, r.lazyAsync, r.first), 1);
  await sleep(5);
  assert.equal(unhandled.mock.callCount(), 0);
  await assert.rejects(Array.fromAsync(r.lazyAsync(items)), boom);
});

test("a promise which runs on demand only runs when it is read", async () => {
  const started = [];
  class OnDemand extends Promise {
    static get [Symbol.species]() {
      return Promise;
    }
    then(...callbacks) {
      started.push(this.id);
      return super.then(...callbacks);
    }
  }
  const create = (id) => Object.assign(OnDemand.resolve(id), { id });
  for (const toSource of [r.identity, (items) => new Set(items)]) {
    started.length = 0;
    const source = toSource([create(1), create(2), create(3)]);
    assert.equal(await r.pipe(source, r.lazyAsync, r.first), 1);
    assert.deepEqual([...new Set(started)], [1]);
  }
});

test("a failing callback closes the source and keeps its error", async () => {
  const boom = new Error("boom");
  const fail = () => {
    throw boom;
  };
  for (const name of ["map", "filter", "filterOut", "flatMap"])
    for (const callback of [fail, async () => fail()]) {
      const { log, source } = watch([1, 2]);
      const close = source.return;
      source.return = async () => {
        await close();
        throw new Error("cleanup");
      };
      await assert.rejects(
        r.pipe(source, r.lazyAsync, r[name](callback), r.first),
        boom
      );
      assert.deepEqual(log, { read: 1, closed: 1 }, name);
    }
});

test("a failing source rejects the next item", async () => {
  const boom = new Error("boom");
  const items = async function* () {
    yield 1;
    throw boom;
  };
  const result = r.pipe(items(), r.lazyAsync, r.map(r.identity));
  assert.deepEqual(await result.next(), { value: 1, done: false });
  await assert.rejects(result.next(), boom);
  assert.deepEqual(await result.next(), { value: undefined, done: true });
});

test("lazyAsync takes iterables, iterators and streams", async () => {
  const toArray = (source) => Array.fromAsync(r.lazyAsync(source));
  let n = 0;
  const bare = {
    next: () => Promise.resolve(n < 2 ? { value: n++ } : { done: true }),
  };
  assert.deepEqual(await toArray(bare), [0, 1]);
  assert.deepEqual(await toArray(new Set([1, 2])), [1, 2]);
  assert.deepEqual(await toArray(new Map([["a", 1]])), [["a", 1]]);
  assert.deepEqual(await toArray(ReadableStream.from(["a", "b"])), ["a", "b"]);
  assert.deepEqual(await toArray(r.lazy([1, 2])), [1, 2]);
  assert.deepEqual(await toArray(r.lazyAsync([1, 2])), [1, 2]);
  for (const source of [undefined, null, 1, {}, { next: 1 }])
    assert.throws(() => r.lazyAsync(source), TypeError);
});

test("the promises of an array are awaited before the callbacks", async () => {
  const seen = [];
  await r.pipe(
    [Promise.resolve(1), 2],
    r.lazyAsync,
    r.map((n) => seen.push(n)),
    (x) => Array.fromAsync(x)
  );
  assert.deepEqual(seen, [1, 2]);
  await assert.rejects(
    r.pipe([Promise.reject(new Error("no"))], r.lazyAsync, r.first),
    /no/
  );
});

test("calls of next which do not wait stay in order", async () => {
  const items = r.pipe(
    [3, 2, 1],
    r.lazyAsync,
    r.map(async (n) => {
      await sleep(n);
      return n;
    })
  );
  const results = await Promise.all([items.next(), items.next(), items.next()]);
  assert.deepEqual(
    results.map(({ value }) => value),
    [3, 2, 1]
  );
});

test("other async sources stay eager, and take asks for lazyAsync", async () => {
  const items = async function* () {
    yield* [1, 2];
  };
  assert.deepEqual(await r.map((n) => n + 1)(items()), [2, 3]);
  assert.deepEqual(
    await r.map.pool(2, async (n) => n + 1)(r.lazyAsync([1, 2])),
    [2, 3]
  );
  for (const name of ["take", "drop"])
    assert.throws(() => r[name](1)(items()), {
      name: "TypeError",
      message: `${name} cannot read an async iterable: use lazyAsync first`,
    });
  assert.throws(() => r.lazy(items()), /use lazyAsync/);
  assert.throws(() => r.size(r.lazyAsync([1])), /use Array.fromAsync first/);
});

test("flatMap handles rejected array entries even when first stops early", async () => {
  const error = new Error("later");
  const stage = r.flatMap(() => [
    1,
    new Promise(() => {}),
    Promise.reject(error),
  ]);
  assert.equal(await r.pipe([0], r.lazyAsync, stage, r.first), 1);
  await new Promise((resolve) => setImmediate(resolve));

  const items = r.pipe(
    [0],
    r.lazyAsync,
    r.flatMap(() => [1, Promise.reject(error)])
  );
  assert.equal((await items.next()).value, 1);
  await assert.rejects(items.next(), error);
});

test("failed reduce initializers close the unread stream and keep the original error", async () => {
  const error = new Error("initialization failed");
  const fail = () => {
    throw error;
  };
  for (const init of [fail, () => Promise.reject(error)]) {
    const { source, log } = watch([1]);
    const close = source.return;
    source.return = async () => {
      await close();
      throw new Error("cleanup failed");
    };
    const items = r.pipe(source, r.lazyAsync, r.map(r.identity));
    await assert.rejects(
      r.reduce((sum, item) => sum + item, init)(items),
      error
    );
    assert.deepEqual(log, { read: 0, closed: 1 });
  }
});

test("early exits observe unread promises from input arrays and other realms", async () => {
  const foreign = () => runInNewContext('Promise.reject(Error("foreign"))');
  const rows = [
    1,
    Promise.reject(Error("unused")),
    foreign(),
    Object.create(null),
  ];
  assert.equal(await r.pipe(rows, r.lazyAsync, r.first), 1);
  const expand = () => [2, foreign()];
  assert.equal(await r.pipe([0], r.lazyAsync, r.flatMap(expand), r.first), 2);
  await new Promise((resolve) => setImmediate(resolve));
});

test("sparse arrays skip holes without evaluating unread getters", async () => {
  const rows = [1];
  rows[100000] = Promise.reject(Error("unread"));
  Object.defineProperty(rows, 2, { get: () => assert.fail("read ahead") });
  let lookups = 0;
  const sparse = new Proxy(rows, {
    getOwnPropertyDescriptor(target, key) {
      lookups++;
      return Reflect.getOwnPropertyDescriptor(target, key);
    },
  });
  assert.equal(
    await r.pipe(
      [0],
      r.lazyAsync,
      r.flatMap(() => sparse),
      r.first
    ),
    1
  );
  assert.ok(lookups < 10, String(lookups));
});

test("first pulls just one value from an async generator returned by flatMap", async () => {
  let reads = 0;
  async function* load(ids) {
    for (const id of ids) {
      reads++;
      yield id;
    }
  }
  const result = await r.pipe(
    [[1, 2, 3]],
    r.lazyAsync,
    r.flatMap(load),
    r.first
  );
  assert.equal(result, 1);
  assert.equal(reads, 1);
});

test("unread promises with incompatible species do not interrupt first", async () => {
  class Deferred extends Promise {
    constructor() {
      super(() => {});
    }
  }
  const rows = [1, new Deferred(), new Proxy(Promise.resolve(2), {})];
  assert.equal(await r.pipe(rows, r.lazyAsync, r.first), 1);
});

test("early exit observes unread rejections in a foreign Set", async () => {
  const rows = runInNewContext('new Set([1, Promise.reject(Error("unused"))])');
  assert.equal(await r.pipe(rows, r.lazyAsync, r.first), 1);
  await new Promise((resolve) => setImmediate(resolve));
});

test("materializing an array handles rejections after the first failure", async () => {
  const first = new Error("first");
  const rows = [Promise.reject(first), Promise.reject(Error("later"))];
  await assert.rejects(Array.fromAsync(r.lazyAsync(rows)), first);
  await new Promise((resolve) => setImmediate(resolve));
});

test("a Set proxy with a bound iterator can be consumed", async () => {
  const rows = new Set([1, 2]);
  const proxy = new Proxy(rows, {
    get(target, key) {
      const value = Reflect.get(target, key, target);
      return typeof value === "function" ? value.bind(target) : value;
    },
  });
  assert.deepEqual(await Array.fromAsync(r.lazyAsync(proxy)), [1, 2]);
});

test("return preserves the original rejection if cleanup also fails", async () => {
  for (const started of [false, true]) {
    const { source, log } = watch([1]);
    const original = new Error("original");
    source.return = async () => {
      log.closed++;
      throw new Error("cleanup");
    };
    const items = r.lazyAsync(source);
    if (started) await items.next();
    await assert.rejects(items.return(Promise.reject(original)), original);
    assert.equal(log.closed, 1);
  }
});

test("return propagates a cleanup failure when its value resolves", async () => {
  const { source } = watch([1]);
  source.return = () => {
    throw new Error("cleanup");
  };
  await assert.rejects(r.lazyAsync(source).return("end"), /cleanup/);
});
