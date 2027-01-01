import assert from "node:assert/strict";
import test from "node:test";
import { indexOf, pipe } from "riocuru";

test("indexOf finds the first matching item from the requested position", () => {
  const steps = Object.freeze(["build", "test", "deploy", "test"]);
  assert.equal(pipe(steps, indexOf("test")), 1);
  assert.equal(pipe(steps, indexOf("test", 2)), 3);
  assert.equal(pipe(steps, indexOf("test", -2)), 3);
  assert.equal(pipe(steps, indexOf("test", steps.length)), -1);
  assert.equal(pipe([], indexOf("test")), -1);
});

test("indexOf searches substrings and clamps negative string offsets to zero", () => {
  assert.equal(pipe("src/lib/index.js", indexOf("/", 4)), 7);
  assert.equal(pipe("src/lib/index.js", indexOf("lib", -1)), 4);
  assert.equal(pipe("src", indexOf("/")), -1);
  assert.equal(pipe("src", indexOf("", 10)), 3);
});

test("indexOf preserves native equality, sparse slots and typed array searches", () => {
  const item = { id: 1 };
  assert.equal(pipe([item], indexOf(item)), 0);
  assert.equal(pipe([item], indexOf({ id: 1 })), -1);
  assert.equal(pipe([NaN], indexOf(NaN)), -1);
  assert.equal(pipe([, undefined], indexOf(undefined)), 1);
  assert.equal(pipe(new Uint8Array([13, 10]), indexOf(10)), 1);
});
