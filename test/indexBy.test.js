import assert from "node:assert/strict";
import test from "node:test";
import { get, indexBy, pipe } from "riocuru";

test("indexBy retains the last value and first insertion order for each key", () => {
  const rows = [{ id: 2 }, { id: 1 }, { id: 2, name: "last" }];
  const index = indexBy(get("id"));
  const result = pipe(rows, index);
  assert.deepEqual([...result.keys()], [2, 1]);
  assert.equal(result.get(2), rows[2]);
  assert.deepEqual(index([]), new Map());
});

test("indexBy accepts nested paths, object keys and async iterables", async () => {
  const key = {};
  const item = { meta: { key } };
  assert.equal(indexBy("meta.key")({ first: item }).get(key), item);
  async function* rows() {
    yield item;
  }
  const index = await indexBy(async (row) => row.meta.key)(rows());
  assert.equal(index.get(key), item);
});
