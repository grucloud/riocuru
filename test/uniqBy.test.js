import assert from "node:assert/strict";
import test from "node:test";
import { uniqBy, get } from "riocuru";

test("uniqBy retains the first item, including falsy items and NaN keys", () => {
  const rows = [{ id: 0 }, { id: NaN }, { id: 0 }, { id: NaN }];
  const unique = uniqBy(get("id"));
  assert.deepEqual(unique(rows), rows.slice(0, 2));
  assert.equal(unique(rows)[0], rows[0]);
  assert.deepEqual(unique([]), []);
  assert.deepEqual(uniqBy(Boolean)([0, false, 1, 2]), [0, 1]);
});

test("uniqBy waits for keys and preserves iteration order", async () => {
  const unique = uniqBy(async (value) => value.length);
  assert.deepEqual(await unique(new Set(["abc", "a", "xyz"])), ["abc", "a"]);
  assert.deepEqual(uniqBy("length")(["bb", "cc"]), ["bb"]);
});
