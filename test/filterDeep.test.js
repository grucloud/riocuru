import assert from "node:assert/strict";
import test from "node:test";
import { filter, filterOut, isEmpty, pipe } from "riocuru";

test("filter.deep keeps matching leaves and gives the original parent to the test", () => {
  const user = Object.freeze({ name: "Ada", age: 34 });
  const input = Object.freeze({ user, extra: { id: 1 }, empty: [] });
  const seen = [];
  const result = pipe(
    input,
    filter.deep((value, key, parent) => {
      seen.push(key);
      assert.equal(parent[key], value);
      if (key === "name") assert.equal(parent, user);
      return typeof value === "string";
    })
  );
  assert.deepEqual(result, { user: { name: "Ada" }, extra: {}, empty: [] });
  assert.deepEqual(seen, ["name", "age", "id"]);
  assert.notEqual(result.user, user);
  assert.notEqual(result.empty, input.empty);
});

test("filterOut.deep keeps sparse array positions, scalar elements and emptied objects", () => {
  const input = [null, , [{ city: null, country: "FR" }, { name: "" }], ,];
  assert.deepEqual(pipe(input, filterOut.deep(isEmpty)), [
    null,
    ,
    [{ country: "FR" }, {}],
    ,
  ]);
  assert.equal(input[2][0].city, null);
});

test("non-plain objects are atomic and scalar roots pass through", () => {
  const date = new Date();
  const remove = filterOut.deep((value) => value instanceof Set);
  assert.equal(remove(null), null);
  assert.equal(remove(date), date);
  const result = remove({ date, tags: new Set() });
  assert.equal(result.date, date);
  assert.deepEqual(Object.keys(result), ["date"]);
});

test("shared references and cycles survive without copying inherited keys", () => {
  const dictionary = Object.create(null);
  dictionary.__proto__ = { keep: 1, drop: false };
  dictionary.alias = dictionary.__proto__;
  dictionary.self = dictionary;
  const result = filter.deep(Boolean)(dictionary);
  assert.equal(Object.getPrototypeOf(result), null);
  assert.deepEqual(result.__proto__, { keep: 1 });
  assert.equal(result.alias, result.__proto__);
  assert.equal(result.self, result);
  assert.notEqual(result, dictionary);
});

test("mixed predicates start concurrently and preserve key order", async () => {
  const calls = [];
  const apply = filter.deep((value) => {
    calls.push(value);
    return value === 2 ? false : Promise.resolve(true);
  });
  const result = apply({ first: 1, nested: { second: 2 }, last: 3 });
  assert.deepEqual(calls, [1, 2, 3]);
  assert.deepEqual(Object.keys(await result), ["first", "nested", "last"]);
  assert.deepEqual(await result, { first: 1, nested: {}, last: 3 });
  assert.deepEqual(
    await filterOut.deep(async (value) => value < 2)([{ one: 1, two: 2 }]),
    [{ two: 2 }]
  );
  assert.deepEqual(apply({}), {});
});

test("deep filters validate predicates and propagate errors", async () => {
  for (const stage of [filter.deep, filterOut.deep]) {
    assert.throws(() => stage(null), TypeError);
    assert.throws(
      () =>
        stage(() => {
          throw Error("sync");
        })({ a: 1 }),
      /sync/
    );
    await assert.rejects(
      stage(async () => {
        throw Error("async");
      })({ a: 1 }),
      /async/
    );
  }
});
