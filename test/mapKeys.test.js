import assert from "node:assert/strict";
import test from "node:test";
import { mapKeys, pipe, toLowerCase } from "riocuru";

test("mapKeys keeps object values and uses the last entry on collision", () => {
  const row = { id: 1 };
  const input = Object.freeze({ Name: "first", NAME: row });
  const output = pipe(input, mapKeys(toLowerCase));
  assert.deepEqual(output, { name: row });
  assert.equal(output.name, row);
  assert.deepEqual(mapKeys(toLowerCase)(Object.create(null)), {});
});

test("mapKeys treats __proto__ as data and permits symbol output keys", () => {
  const key = Symbol();
  const output = mapKeys((name) => (name === "a" ? "__proto__" : key))({
    a: 1,
    b: 2,
  });
  assert.equal(Object.getPrototypeOf(output), Object.prototype);
  assert.equal(output.__proto__, 1);
  assert.equal(output[key], 2);
});

test("mapKeys awaits new Map keys in source order and keeps values untouched", async () => {
  const target = {};
  const pending = Promise.resolve(2);
  const input = new Map([
    [1, 1],
    [2, pending],
  ]);
  const result = await pipe(
    input,
    mapKeys(async (key, value, source) => {
      assert.equal(source, input);
      assert.equal(value, input.get(key));
      return target;
    })
  );
  assert.ok(result instanceof Map);
  assert.equal(result.size, 1);
  assert.equal(result.get(target), pending);
  await assert.rejects(
    mapKeys(async () => {
      throw Error("bad key");
    })({ a: 1 }),
    /bad key/
  );
});

test("mapKeys validates the callback and source", () => {
  assert.throws(() => mapKeys(null), TypeError);
  assert.throws(() => mapKeys(String)([]), TypeError);
  assert.throws(() => mapKeys(String)(new Set()), TypeError);
});

test("mapKeys reads object fields even on an iterable object", () => {
  const input = {
    FIELD: 7,
    *[Symbol.iterator]() {
      yield 42;
    },
  };
  assert.deepEqual(mapKeys(toLowerCase)(input), { field: 7 });
});

test("mapKeys resolves collisions in input order even when the first key finishes last", async () => {
  const { promise, resolve } = Promise.withResolvers();
  const result = mapKeys((key) => (key === "a" ? promise : "same"))({
    a: 1,
    b: 2,
  });
  resolve("same");
  assert.deepEqual(await result, { same: 2 });
});
