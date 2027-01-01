import assert from "node:assert/strict";
import test from "node:test";
import { lazyAsync, pipe, sum } from "riocuru";

test("sum starts at zero and skips empty array slots", () => {
  assert.equal(pipe([], sum), 0);
  assert.equal(pipe(Object.freeze([2, , -3, 1.5]), sum), 0.5);
  assert.ok(Number.isNaN(sum([1, NaN])));
});

test("sum adds collection values and awaits asynchronous sources", async () => {
  assert.equal(sum({ first: 3, second: 4 }), 7);
  assert.equal(
    sum(
      new Map([
        ["x", 4],
        ["y", 6],
      ])
    ),
    10
  );
  assert.equal(sum(new Set([2, 4])), 6);
  assert.equal(sum(new Uint8Array([255, 1])), 256);
  assert.equal(await pipe([1, 2, 3], lazyAsync, sum), 6);
});
