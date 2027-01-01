import assert from "node:assert/strict";
import { test } from "node:test";
import {
  count,
  eq,
  min,
  max,
  range,
  lines,
  lastIndexOf,
  pipe,
  lazy,
  lazyAsync,
} from "../index.js";

test("count uses predicate truthiness and supplies key and source", () => {
  const entries = { first: 2, second: 0 };
  assert.equal(
    pipe(
      entries,
      count((value, key, source) => {
        assert.equal(source, entries);
        assert.equal(entries[key], value);
        return value;
      })
    ),
    1
  );
  assert.equal(pipe([], count(Boolean)), 0);
  assert.equal(pipe(lazy([0, 1, 2]), count(Boolean)), 2);
  assert.throws(() => count(null), TypeError);
});

test("count passes the index and the array, and counts a hole as undefined", () => {
  const items = ["a", "b"];
  const calls = [];
  pipe(
    items,
    count((...args) => calls.push(args))
  );
  assert.deepEqual(calls, [
    ["a", 0, items],
    ["b", 1, items],
  ]);
  const sparse = [, 1];
  assert.equal(
    pipe(
      sparse,
      count((value) => value === undefined)
    ),
    1
  );
});

test("count works in a comparison, with an async predicate too", async () => {
  const isLarge = (value) => value > 1;
  assert.equal(pipe([1, 2], eq(count(isLarge), 1)), true);
  assert.equal(
    await pipe(
      [1, 2],
      eq(
        count(async (value) => isLarge(value)),
        1
      )
    ),
    true
  );
});

test("count resumes after a pending predicate, in order", async () => {
  const seen = [];
  assert.equal(
    await pipe(
      [1, 2, 3],
      count((value) => {
        seen.push(value);
        return value === 2 ? Promise.resolve(false) : true;
      })
    ),
    2
  );
  assert.deepEqual(seen, [1, 2, 3]);
  const mixed = [Promise.resolve(true), false, Promise.resolve(false), true];
  assert.equal(
    await pipe(
      [0, 1, 2, 3],
      count((index) => mixed[index])
    ),
    2
  );
  assert.equal(
    await pipe(
      lazyAsync([1, 2, 3]),
      count(async (value) => value > 1)
    ),
    2
  );
  await assert.rejects(
    pipe(
      [1],
      count(async () => {
        throw Error("failed");
      })
    ),
    /failed/
  );
});

test("min and max preserve numeric edge cases without spreading the input", async () => {
  assert.equal(min([]), Infinity);
  assert.equal(max([]), -Infinity);
  assert.equal(min([3, 0, -0]), -0);
  assert.equal(max([-3, -0, 0]), 0);
  assert.equal(max([NaN, 1]), NaN);
  assert.equal(min(null), Infinity);
  assert.equal(max(undefined), -Infinity);
  assert.equal(min(new Set([1, -2])), -2);
  assert.equal(await max(lazyAsync([-4, -1])), -1);
  assert.equal(max(range(0, 200000)), 199999);
});

test("range is ascending and end-exclusive in either form", () => {
  assert.deepEqual(range(-1, 2), [-1, 0, 1]);
  assert.deepEqual(pipe(4, range(2)), [2, 3]);
  assert.deepEqual(range(3, 3), []);
  assert.deepEqual(range(3, 1), []);
  assert.throws(() => range(0.5), RangeError);
  assert.throws(() => range(0, 2 ** 40), RangeError);
  assert.throws(() => range(0, Infinity), RangeError);
  assert.throws(() => range(0, undefined), RangeError);
});

test("lines preserves blank and trailing lines", () => {
  assert.deepEqual(lines("a\r\n\nb\r\n"), ["a", "", "b", ""]);
  assert.deepEqual(lines(""), [""]);
  assert.deepEqual(lines("a\rb"), ["a\rb"]);
});

test("lastIndexOf honors native array and string offsets", () => {
  assert.equal(pipe([1, 2, 1], lastIndexOf(1)), 2);
  assert.equal(pipe([1, 2, 1], lastIndexOf(1, -2)), 0);
  assert.equal(pipe("a/b/c", lastIndexOf("/", 2)), 1);
  assert.equal(pipe("abc", lastIndexOf("/")), -1);
});
