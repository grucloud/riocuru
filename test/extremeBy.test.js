import assert from "node:assert/strict";
import test from "node:test";
import { maxBy, minBy } from "riocuru";

for (const select of [minBy, maxBy]) {
  test(`${select.name} selects each key once across sync and async boundaries`, async () => {
    const rows = [2, 3, 4, 1, 1, 4].map((value) => ({ value }));
    const visits = [];
    const choose = select((row) => {
      visits.push(row);
      return visits.length % 2 ? row.value : Promise.resolve(row.value);
    });
    assert.equal(await choose(rows), rows[select === minBy ? 3 : 2]);
    assert.deepEqual(visits, rows);
  });

  test(`${select.name} stops on rejection after suspending`, async () => {
    const seen = [];
    const choose = select(async (value) => {
      seen.push(value);
      if (value === 2) throw new Error("invalid key");
      return value;
    });
    await assert.rejects(choose([1, 2, 3]), /invalid key/);
    assert.deepEqual(seen, [1, 2]);
  });
}

test("minBy and maxBy use the same missing-key order as sortBy", async () => {
  const low = { price: -5 };
  const high = { price: 9 };
  for (const missing of [{}, { price: null }, { price: NaN }]) {
    const other = { price: undefined };
    for (const rows of [
      [low, high, missing, other],
      [missing, high, low, other],
      [high, missing, low, other],
    ]) {
      for (const source of [rows, new Set(rows)]) {
        assert.equal(minBy("price")(source), low);
        assert.equal(maxBy("price")(source), missing);
        assert.equal(await minBy(async (row) => row.price)(source), low);
        assert.equal(await maxBy(async (row) => row.price)(source), missing);
      }
    }
    assert.equal(minBy("price")([missing, other]), missing);
    assert.equal(maxBy("price")([missing, other]), missing);
  }
});

test("numeric scans agree with the general comparator and keep the first tie", () => {
  const keys = [
    -Infinity,
    -Number.MAX_VALUE,
    -1.25,
    -0,
    0,
    Number.MIN_VALUE,
    1.25,
    Number.MAX_VALUE,
    Infinity,
    NaN,
    null,
    undefined,
    "3",
  ];
  for (const select of [minBy("key"), maxBy("key")]) {
    for (const left of keys) {
      for (const right of keys) {
        const rows = [{ key: left }, { key: right }];
        assert.equal(select(rows), select(new Set(rows)));
      }
    }
  }
});
