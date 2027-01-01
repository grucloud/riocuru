import assert from "node:assert/strict";
import test from "node:test";
import { findLast, get, pipe } from "riocuru";

test("findLast scans from the end and stops at the last match", () => {
  const rows = [{ active: true }, { active: true }, { active: false }];
  assert.equal(pipe(rows, findLast(get("active"))), rows[1]);
  const seen = [];
  const result = pipe(
    rows,
    findLast((row, index, source) => {
      assert.equal(source, rows);
      seen.push(index);
      source[index] = null;
      return row.active;
    })
  );
  assert.deepEqual(seen, [2, 1]);
  assert.equal(result.active, true);
  assert.equal(findLast(Boolean)([]), undefined);
  assert.equal(findLast(Boolean)(null), undefined);
  assert.throws(() => findLast(0), TypeError);
});

test("findLast awaits predicates in reverse order and propagates rejection", async () => {
  const seen = [];
  assert.equal(
    await pipe(
      [1, 2, 3],
      findLast(async (value) => {
        seen.push(value);
        return value === 2;
      })
    ),
    2
  );
  assert.deepEqual(seen, [3, 2]);
  assert.equal(await findLast(async () => false)([1]), undefined);
  await assert.rejects(
    findLast(async () => {
      throw Error("stop");
    })([1]),
    /stop/
  );
});

test("findLast supplies original keys and source for non-arrays", () => {
  const scores = new Map([
    ["a", 2],
    ["b", 3],
  ]);
  assert.equal(
    findLast((value, key, source) => source === scores && key === "a")(scores),
    2
  );
  assert.equal(findLast(Boolean)({ a: 1, b: 2 }), 2);
  assert.equal(findLast(Boolean)("abc"), "c");
});
