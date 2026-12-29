import assert from "node:assert/strict";
import test from "node:test";
import { pipe, pluck, uniq, values } from "riocuru";

test("pluck.deep collects matching leaves in depth-first order with duplicates", () => {
  const data = {
    users: [{ name: "Ada", id: 1 }, { name: "Ben" }],
    owner: { name: "Ada" },
  };
  const names = pluck.deep("name");
  assert.deepEqual(pipe(data, names), ["Ada", "Ben", "Ada"]);
  assert.deepEqual(pipe(data, names, uniq), ["Ada", "Ben"]);
  assert.deepEqual(names({ name: { name: "nested" }, other: 0 }), ["nested"]);
  assert.deepEqual(names(null), []);
  assert.throws(() => pluck.deep(), TypeError);
});

test("pluck.deep matches literal field names and skips array indices", () => {
  const data = [{ "app.id": 1, app: { id: 2 } }, { 0: 3 }];
  assert.deepEqual(pluck.deep("app.id")(data), [1]);
  assert.deepEqual(pluck.deep("0")(data), [3]);
  assert.deepEqual(
    pluck.deep("id")([{ id: null }, { id: undefined }, {}, { id: 0 }]),
    [null, undefined, 0]
  );
});

test("values.deep collects scalar array entries, ignores holes and preserves atomic objects", () => {
  const date = new Date();
  const data = Object.freeze({
    flags: [false, , "", [null, undefined]],
    empty: {},
    list: [],
    date,
  });
  const leaves = values.deep();
  const result = leaves(data);
  assert.deepEqual(result, [false, "", null, undefined, date]);
  assert.equal(result.at(-1), date);
  assert.deepEqual(leaves(0), [0]);
  assert.deepEqual(leaves([]), []);
});

test("both stages skip cycles but revisit shared objects on distinct paths", () => {
  const shared = Object.create(null);
  shared.id = 2;
  const input = { id: 1, first: shared, second: shared };
  shared.parent = input;
  assert.deepEqual(values.deep()(input), [1, 2, 2]);
  assert.deepEqual(pluck.deep("id")(input), [1, 2, 2]);
});
