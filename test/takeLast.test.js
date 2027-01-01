import assert from "node:assert/strict";
import test from "node:test";
import { takeLast, pipe } from "riocuru";

test("takeLast handles zero and oversized counts without mutating the source", () => {
  const items = Object.freeze([1, 2, 3]);
  assert.deepEqual(pipe(items, takeLast(2)), [2, 3]);
  assert.deepEqual(pipe(items, takeLast(0)), []);
  assert.deepEqual(pipe(items, takeLast(5)), [1, 2, 3]);
  assert.deepEqual(pipe([], takeLast(1)), []);
  assert.notEqual(takeLast(0)(items), items);
  assert.notEqual(takeLast(3)(items), items);
  assert.equal(takeLast(2)("abc"), "bc");
  assert.deepEqual(takeLast(2)(new Uint8Array(items)), new Uint8Array([2, 3]));
});

test("takeLast validates counts immediately and rejects unsupported inputs", () => {
  for (const count of [-1, 0.5, Infinity, Number.MAX_SAFE_INTEGER + 1])
    assert.throws(() => takeLast(count), RangeError);
  assert.throws(() => takeLast(1)(new Set()), TypeError);
  assert.throws(() => takeLast(1)(null), TypeError);
});
