import assert from "node:assert/strict";
import test from "node:test";
import { countBy, get } from "riocuru";

test("countBy keeps distinct Map keys and counts missing keys", () => {
  const count = countBy(get("type"));
  const rows = [1, "1", "__proto__", 1, undefined].map((type) => ({ type }));
  assert.deepEqual(
    [...count(rows)],
    [
      [1, 2],
      ["1", 1],
      ["__proto__", 1],
      [undefined, 1],
    ]
  );
  assert.deepEqual(count([]), new Map());
});

test("countBy reuses an async selector across independent calls", async () => {
  const count = countBy(async (value) => value % 2);
  const source = new Map([
    ["a", 1],
    ["b", 3],
    ["c", 4],
  ]);
  assert.deepEqual(await Promise.all([count(source), count([2])]), [
    new Map([
      [1, 2],
      [0, 1],
    ]),
    new Map([[0, 1]]),
  ]);
});
