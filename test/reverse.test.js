import assert from "node:assert/strict";
import test from "node:test";
import { pipe, reverse } from "riocuru";

test("reverse returns a reversed copy", () => {
  const items = Object.freeze([1, 2, 3]);
  assert.deepEqual(pipe(items, reverse), [3, 2, 1]);
  assert.deepEqual(items, [1, 2, 3]);
  const empty = [];
  assert.notEqual(reverse(empty), empty);
});

test("reverse keeps the type of a typed array and the identity of the items", () => {
  const bytes = new Uint8Array([1, 2]);
  assert.deepEqual(reverse(bytes), new Uint8Array([2, 1]));
  assert.deepEqual(bytes, new Uint8Array([1, 2]));
  const row = { id: 1 };
  assert.equal(reverse([row, {}])[1], row);
});

test("reverse waits for a promise in a pipe", async () => {
  assert.deepEqual(await pipe(Promise.resolve([1, 2]), reverse), [2, 1]);
});
