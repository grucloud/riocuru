import assert from "node:assert/strict";
import test from "node:test";
import { pairwise, pipe } from "riocuru";

test("pairwise returns overlapping pairs in order without changing the input", () => {
  const stops = Object.freeze(["A", "B", "C", "D"]);
  assert.deepEqual(pipe(stops, pairwise), [
    ["A", "B"],
    ["B", "C"],
    ["C", "D"],
  ]);
});

test("pairwise needs two items to form a pair", () => {
  assert.deepEqual(pipe([], pairwise), []);
  assert.deepEqual(pipe([1], pairwise), []);
  assert.deepEqual(pipe([1, 1], pairwise), [[1, 1]]);
});

test("pairwise preserves references and sparse positions", () => {
  const middle = { id: 2 };
  const pairs = pipe([, middle, 3], pairwise);
  assert.equal(pairs[0][0], undefined);
  assert.equal(pairs[0][1], middle);
  assert.equal(pairs[1][0], middle);
  assert.notEqual(pairs[0], pairs[1]);
});

test("pairwise rejects non-arrays", () => {
  assert.throws(() => pipe(new Set(), pairwise), TypeError);
});
