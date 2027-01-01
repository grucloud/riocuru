import assert from "node:assert/strict";
import test from "node:test";
import { dropLast, pipe } from "riocuru";

test("dropLast handles zero and oversized counts without mutating the source", () => {
  const items = Object.freeze([1, 2, 3]);
  assert.deepEqual(pipe(items, dropLast(2)), [1]);
  assert.deepEqual(pipe(items, dropLast(0)), [1, 2, 3]);
  assert.deepEqual(pipe(items, dropLast(5)), []);
  assert.deepEqual(pipe([], dropLast(1)), []);
  assert.notEqual(dropLast(0)(items), items);
  assert.notEqual(dropLast(3)(items), items);
  assert.equal(dropLast(2)("abc"), "a");
  assert.deepEqual(dropLast(2)(new Uint8Array(items)), new Uint8Array([1]));
});

test("dropLast validates counts immediately and rejects unsupported inputs", () => {
  for (const count of [-1, 0.5, Infinity, Number.MAX_SAFE_INTEGER + 1])
    assert.throws(() => dropLast(count), RangeError);
  assert.throws(() => dropLast(1)(new Set()), TypeError);
  assert.throws(() => dropLast(1)(null), TypeError);
});
