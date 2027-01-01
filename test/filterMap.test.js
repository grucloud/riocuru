import assert from "node:assert/strict";
import test from "node:test";
import { filterMap, identity, lazy, lazyAsync, pipe } from "riocuru";

test("filterMap keeps truthy mapped values and passes the index and source", () => {
  const items = Object.freeze([
    "",
    0,
    false,
    null,
    undefined,
    NaN,
    0n,
    "ok",
    1,
  ]);
  assert.deepEqual(
    pipe(
      items,
      filterMap((value, index, source) => {
        assert.equal(source, items);
        assert.equal(value, items[index]);
        return value;
      })
    ),
    ["ok", 1]
  );
  assert.deepEqual(filterMap(identity)([]), []);
  assert.deepEqual(filterMap(Number)(["5", "bad", "0"]), [5]);
  assert.throws(() => filterMap(null), TypeError);
});

test("filterMap runs pending work concurrently and keeps input order", async () => {
  const { promise, resolve } = Promise.withResolvers();
  const started = [];
  const result = pipe(
    [1, 2, 3, 4],
    filterMap((value) => {
      started.push(value);
      if (value === 2) return promise;
      if (value === 3) return Promise.resolve(false);
      return value * 10;
    })
  );
  assert.deepEqual(started, [1, 2, 3, 4]);
  resolve(20);
  assert.deepEqual(await result, [10, 20, 40]);
  assert.deepEqual(await filterMap(async () => null)([1]), []);
});

test("filterMap propagates failures and observes earlier rejections", async () => {
  await assert.rejects(
    filterMap(async () => {
      throw Error("async");
    })([1]),
    /async/
  );
  assert.throws(
    () =>
      filterMap((value) => {
        if (value === 1) return Promise.reject(Error("earlier"));
        throw Error("later");
      })([1, 2]),
    /later/
  );
});

test("filterMap preserves collection keys and lazy execution", async () => {
  assert.deepEqual(filterMap(Number)({ a: "1", b: "0" }), { a: 1 });
  assert.deepEqual(
    await filterMap(async (value) => value * 2)(
      new Map([
        ["a", 3],
        ["b", 0],
      ])
    ),
    new Map([["a", 6]])
  );
  const seen = [];
  const results = pipe(
    [0, 1, 2],
    lazy,
    filterMap((value) => {
      seen.push(value);
      return value;
    })
  );
  assert.deepEqual(seen, []);
  assert.equal(results.next().value, 1);
  assert.deepEqual(seen, [0, 1]);
  assert.deepEqual(
    await Array.fromAsync(
      pipe(
        [0, 2],
        lazyAsync,
        filterMap(async (value) => value)
      )
    ),
    [2]
  );
});
