import test from "node:test";
import assert from "node:assert/strict";
import { pipe, eq, gt, gte, identity, lt, lte } from "../lib/core.js";
import { get } from "../lib/object.js";

test("eq", async () => {
  // 1 static inner, 1 static outer params

  assert.equal(pipe(42, eq(42)), true);
  assert.equal(pipe(42, eq(43)), false);
  assert.equal(pipe("a", eq("a")), true);

  //  2 static inner params
  assert.equal(pipe(undefined, eq(42, 42)), true);
  assert.equal(pipe(undefined, eq(42, 43)), false);

  assert.equal(pipe(null, eq(42, 42)), true);
  assert.equal(pipe(1, eq(42, 42)), true);
  assert.equal(pipe("b", eq(42, 42)), true);

  assert.equal(pipe(undefined, eq("a", "a")), true);

  //

  assert.equal(pipe([], eq("a")), false);
  assert.equal(pipe([], eq("a", "a")), true);

  //  2 inner params: one is a function, 1 outer is object
  assert.equal(pipe({ a: 2, b: 2 }, eq(get("a"), 2)), true);
  assert.equal(pipe({ a: 2, b: 2 }, eq(get("a"), 3)), false);

  //  2 inner params: both are functions, 1 outer is object
  assert.equal(pipe({ a: 2, b: 2 }, eq(get("a"), get("b"))), true);
  assert.equal(pipe({ a: 2, b: 3 }, eq(get("a"), get("b"))), false);

  //
  assert.equal(pipe(["a"], eq("a")), false);

  // two elements of an array: put the index in the path
  assert.equal(pipe([{ a: 1 }, { b: 1 }], eq(get("0.a"), get("1.b"))), true);
  assert.equal(pipe([{ a: 1 }, { b: 2 }], eq(get("0.a"), get("1.b"))), false);

  // one object as input

  assert.equal(pipe(["a", "a"], eq(identity, identity)), true);
  // extra arguments are ignored: filter and find also pass the index
  assert.equal(eq("a")("a", 1), true);
  assert.equal(eq("a")(1, "a"), false);
  // dates compare by time
  assert.equal(pipe(new Date("2021-09-11"), eq(new Date("2021-09-11"))), true);
  assert.equal(pipe(new Date("2021-09-11"), eq(new Date("2021-09-12"))), false);
  assert.equal(pipe(new Date(0), eq(0)), false);
  assert.equal(pipe(0, eq(new Date(0))), false);
  assert.equal(pipe(["a", "a", "a"], eq(identity, "a")), false);
});

test("a function on each side receives the input", async () => {
  const input = { a: 1, b: 2 };
  assert.equal(pipe(input, gt(get("a"), get("b"))), false);
  assert.equal(pipe(input, gte(get("a"), get("b"))), false);
  assert.equal(pipe(input, lt(get("a"), get("b"))), true);
  assert.equal(pipe(input, lte(get("a"), get("b"))), true);
  assert.equal(
    await pipe(
      input,
      lt(async (x) => x.a, get("b"))
    ),
    true
  );
});
