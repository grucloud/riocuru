import assert from "node:assert/strict";
import test from "node:test";
import { pipe, sortKeys } from "riocuru";

const descending = (left, right) => right.localeCompare(left);

test("sortKeys copies only the outer plain object", () => {
  const nested = Object.freeze({ z: 1, a: 2 });
  const input = Object.freeze({ z: nested, a: 0 });
  const output = pipe(input, sortKeys);
  assert.deepEqual(Object.keys(output), ["a", "z"]);
  assert.equal(output.z, nested);
  assert.deepEqual(Object.keys(input), ["z", "a"]);
  assert.deepEqual(Object.keys(pipe(output, sortKeys.with(descending))), [
    "z",
    "a",
  ]);
  assert.equal(sortKeys(null), null);
  const list = [input];
  assert.equal(sortKeys(list), list);
});

test("sortKeys.deep sorts every record and preserves sparse array positions", () => {
  const input = Object.freeze([{ z: 2, a: { z: 3, b: 4 } }, , { b: 0, a: 1 }]);
  const output = pipe(input, sortKeys.deep());
  assert.equal(
    JSON.stringify(output),
    '[{"a":{"b":4,"z":3},"z":2},null,{"a":1,"b":0}]'
  );
  assert.equal(1 in output, false);
  assert.deepEqual(Object.keys(input[0]), ["z", "a"]);
});

test("deep exclusions retain entire subtrees at any depth", () => {
  const policy = [{ a: 1, b: 2 }];
  const input = { a: { policy, z: 1 }, policy };
  const result = sortKeys.deep({ exclude: ["policy"], compare: descending })(
    input
  );
  assert.deepEqual(Object.keys(result), ["policy", "a"]);
  assert.deepEqual(Object.keys(result.a), ["z", "policy"]);
  assert.equal(result.policy, policy);
  assert.equal(result.a.policy, policy);
});

test("deep sorting preserves aliases, cycles and atomic instances across independent calls", () => {
  class User {}
  const input = { date: new Date(), user: new User(), data: {} };
  input.self = input;
  input.alias = input.data;
  const sort = sortKeys.deep();
  const output = sort(input);
  assert.equal(output.self, output);
  assert.equal(output.alias, output.data);
  assert.notEqual(output.data, input.data);
  assert.equal(output.user, input.user);
  assert.equal(output.date, input.date);
  assert.notEqual(output, sort(input));
});

test("sorted copies handle prototype keys and enumerable symbols", () => {
  const key = Symbol("key");
  const input = Object.create(null);
  input.__proto__ = 1;
  input[key] = { z: 0, a: 1 };
  Object.defineProperty(input, Symbol("hidden"), { value: 2 });
  const output = sortKeys.deep()(input);
  assert.equal(Object.getPrototypeOf(output), null);
  assert.equal(output.__proto__, 1);
  assert.deepEqual(Object.getOwnPropertySymbols(output), [key]);
  assert.deepEqual(Object.keys(output[key]), ["a", "z"]);
});

test("sortKeys validates comparators when building the stage", () => {
  assert.throws(() => sortKeys.with(null), TypeError);
  assert.throws(() => sortKeys.deep({ compare: 1 }), TypeError);
});
