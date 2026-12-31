import assert from "node:assert/strict";
import test from "node:test";
import { evolve, pipe, trim } from "riocuru";

const double = (n) => n * 2;

test("evolve updates each field from its own value without mutating the source", () => {
  const input = Object.freeze({ name: " Tea ", price: 5, tag: "x" });
  const calls = [];
  const record = (...args) => {
    calls.push(args);
    return double(args[0]);
  };
  assert.deepEqual(pipe(input, evolve({ name: trim, price: record })), {
    name: "Tea",
    price: 10,
    tag: "x",
  });
  assert.deepEqual(calls, [[5]]);
  assert.deepEqual(input, { name: " Tea ", price: 5, tag: "x" });
});

test("evolve skips missing, inherited and hidden fields", () => {
  const never = () => assert.fail("called");
  const input = { a: 1 };
  assert.equal(evolve({ b: never, toString: never })(input), input);
  assert.equal(evolve({ __proto__: null, ["__proto__"]: never })(input), input);
  assert.equal(evolve({})(input), input);
  const list = [1, 2];
  assert.equal(evolve({ length: never })(list), list);
  const date = new Date(0);
  assert.equal(evolve({ a: never })(date), date);
  assert.deepEqual(evolve({ a: double, b: never })(input), { a: 2 });
});

test("evolve calls the function of a present empty field", () => {
  const type = (value) => String(value);
  assert.deepEqual(evolve({ a: type, b: type })({ a: undefined, b: null }), {
    a: "undefined",
    b: "null",
  });
});

test("evolve returns a value which is not an object as it is", () => {
  const stage = evolve({ a: double, length: double });
  for (const value of [null, undefined, 1, "ab"])
    assert.equal(stage(value), value);
});

test("evolve keeps an array and nests", () => {
  assert.deepEqual(evolve({ 1: double })([1, 2, 3]), [1, 4, 3]);
  assert.deepEqual(
    evolve({ a: evolve({ b: double }) })({ a: { b: 1, c: 1 } }),
    {
      a: { b: 2, c: 1 },
    }
  );
});

test("evolve updates an own __proto__ field without changing the prototype", () => {
  const out = evolve({ ["__proto__"]: double })({ ["__proto__"]: 2 });
  assert.deepEqual(Object.entries(out), [["__proto__", 4]]);
  assert.equal(Object.getPrototypeOf(out), Object.prototype);
});

test("evolve runs asynchronous functions in parallel", async () => {
  const started = [];
  let release;
  const gate = new Promise((resolve) => (release = resolve));
  const wait = (name) => (value) => {
    started.push(name);
    return gate.then(() => value + 1);
  };
  const result = evolve({ a: wait("a"), b: wait("b"), c: double })({
    a: 1,
    b: 2,
    c: 3,
    d: 4,
  });
  assert.ok(result instanceof Promise);
  assert.deepEqual(started, ["a", "b"]);
  release();
  assert.deepEqual(await result, { a: 2, b: 3, c: 6, d: 4 });
  const skipped = { d: 1 };
  assert.equal(evolve({ a: async () => 1 })(skipped), skipped);
  await assert.rejects(
    evolve({
      a: async () => {
        throw Error("field");
      },
    })({ a: 1 }),
    /field/
  );
});

test("evolve rejects a rule which is not a function when it is built", () => {
  assert.throws(() => evolve({ a: 1 }), TypeError);
  assert.throws(() => evolve({ a: { b: double } }), TypeError);
});
