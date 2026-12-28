import assert from "node:assert/strict";
import test from "node:test";
import { get, sortBy } from "riocuru";

test("sortBy is ascending, stable and leaves the source untouched", () => {
  const rows = Object.freeze([
    { name: "b" },
    { name: "a", id: 1 },
    { name: "a", id: 2 },
  ]);
  const sorted = sortBy(get("name"))(rows);
  assert.deepEqual(sorted, [rows[1], rows[2], rows[0]]);
  assert.equal(sorted[0], rows[1]);
  assert.deepEqual(sortBy("name")([]), []);
});

test("sortBy evaluates mixed sync and async keys once per item", async () => {
  const seen = [];
  const sort = sortBy((value) => {
    seen.push(value);
    return value === 10 ? Promise.resolve(value) : value;
  });
  const values = [3, undefined, 10, NaN, 2, null, 5];
  assert.deepEqual(await sort(values), [2, 3, 5, 10, undefined, NaN, null]);
  assert.deepEqual(seen, values);
  assert.deepEqual(sort([3, 1, 2, 4]), [1, 2, 3, 4]);
});

test("sortBy propagates selector failures", async () => {
  const sort = sortBy(async () => {
    throw new Error("bad key");
  });
  await assert.rejects(sort([1]), /bad key/);
});

test("sortBy orders dense negative integers stably and handles wide ranges", () => {
  const rows = [{ value: 0 }, { value: -2 }, { value: -2 }];
  assert.deepEqual(sortBy("value")(rows), [rows[1], rows[2], rows[0]]);
  assert.deepEqual(sortBy(Number)([1000000, -1]), [-1, 1000000]);
});
