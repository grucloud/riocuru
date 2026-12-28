import assert from "node:assert/strict";
import test from "node:test";
import { get, minBy } from "riocuru";

test("minBy returns the first minimum or undefined", () => {
  const rows = [{ price: 3 }, { price: 1 }, { price: 1 }];
  const cheapest = minBy(get("price"));
  assert.equal(cheapest(rows), rows[1]);
  assert.equal(cheapest([]), undefined);
  assert.equal(minBy("price")(new Set(rows)), rows[1]);
});

test("minBy compares async keys without replacing the selected item", async () => {
  assert.equal(await minBy(async (value) => Math.abs(value))([5, -2, 4]), -2);
});

test("minBy uses the same missing-key order as sortBy", () => {
  const missing = [{}, { price: null }, { price: NaN }];
  const cheapest = minBy("price");
  const priced = { price: 10 };
  assert.equal(cheapest([...missing, priced]), priced);
  assert.equal(cheapest(missing), missing[0]);
});

test("minBy handles ties in iterables", () => {
  assert.equal(minBy(Math.abs)(new Set([3, -1, 1])), -1);
});
