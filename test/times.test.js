import assert from "node:assert/strict";
import test from "node:test";
import { pipe, times } from "riocuru";

test("times passes only the zero-based index and stages are reusable", () => {
  assert.deepEqual(
    times(0, async (i) => i),
    []
  );
  const pages = times((...args) => args);
  assert.deepEqual(pipe(3, pages), [[0], [1], [2]]);
  assert.deepEqual(pipe(1, pages), [[0]]);
  assert.deepEqual(
    times(3, (i) => i + 1),
    [1, 2, 3]
  );
  assert.deepEqual(
    times(0, () => assert.fail()),
    []
  );
});

test("times preserves index order and propagates failures", async () => {
  const { promise, resolve } = Promise.withResolvers();
  const pending = pipe(
    3,
    times((i) => (i === 0 ? promise : i))
  );
  resolve(0);
  assert.deepEqual(await pending, [0, 1, 2]);
  assert.deepEqual(await times(2, async (i) => i * 2), [0, 2]);
  await assert.rejects(
    times(1, async () => {
      throw Error("failed");
    }),
    /failed/
  );
  assert.throws(
    () =>
      times(2, () => {
        throw Error("sync");
      }),
    /sync/
  );
});

test("times rejects invalid counts and missing callbacks", () => {
  for (const count of [-1, 0.5, Infinity, NaN, "3", 2 ** 32])
    assert.throws(() => times(count, Number), RangeError);
  assert.throws(() => times(null), TypeError);
  assert.throws(() => times(2, undefined), TypeError);
});
