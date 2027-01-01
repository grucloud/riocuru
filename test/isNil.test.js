import test from "node:test";
import assert from "node:assert/strict";
import * as r from "riocuru";

test("isNil accepts only null and undefined", () => {
  assert.equal(r.isNil(null), true);
  assert.equal(r.isNil(undefined), true);
  assert.equal(r.isNil(), true);
  for (const value of [0, 0n, NaN, "", false, [], {}, () => {}, Symbol("x")])
    assert.equal(r.isNil(value), false);
});

test("isNil works as a stage and a predicate", async () => {
  assert.equal(r.pipe({ id: 1 }, r.get("name"), r.isNil), true);
  assert.deepEqual(r.filterOut(r.isNil)([0, null, "", undefined, 1]), [
    0,
    "",
    1,
  ]);
  const orEmpty = r.when(r.isNil, "");
  assert.equal(orEmpty(null), "");
  assert.equal(orEmpty(0), 0);
  assert.equal(await r.pipe(Promise.resolve(null), r.isNil), true);
});
