import assert from "node:assert/strict";
import test from "node:test";
import { pipe, sort } from "riocuru";

test("sort uses the default string order and copies the array", () => {
  const items = Object.freeze([2, 10, 1]);
  assert.deepEqual(pipe(items, sort()), [1, 10, 2]);
  assert.deepEqual(items, [2, 10, 1]);
  const empty = [];
  assert.notEqual(sort()(empty), empty);
});

test("sort accepts a comparator and preserves ties and object identity", () => {
  const rows = [
    { id: 1, rank: 2 },
    { id: 2, rank: 1 },
    { id: 3, rank: 2 },
  ];
  const original = rows.slice();
  const result = pipe(
    rows,
    sort((left, right) => left.rank - right.rank)
  );
  assert.deepEqual(result, [original[1], original[0], original[2]]);
  assert.equal(result[1], original[0]);
  assert.deepEqual(rows, original);
});

test("sort keeps native typed array ordering and returns a new typed array", () => {
  const values = new Uint16Array([10, 2]);
  assert.deepEqual(pipe(values, sort()), new Uint16Array([2, 10]));
  assert.deepEqual(values, new Uint16Array([10, 2]));
});

test("sort propagates comparator errors without modifying the input", () => {
  const items = [3, 1];
  const fail = () => {
    throw new Error("comparison failed");
  };
  assert.throws(() => sort(fail)(items), /comparison failed/);
  assert.deepEqual(items, [3, 1]);
});
