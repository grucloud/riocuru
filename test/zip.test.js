import assert from "node:assert/strict";
import test from "node:test";
import { pipe, zip } from "riocuru";

test("zip puts the configured item first and stops at the shorter array", () => {
  const labels = Object.freeze(["start", "end"]);
  const label = zip(labels);
  assert.deepEqual(pipe(Object.freeze([1, 2, 3]), label), [
    ["start", 1],
    ["end", 2],
  ]);
  assert.deepEqual(pipe([4], label), [["start", 4]]);
  assert.deepEqual(pipe([], label), []);
  assert.deepEqual(pipe([1], zip([])), []);
});

test("zip keeps references and pairs sparse slots by position", () => {
  const row = { id: 1 };
  const pairs = pipe([, row], zip(["a", "b"]));
  assert.deepEqual(pairs[0], ["a", undefined]);
  assert.equal(pairs[1][1], row);
});

test("zip validates each array when supplied", () => {
  assert.throws(() => zip(null), TypeError);
  assert.throws(() => pipe("abc", zip([])), TypeError);
});
