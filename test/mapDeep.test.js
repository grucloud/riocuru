import assert from "node:assert/strict";
import test from "node:test";
import { isString, map, pipe, trim, when } from "riocuru";

test("map.deep transforms leaf properties with their key and original parent", () => {
  const user = Object.freeze({ name: " Ada ", active: false });
  const input = Object.freeze({ user, count: 0 });
  const seen = [];
  const output = pipe(
    input,
    map.deep((value, key, parent) => {
      seen.push(key);
      assert.equal(parent, key === "count" ? input : user);
      assert.equal(parent[key], value);
      return key === "active" ? undefined : String(value);
    })
  );
  assert.deepEqual(seen, ["name", "active", "count"]);
  assert.deepEqual(output, {
    user: { name: " Ada ", active: undefined },
    count: "0",
  });
  assert.notEqual(output.user, user);
});

test("map.deep preserves scalar array elements, holes and empty containers", () => {
  const clean = map.deep(when(isString, trim));
  assert.deepEqual(clean([" raw ", , null, [{ name: " Ada " }], {}, []]), [
    " raw ",
    ,
    null,
    [{ name: "Ada" }],
    {},
    [],
  ]);
  assert.equal(clean(" raw "), " raw ");
});

test("map.deep treats class instances as leaves and never remaps returned objects", () => {
  const date = new Date();
  const output = map.deep((value) => ({ value }))({ date, empty: null });
  assert.equal(output.date.value, date);
  assert.deepEqual(output.empty, { value: null });
});

test("map.deep handles cycles, aliases and literal prototype keys", () => {
  const shared = Object.create(null);
  shared.__proto__ = 1;
  const input = { first: shared, second: shared };
  input.self = input;
  let count = 0;
  const output = map.deep((value) => {
    count++;
    return value + 1;
  })(input);
  assert.equal(count, 1);
  assert.equal(output.self, output);
  assert.equal(output.first, output.second);
  assert.equal(Object.getPrototypeOf(output.first), null);
  assert.equal(output.first.__proto__, 2);
  assert.equal(shared.__proto__, 1);
});

test("map.deep starts async work concurrently and keeps key order", async () => {
  const first = Promise.withResolvers();
  const calls = [];
  const stage = map.deep((value, key) => {
    calls.push(key);
    return key === "first" ? first.promise : value * 2;
  });
  const result = stage({ first: 1, second: 2 });
  assert.deepEqual(calls, ["first", "second"]);
  first.resolve(2);
  assert.deepEqual(await result, { first: 2, second: 4 });
  assert.deepEqual(Object.keys(await result), ["first", "second"]);
  assert.deepEqual(stage({}), {});
});

test("map.deep validates callbacks and forwards failures", async () => {
  assert.throws(() => map.deep(null), TypeError);
  assert.throws(
    () =>
      map.deep(() => {
        throw Error("sync");
      })({ name: "Ada" }),
    /sync/
  );
  await assert.rejects(
    map.deep(async () => {
      throw Error("async");
    })({ name: "Ada" }),
    /async/
  );
});
