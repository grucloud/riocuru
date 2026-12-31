import test from "node:test";
import assert from "node:assert/strict";
import * as r from "riocuru";

test("lazy stages do not evaluate until consumed and stop early", () => {
  let filtered = 0,
    mapped = 0;
  const result = r.pipe(
    [1, 2, 3, 4, 5, 6],
    r.lazy,
    r.filter((n) => {
      filtered++;
      return n % 2 === 0;
    }),
    r.map((n) => {
      mapped++;
      return n * 10;
    }),
    r.take(2)
  );
  assert.equal(filtered, 0);
  assert.equal(mapped, 0);
  assert.deepEqual(Array.from(result), [20, 40]);
  assert.equal(filtered, 4);
  assert.equal(mapped, 2);
  assert.deepEqual(Array.from(result), []);
});

test("explicit laziness preserves existing eager iterator semantics", () => {
  assert.deepEqual(r.map((n) => n + 1)([1, 2].values()), [2, 3]);
  assert.deepEqual(r.filter(Boolean)([0, 1].values()), [1]);
  assert.deepEqual(r.map.series((n) => n + 1)(r.lazy([1, 2])), [2, 3]);
  assert.deepEqual(r.map.pool(2, (n) => n + 1)(r.lazy([1, 2])), [2, 3]);
  assert.deepEqual(
    r.map((n, i, source) => n + i + source.length)([1, 2]),
    [3, 5]
  );
  const source = r.lazy([3, 4]);
  assert.deepEqual(
    Array.from(
      r.map((n, i, s) => {
        assert.equal(s, source);
        return n + i;
      })(source)
    ),
    [3, 5]
  );
});

test("each lazy stage gives the item, its index and its source, and stays lazy", () => {
  const stages = {
    map: r.map,
    "map.call": (fn) => r.map.call(fn, undefined),
    filter: r.filter,
    filterOut: r.filterOut,
    flatMap: r.flatMap,
  };
  for (const [name, stage] of Object.entries(stages)) {
    const source = r.lazy(["a", "b"]);
    const calls = [];
    const result = stage((...args) => {
      calls.push(args);
      return false;
    })(source);
    assert.deepEqual(calls, [], name);
    Array.from(result);
    assert.equal(calls.length, 2, name);
    calls.forEach(([value, index, from], position) => {
      assert.equal(value, ["a", "b"][position], name);
      assert.equal(index, position, name);
      assert.equal(from, source, name);
    });
  }
  for (const [name, stage] of Object.entries({
    map: r.map(r.identity),
    filter: r.filter(() => true),
    filterOut: r.filterOut(() => false),
    flatMap: r.flatMap((item) => [item]),
    pluck: r.pluck("length"),
    take: r.take(2),
    drop: r.drop(0),
  })) {
    let calls = 0;
    const result = r.pipe(
      ["a", "b"],
      r.lazy,
      stage,
      r.map(() => calls++)
    );
    assert.equal(calls, 0, name);
    result.next();
    assert.equal(calls, 1, name);
  }
});

test("filterOut, flatMap, first and existing short-circuit operations", () => {
  const set = new Set([5]);
  assert.deepEqual(
    r.pipe(
      [1, 2, 3],
      r.lazy,
      r.filterOut((n) => n === 2),
      r.flatMap((n) => (n === 1 ? [n, n] : set)),
      Array.from
    ),
    [1, 1, set]
  );
  assert.equal(r.first(r.lazy([])), undefined);
  let closed = false;
  function* infinite() {
    try {
      let i = 0;
      while (true) yield i++;
    } finally {
      closed = true;
    }
  }
  assert.equal(r.pipe(infinite(), r.lazy, r.drop(10), r.first), 10);
  assert.ok(closed);
  assert.equal(
    r.pipe(
      infinite(),
      r.lazy,
      r.filter((n) => n % 2 === 0),
      r.find((n) => n > 5)
    ),
    6
  );
  assert.equal(
    r.pipe(
      [1, 2, 3],
      r.lazy,
      r.reduce((a, n) => a + n, 0)
    ),
    6
  );
  assert.equal(
    r.pipe(
      [1, 2, 3],
      r.lazy,
      r.some((n) => n === 2)
    ),
    true
  );
  assert.equal(
    r.pipe(
      [1, 2, 3],
      r.lazy,
      r.every((n) => n > 0)
    ),
    true
  );
});

test("take and drop handle arrays, sliceable values and iterators", () => {
  for (const [n, take, drop] of [
    [0, [], [1, 2, 3]],
    [2, [1, 2], [3]],
    [9, [1, 2, 3], []],
  ]) {
    assert.deepEqual(r.take(n)([1, 2, 3]), take);
    assert.deepEqual(r.drop(n)([1, 2, 3]), drop);
    assert.deepEqual(Array.from(r.take(n)([1, 2, 3].values())), take);
    assert.deepEqual(Array.from(r.drop(n)([1, 2, 3].values())), drop);
  }
  assert.deepEqual(r.take(1)([]), []);
  assert.deepEqual(r.drop(1)([]), []);
  assert.equal(r.take(2)("abc"), "ab");
  assert.deepEqual(r.drop(1)(new Uint8Array([1, 2])), new Uint8Array([2]));
  assert.deepEqual(
    r.pipe(
      [1, 2, 3].values(),
      r.take(2),
      r.map((n) => n * 2),
      Array.from
    ),
    [2, 4]
  );
  for (const n of [-1, NaN, Infinity, 1.5, 2 ** 53]) {
    assert.throws(() => r.take(n), RangeError);
    assert.throws(() => r.drop(n), RangeError);
  }
});

test("take and drop keep an ordinary iterator eager", async () => {
  const numbers = () => [1, 2, 3].values();
  for (const [stage, expected] of [
    [r.take(2), [2, 4]],
    [r.drop(1), [4, 6]],
  ]) {
    assert.deepEqual(
      await r.pipe(
        numbers(),
        stage,
        r.map(async (n) => n * 2)
      ),
      expected
    );
    assert.deepEqual(
      r.pipe(
        numbers(),
        stage,
        r.map((n) => n * 2)
      ),
      expected
    );
  }
  let pulled = 0;
  function* infinite() {
    while (true) yield pulled++;
  }
  assert.deepEqual(Array.from(r.take(2)(infinite())), [0, 1]);
  assert.equal(pulled, 2);
});

test("take and drop refuse what they cannot slice", () => {
  for (const stage of [r.take(1), r.drop(1)])
    for (const source of [new Set([1]), {}, 1, null, undefined])
      assert.throws(() => stage(source), {
        name: "TypeError",
        message:
          "Expected an array, a string, a typed array or a synchronous iterator",
      });
});

test("operations which need all the items refuse an iterator", () => {
  for (const toSource of [
    r.lazy,
    (items) => items.values(),
    (items) => r.take(2)(items.values()),
    (items) => r.drop(0)(items.values()),
  ]) {
    for (const [name, operation] of Object.entries({
      size: r.size,
      isEmpty: r.isEmpty,
      last: r.last,
      includes: r.includes(1),
      append: r.append(1),
      prepend: r.prepend(1),
      differenceWith: r.differenceWith(Object.is, [1, 5]),
    })) {
      const source = toSource([1, 2]);
      assert.throws(() => operation(source), {
        name: "TypeError",
        message: `${name} cannot read an iterator: use Array.from first`,
      });
      // Nothing was read
      assert.deepEqual(Array.from(source), [1, 2]);
    }
    assert.throws(() => r.isIn(toSource([1]))(1), /includes cannot read/);
    assert.equal(r.first(toSource([1, 2])), 1);
    assert.equal(r.first(toSource([])), undefined);
  }
});

test("first leaves an array iterator positioned at the second item", () => {
  const items = [1, 2, 3].values();
  assert.equal(r.first(items), 1);
  assert.deepEqual(Array.from(items), [2, 3]);
});

test("lazy pluck rejects a promise at an array path on consumption", () => {
  const rows = r.lazy([{ user: { id: Promise.resolve(1) } }]);
  const ids = r.pluck(["user", "id"])(rows);
  assert.throws(() => ids.next(), /synchronous/);
});

test("eager pluck returns an array when there are no promises to await", () => {
  assert.deepEqual(r.pluck("id")([]), []);
});

test("first waits for the first item of an async source, and closes it", async () => {
  let pulled = 0;
  let closed = 0;
  async function* rows() {
    try {
      while (true) yield ++pulled;
    } finally {
      closed++;
    }
  }
  assert.equal(await r.first(rows()), 1);
  assert.equal(await r.pipe(rows(), r.first), 2);
  assert.equal(pulled, 2);
  assert.equal(closed, 2);
  assert.equal(await r.first((async function* () {})()), undefined);
  const stream = new ReadableStream({
    start: (controller) => controller.enqueue("chunk"),
  });
  assert.equal(await r.first(stream), "chunk");
  const error = new Error("page");
  await assert.rejects(
    r.first(
      (async function* () {
        throw error;
      })()
    ),
    error
  );
});

test("operations which need all the items refuse an async iterator", async () => {
  let pulled = false;
  async function* rows() {
    pulled = true;
    yield 1;
  }
  for (const [name, operation] of Object.entries({
    size: r.size,
    isEmpty: r.isEmpty,
    last: r.last,
    includes: r.includes(1),
    append: r.append(1),
    prepend: r.prepend(1),
    differenceWith: r.differenceWith(Object.is, [1, 5]),
  }))
    assert.throws(() => operation(rows()), {
      name: "TypeError",
      message: `${name} cannot read an async iterator: use Array.fromAsync first`,
    });
  await new Promise(setImmediate);
  assert.equal(pulled, false);
  // A stream is not a collection: it is not empty
  assert.equal(r.isEmpty(new ReadableStream()), false);
});

test("first closes an ordinary generator", () => {
  let closed = 0;
  function* rows() {
    try {
      yield 1;
      yield 2;
    } finally {
      closed++;
    }
  }
  assert.equal(r.first(rows()), 1);
  assert.equal(closed, 1);
});

test("take, drop and first refuse an iterator whose results are promises", () => {
  const toSource = () => ({
    next: async () => ({ value: 1, done: false }),
    [Symbol.iterator]() {
      return this;
    },
  });
  for (const stage of [r.take(1), r.drop(0), r.drop(1)])
    assert.throws(() => stage(toSource()).next(), /synchronous/);
  assert.throws(() => r.first(toSource()), /synchronous/);
});

test("take and drop keep the promises that an ordinary iterator yields", async () => {
  const toSource = () => [Promise.resolve(1), Promise.resolve(2)].values();
  assert.deepEqual(await r.pipe(toSource(), r.take(1), r.map(r.identity)), [1]);
  assert.deepEqual(await r.pipe(toSource(), r.drop(1), r.map(r.identity)), [2]);
});

test("an iterator which closes with a promise is refused", async (t) => {
  const unhandled = t.mock.fn();
  process.on("unhandledRejection", unhandled);
  t.after(() => process.off("unhandledRejection", unhandled));
  const toSource = () => ({
    next: () => ({ value: 1, done: false }),
    return: async () => {
      throw new Error("close");
    },
    [Symbol.iterator]() {
      return this;
    },
  });
  for (const read of [
    r.first,
    r.pipe(r.identity, r.take(1), Array.from),
    r.pipe(r.lazy, r.first),
    r.pipe(
      r.lazy,
      r.find(() => true)
    ),
  ])
    assert.throws(() => read(toSource()), /synchronous/);
  // The error of a callback is kept
  const error = new Error("callback");
  assert.throws(
    () =>
      r.pipe(
        toSource(),
        r.lazy,
        r.map(() => {
          throw error;
        }),
        Array.from
      ),
    error
  );
  await new Promise(setImmediate);
  assert.equal(unhandled.mock.callCount(), 0);
});

test("isEmpty refuses an iterator which is a plain object", () => {
  const source = {
    next: () => ({ value: undefined, done: true }),
    [Symbol.iterator]() {
      return this;
    },
  };
  assert.throws(() => r.isEmpty(source), /isEmpty cannot read an iterator/);
  assert.equal(r.isEmpty({ next: () => 1 }), false);
});

test("a lazy generator keeps its completion value", () => {
  const source = r.lazy(
    (function* () {
      return 5;
    })()
  );
  assert.deepEqual(source.next(), { value: 5, done: true });
});

test("a lazy map gives its entries", () => {
  const scores = new Map([["ada", 1]]);
  assert.deepEqual(Array.from(r.lazy(scores)), [["ada", 1]]);
  assert.deepEqual(Array.from(r.lazy(scores.values())), [1]);
});

test("lazy callbacks reject promises rather than treating them as truthy", async () => {
  for (const stage of [r.map, r.filter, r.filterOut, r.flatMap]) {
    assert.throws(
      () =>
        Array.from(
          stage(async () => {
            throw Error("async");
          })(r.lazy([1]))
        ),
      /synchronous/
    );
  }
  await Promise.resolve();
});

test("lazy rejects async generators without pulling any values", async () => {
  let pulled = false;
  async function* rows() {
    pulled = true;
    yield 1;
  }
  assert.throws(() => r.lazy(rows()), /synchronous/);
  await new Promise(setImmediate);
  assert.equal(pulled, false);
});

test("lazy rejects a bare iterator returning a promise on its first pull", () => {
  const source = { next: async () => ({ done: true }) };
  assert.throws(() => r.lazy(source).next(), /synchronous/);
});

test("lazy isolates the opt-in marker and shares the original cursor", () => {
  const source = [1, 2, 3].values();
  const wrapped = r.lazy(source);
  assert.notEqual(wrapped, source);
  assert.equal(wrapped.next().value, 1);
  assert.deepEqual(r.map((n) => n * 2)(source), [4, 6]);
});

test("lazy forwards early return and accepts a bare synchronous iterator", () => {
  const source = { next: () => ({ value: 1, done: false }) };
  assert.equal(r.first(r.lazy(source)), 1);
  let closed = 0;
  function* rows() {
    try {
      yield 1;
      yield 2;
    } finally {
      closed++;
    }
  }
  assert.equal(r.first(r.lazy(rows())), 1);
  assert.equal(closed, 1);
});

test("lazy stays closed after an early return, its end or an error", () => {
  const done = { value: undefined, done: true };
  const cursor = [1, 2, 3].values();
  const items = r.lazy(cursor);
  assert.equal(r.first(items), 1);
  assert.deepEqual(items.next(), done);
  // The source is still open for its other references
  assert.deepEqual(cursor.next(), { value: 2, done: false });

  let closed = 0;
  let reads = 0;
  const toSource = (next) => ({
    next,
    return: () => {
      closed++;
      return { value: undefined, done: true };
    },
  });
  const returned = r.lazy(toSource(() => ({ value: ++reads, done: false })));
  assert.deepEqual(returned.return(), done);
  assert.deepEqual(returned.return(), done);
  assert.deepEqual(returned.next(), done);
  assert.deepEqual([closed, reads], [1, 0]);

  // This source would give items again after its end or its error
  const ended = r.lazy(
    toSource(() => ({ value: undefined, done: ++reads === 1 }))
  );
  assert.deepEqual([ended.next(), ended.next()], [done, done]);
  ended.return();
  const error = new Error("next");
  const failed = r.lazy(
    toSource(() => {
      if (++reads === 2) throw error;
      return { value: reads, done: false };
    })
  );
  assert.throws(() => failed.next(), error);
  assert.deepEqual(failed.next(), done);
  failed.return();
  assert.deepEqual([closed, reads], [1, 2]);
});

test("a throwing or rejecting predicate closes the generator exactly once", async () => {
  let closed = 0;
  function* rows() {
    try {
      yield 1;
      yield 2;
    } finally {
      closed++;
    }
  }
  const error = new Error("predicate");
  assert.throws(
    () =>
      r.find(() => {
        throw error;
      })(r.lazy(rows())),
    error
  );
  assert.equal(closed, 1);
  await assert.rejects(
    r.find(async () => {
      throw error;
    })(r.lazy(rows())),
    error
  );
  assert.equal(closed, 2);
  await assert.rejects(
    r.reduce(async () => {
      throw error;
    }, 0)(rows()),
    error
  );
  assert.equal(closed, 3);
});

test("a cleanup error cannot replace a predicate failure after an async step", async () => {
  const failure = new Error("predicate");
  let closed = false;
  function* rows() {
    try {
      yield 1;
      yield 2;
    } finally {
      closed = true;
      throw new Error("cleanup");
    }
  }
  const search = r.find((value) => {
    if (value === 1) return Promise.resolve(false);
    throw failure;
  });
  await assert.rejects(search(r.lazy(rows())), (error) => error === failure);
  assert.equal(closed, true);
});

test("lazy flatMap reads array elements even when values is shadowed", () => {
  const items = [1, 2];
  items.values = "metadata";
  const result = r.pipe(
    [0],
    r.lazy,
    r.flatMap(() => items),
    Array.from
  );
  assert.deepEqual(result, [1, 2]);
});
