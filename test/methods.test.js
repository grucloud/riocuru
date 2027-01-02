import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  at,
  endsWith,
  join,
  match,
  matchAll,
  padEnd,
  padStart,
  pipe,
  repeat,
  replace,
  replaceAll,
  slice,
  split,
  startsWith,
  toLowerCase,
  toUpperCase,
  trim,
} from "../index.js";

describe("string and sequence method shortcuts", () => {
  it("padding uses spaces by default and truncates only the fill", () => {
    assert.equal(pipe("7", padStart(3, "0")), "007");
    assert.equal(pipe("7", padStart(3)), "  7");
    assert.equal(pipe("ID", padEnd(4)), "ID  ");
    assert.equal(pipe("a", padEnd(4, "xy")), "axyx");
    assert.equal(pipe("ok", padEnd(6, "")), "ok");
    assert.equal(pipe("long", padStart(2)), "long");
  });

  it("repeat follows native string repetition", () => {
    assert.equal(pipe("ab", repeat(2)), "abab");
    assert.equal(pipe("x", repeat(0)), "");
    assert.throws(() => pipe("a", repeat(-1)), RangeError);
  });

  it("trim", () => {
    assert.equal(pipe("  hello \n", trim), "hello");
  });

  it("toLowerCase and toUpperCase", () => {
    assert.equal(pipe("Hello World", toLowerCase), "hello world");
    assert.equal(pipe("Hello World", toUpperCase), "HELLO WORLD");
  });

  it("split", () => {
    assert.deepEqual(pipe("a:b:c", split(":")), ["a", "b", "c"]);
    assert.deepEqual(pipe("a:b:c", split(":", 2)), ["a", "b"]);
    assert.deepEqual(pipe("a, b", split(/,\s*/)), ["a", "b"]);
  });

  it("join", () => {
    assert.equal(pipe(["a", "b", "c"], join("-")), "a-b-c");
    assert.equal(pipe(["a", "b"], join()), "a,b");
  });

  it("at", () => {
    assert.equal(pipe(["a", "b", "c"], at(-2)), "b");
    assert.equal(pipe("hello", at(-1)), "o");
    assert.equal(pipe(new Uint8Array([10, 20, 30]), at(-1)), 30);
    assert.equal(pipe(["a"], at(5)), undefined);
  });

  it("slice", () => {
    assert.deepEqual(pipe([1, 2, 3, 4], slice(1, 3)), [2, 3]);
    assert.deepEqual(pipe([1, 2, 3], slice(1)), [2, 3]);
    assert.equal(pipe("abcdef", slice(1, 4)), "bcd");
    assert.deepEqual(
      pipe(new Uint8Array([1, 2, 3, 4]), slice(1, 3)),
      new Uint8Array([2, 3])
    );
  });

  it("startsWith and endsWith", () => {
    assert.equal(pipe("arn:aws:s3", startsWith("arn:")), true);
    assert.equal(pipe("arn:aws:s3", startsWith("aws", 4)), true);
    assert.equal(pipe("arn:aws:s3", startsWith("gcp")), false);
    assert.equal(pipe("index.js", endsWith(".js")), true);
    assert.equal(pipe("index.js", endsWith("index", 5)), true);
    assert.equal(pipe("index.js", endsWith(".ts")), false);
  });

  it("replace and replaceAll", () => {
    assert.equal(pipe("a-b-c", replace("-", "_")), "a_b-c");
    assert.equal(
      pipe(
        "a1b2",
        replace(/\d/g, (d) => `[${d}]`)
      ),
      "a[1]b[2]"
    );
    assert.equal(pipe("a-b-c", replaceAll("-", "_")), "a_b_c");
  });

  it("match", () => {
    assert.equal(pipe("v123", match(/\d+/))?.[0], "123");
    assert.equal(pipe("abc", match(/\d+/)), null);
  });

  it("matchAll", () => {
    const names = matchAll(/\{(\w+)\}/g);
    assert.deepEqual(
      names("/{bucket}/{key}").map(([, name]) => name),
      ["bucket", "key"]
    );
    assert.equal(names("/{bucket}")[0].index, 1);
    // An array which can be read again, and the pattern keeps no position
    assert.ok(Array.isArray(names("/{bucket}")));
    assert.equal(names("/{bucket}").length, 1);
    assert.deepEqual(names("none"), []);
    assert.equal(matchAll("a")("banana").length, 3);
    assert.throws(() => matchAll(/a/)("banana"), TypeError);
  });

  it("composes cleanly in a pipe", () => {
    assert.equal(
      pipe(
        "  arn:aws:s3:us-east-1:123456789012:bucket  ",
        trim,
        split(":"),
        at(-2)
      ),
      "123456789012"
    );
  });
});
