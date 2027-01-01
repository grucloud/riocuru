import assert from "node:assert/strict";
import test from "node:test";
import { eq, findLastIndex, lazyAsync, pipe } from "riocuru";

test("findLastIndex returns the original position or -1", () => {
  assert.equal(pipe([2, 4, 2, 5], findLastIndex(eq(2))), 2);
  assert.equal(findLastIndex(Boolean)([1, 0]), 0);
  assert.equal(findLastIndex(Boolean)([0]), -1);
  assert.equal(findLastIndex(Boolean)(undefined), -1);
  assert.equal(findLastIndex(eq(undefined))([1, , 3]), 1);
  assert.throws(() => findLastIndex("test"), TypeError);
});

test("findLastIndex returns a matching key for keyed collections", async () => {
  assert.equal(findLastIndex(Boolean)({ first: 1, last: 2 }), "last");
  assert.equal(findLastIndex(Boolean)(new Set([4, 5])), 5);
  assert.equal(
    await findLastIndex(async (value) => value > 0)(
      new Map([
        ["a", 5],
        ["b", 0],
      ])
    ),
    "a"
  );
});

test("findLastIndex consumes a finite async source and then tests from the end", async () => {
  const input = lazyAsync([1, 2, 3]);
  const seen = [];
  const index = await pipe(
    input,
    findLastIndex((value, key, source) => {
      assert.equal(source, input);
      seen.push(key);
      return value === 3 ? Promise.resolve(false) : true;
    })
  );
  assert.equal(index, 1);
  assert.deepEqual(seen, [2, 1]);
});
