import assert from "node:assert/strict";
import { test } from "node:test";
import {
  chunk,
  clamp,
  compact,
  difference,
  excludes,
  intersection,
  isNotEmpty,
  lazy,
  lazyAsync,
  none,
  pipe,
  sumBy,
  get,
  take,
} from "../index.js";

test("compact drops every falsy value while preserving collection shape", async () => {
  assert.deepEqual(
    compact([0, -0, 0n, "", false, null, undefined, NaN, "0", [], 1]),
    ["0", [], 1]
  );
  assert.deepEqual(compact({ good: 1, bad: 0 }), { good: 1 });
  assert.deepEqual(
    compact(
      new Map([
        ["a", false],
        ["b", 1],
      ])
    ),
    new Map([["b", 1]])
  );
  assert.deepEqual([...pipe(lazy([false, 1, 2]), compact, take(1))], [1]);
  assert.deepEqual(await Array.fromAsync(pipe(lazyAsync([0, 1]), compact)), [
    1,
  ]);
});

test("membership keeps duplicates, identity and NaN semantics", () => {
  const item = {};
  const input = [2, item, 1, NaN, 2, 1];
  const other = [{}, 2, NaN];
  assert.deepEqual(pipe(input, intersection(other)), [2, NaN, 2]);
  assert.deepEqual(pipe(input, difference(other)), [item, 1, 1]);
  assert.deepEqual(pipe(input, difference([])), input);
  assert.deepEqual(pipe(input, intersection([])), []);
  assert.deepEqual(
    [...pipe(lazy(input), intersection([item, 1]))],
    [item, 1, 1]
  );
  assert.deepEqual(
    pipe(new Set([1, 2]), difference(new Set([2]))),
    new Set([1])
  );
  assert.deepEqual(input, [2, item, 1, NaN, 2, 1]);
});

test("excludes checks values or a substring", () => {
  assert.equal(pipe("report.csv", excludes(".")), false);
  assert.equal(pipe(["new"], excludes("old")), true);
  assert.equal(pipe({ status: "paid" }, excludes("paid")), false);
});

test("none stops at the first match even when the predicate suspends", async () => {
  const visited = [];
  assert.equal(pipe([], none(Boolean)), true);
  assert.equal(pipe([0, false], none(Boolean)), true);
  assert.equal(
    await pipe(
      [1, 2, 3],
      none(async (n, i, src) => {
        assert.equal(n, src[i]);
        visited.push(n);
        return n === 2;
      })
    ),
    false
  );
  assert.deepEqual(visited, [1, 2]);
  assert.equal(await pipe(lazyAsync([0, 0]), none(Boolean)), true);
  assert.throws(() => none(null), TypeError);
});

test("isNotEmpty is about collection contents, not truthiness", () => {
  for (const item of [null, undefined, "", [], {}, new Set(), new Map()])
    assert.equal(isNotEmpty(item), false);
  for (const item of [0, false, { size: 0 }, [0], " "])
    assert.equal(isNotEmpty(item), true);
});

test("clamp includes both bounds", () => {
  assert.deepEqual([-2, 0, 0.5, 1, 3, NaN].map(clamp(0, 1)), [
    0,
    0,
    0.5,
    1,
    1,
    NaN,
  ]);
  assert.equal(pipe(2, clamp(-5, -1)), -1);
});

test("sumBy selects each value once and handles sync and async sources", async () => {
  assert.equal(pipe([], sumBy(Number)), 0);
  assert.equal(pipe([{ price: 2 }, { price: 4 }], sumBy(get("price"))), 6);
  const entries = { one: 1, two: 2 };
  assert.equal(
    pipe(
      entries,
      sumBy((value, key, source) => value + source[key])
    ),
    6
  );
  const seen = [];
  assert.equal(
    await pipe(
      [1, 2, 3],
      sumBy((n, index) => {
        seen.push(index);
        return n === 2 ? Promise.resolve(n) : n;
      })
    ),
    6
  );
  assert.deepEqual(seen, [0, 1, 2]);
  assert.equal(
    await pipe(
      lazyAsync([2, 3]),
      sumBy(async (n) => n * n)
    ),
    13
  );
  await assert.rejects(
    pipe(
      [1],
      sumBy(async () => {
        throw Error("failed");
      })
    ),
    /failed/
  );
  assert.throws(() => sumBy(0), TypeError);
});

test("chunk keeps the final partial batch and rejects invalid sizes", () => {
  const input = [1, 2, 3, 4, 5];
  assert.deepEqual(pipe(input, chunk(2)), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(input, [1, 2, 3, 4, 5]);
  assert.deepEqual(pipe([], chunk(1)), []);
  assert.throws(() => pipe(lazy(input), chunk(2)), TypeError);
  assert.deepEqual(pipe("abcdef", chunk(3)), ["abc", "def"]);
  assert.deepEqual(pipe([1], chunk(5)), [[1]]);
  for (const size of [0, -1, 1.2, Infinity, NaN, "2"])
    assert.throws(() => chunk(size), RangeError);
});

test("membership treats includes and values on records as data", () => {
  const method = () => assert.fail("called a record value");
  for (const lookup of [
    { includes: method, one: 1 },
    { values: method, one: 1 },
  ]) {
    assert.deepEqual(intersection(lookup)([1, 2, method]), [1, method]);
    assert.deepEqual(difference(lookup)([1, 2, method]), [2]);
  }
});

test("sumBy rejects non-numeric selections before adding", async () => {
  assert.throws(
    () => pipe([{ price: "2" }, { price: "3" }], sumBy(get("price"))),
    TypeError
  );
  await assert.rejects(sumBy(async () => "2")([1]), TypeError);
  assert.equal(await sumBy(get("price"))([{ price: Promise.resolve(3) }]), 3);
});
