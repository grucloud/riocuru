import assert from "node:assert/strict";
import test from "node:test";
import { partition, get } from "riocuru";

test("partition puts matches first and keeps both groups in input order", () => {
  const rows = [
    { active: false },
    { active: true },
    { active: 0 },
    { active: 1 },
  ];
  const split = partition(get("active"));
  assert.deepEqual(split(rows), [
    [rows[1], rows[3]],
    [rows[0], rows[2]],
  ]);
  assert.deepEqual(split([]), [[], []]);
  assert.throws(() => partition(null), TypeError);
});

test("partition calls the async predicate once per item with key and source", async () => {
  const rows = { a: 1, b: 2, c: 3 };
  const keys = [];
  const split = partition(async (item, key, source) => {
    assert.equal(source, rows);
    keys.push(key);
    return item % 2;
  });
  assert.deepEqual(await split(rows), [[1, 3], [2]]);
  assert.deepEqual(keys, ["a", "b", "c"]);
});

test("partition resumes after a pending result without replaying items", async () => {
  const seen = [];
  const split = partition((item, index) => {
    seen.push(index);
    return index === 1 ? Promise.resolve(item) : item;
  });
  for (const flag of [true, false]) {
    assert.deepEqual(await split([!flag, flag, false, true]), [
      [true, true],
      [false, false],
    ]);
  }
  assert.deepEqual(seen, [0, 1, 2, 3, 0, 1, 2, 3]);
});
