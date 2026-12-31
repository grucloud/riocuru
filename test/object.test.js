import test from "node:test";
import assert from "node:assert/strict";
import * as r from "riocuru";
const same = assert.deepEqual;

test("isPlainObject accepts only Object.prototype and null as prototypes", () => {
  assert.equal(r.isPlainObject({}), true);
  assert.equal(r.isPlainObject({ constructor: null, id: 1 }), true);
  assert.equal(r.isPlainObject(Object.create(null)), true);
  assert.equal(r.isPlainObject(Object.create({ id: 1 })), false);
  assert.equal(r.isPlainObject(new (class Record {})()), false);
  assert.equal(r.isPlainObject([]), false);
  assert.equal(r.isPlainObject(new Date()), false);
  assert.equal(r.isPlainObject(new Map()), false);
  assert.equal(r.isPlainObject(new Set()), false);
  assert.equal(r.isPlainObject(() => {}), false);
  assert.equal(r.isPlainObject("text"), false);
  assert.equal(r.isPlainObject(null), false);
  assert.equal(r.isPlainObject(undefined), false);
});

test("immutable paths, map lookups and defaults", async () => {
  const x = { a: [{ b: 3 }], c: 2 };
  assert.equal(r.get("a[0].b")(x), 3);
  assert.equal(r.get(["k"])(new Map([["k", 3]])), 3);
  assert.equal(r.get("x.y", (v) => v.c)(x), 2);
  assert.equal(r.get("a.b", 4)(null), 4);
  // The fallback replaces null too, like ??, and keeps the other falsy values
  assert.equal(r.get("a", 4)({ a: null }), 4);
  assert.equal(r.get("a")({ a: null }), null);
  assert.equal(r.get("a", 4)({ a: 0 }), 0);
  assert.equal(r.get("a", 4)({ a: "" }), "");
  assert.equal(r.get("a", 4)({ a: false }), false);
  same(await r.set("a[0].b", async (v) => v.c)(x), { a: [{ b: 2 }], c: 2 });
  same(r.set("user.name", "a")({}), { user: { name: "a" } });
  same(r.pick("x.y", "c", "none")({ x: { y: 1, z: 3 }, c: 0 }), {
    x: { y: 1 },
    c: 0,
  });
  same(r.omit(["a[0].b", "missing.y"])(x), { a: [{}], c: 2 });
  same(x, { a: [{ b: 3 }], c: 2 });
  same(r.defaultsDeep({ a: [{ z: 1 }], c: 4 })(x), {
    a: [{ b: 3, z: 1 }],
    c: 2,
  });
  same(r.defaultsDeep({ a: 2 })(null), { a: 2 });
  const create = () => 1;
  assert.equal(r.defaultsDeep({ create: () => 2 })({ create }).create, create);
  const date = new Date(0);
  assert.equal(r.defaultsDeep({ date: { a: 1 } })({ date }).date, date);
  same(r.defaultsDeep({ a: { b: 1 } })({ a: [2] }), { a: [2] });
  for (const path of [
    "__proto__.polluted",
    "constructor.prototype.x",
    "prototype.y",
  ])
    assert.throws(() => r.set(path, 1)({}));
  assert.equal({}.polluted, undefined);
});
test("defaultsDeep keeps the prototype and leaves its inputs unchanged", () => {
  const defaults = JSON.parse('{"__proto__":{"polluted":1},"a":{"b":1,"c":2}}');
  const value = { a: { b: null, c: 0 } };
  const out = r.defaultsDeep(defaults)(value);
  assert.equal(Object.getPrototypeOf(out), Object.prototype);
  assert.equal(out.polluted, undefined);
  assert.equal({}.polluted, undefined);
  assert.deepEqual(Object.keys(out), ["a", "__proto__"]);
  assert.deepEqual(out.a, { b: 1, c: 0 });
  assert.deepEqual(value, { a: { b: null, c: 0 } });
  assert.deepEqual(defaults.a, { b: 1, c: 2 });
});

test("defaultsDeep fills a name which the value only inherits", () => {
  const toString = () => "custom";
  const fill = r.defaultsDeep({ toString, constructor: { a: 1 } });
  const out = fill({});
  assert.equal(out.toString, toString);
  assert.deepEqual(out.constructor, { a: 1 });
  const own = () => "own";
  assert.equal(fill({ toString: own }).toString, own);
  assert.equal(fill({ toString: null }).toString, toString);
});

test("collection and scalar helpers", () => {
  same(r.keys([1, 2]), [0, 1]);
  same(r.keys({ a: 1 }), ["a"]);
  same(r.keys(null), []);
  same(r.values(new Map([["x", 1]])), [1]);
  same(r.values(undefined), []);
  assert.ok(r.has("x")({ x: undefined }));
  assert.ok(!r.has("x")(null));
  assert.ok(r.has(1)(new Set([1])));
  assert.ok(r.includes("a")("bat"));
  assert.ok(r.isIn({ a: 2 })(2));
  assert.ok(r.isEmpty(null));
  for (const value of [
    undefined,
    "",
    [],
    {},
    Object.create(null),
    Object.create({ a: 1 }),
    new Map(),
    new Set(),
    new Uint8Array(0),
  ])
    assert.ok(r.isEmpty(value));
  // A value that is not a collection is not empty, as in rubico
  for (const value of [
    0,
    5,
    true,
    false,
    NaN,
    new Date(),
    Symbol("s"),
    "a",
    [0],
    { a: 1 },
    new Set([1]),
    // The keys of a plain object are data, whatever their names
    { size: 0 },
    { length: 0 },
    { size: 0, constructor: "acme" },
    Object.assign(Object.create(null), { size: 0 }),
  ])
    assert.ok(!r.isEmpty(value));
  assert.equal(r.size(new Map([[1, 2]])), 1);
  assert.equal(r.size(new Set([1])), 1);
  assert.equal(r.size({ size: 3 }), 1);
  assert.equal(r.size("abc"), 3);
  assert.equal(r.size(null), 0);
  assert.equal(r.size(new Uint8Array(2)), 2);
  assert.equal(r.size([2]), 1);
  assert.equal(r.size(new Uint8Array(2)), 2);
  assert.equal(r.first([1, 2]), 1);
  assert.equal(r.last("ab"), "b");
  assert.equal(r.first(null), undefined);
  assert.equal(r.last(null), undefined);
  assert.ok(r.isString("a") && r.isString(new String("a")));
  assert.ok(r.isObject(() => {}));
  assert.ok(!r.isObject(0));
  assert.ok(!r.isObject(null));
  same(r.append([2])([1]), [1, 2]);
  same(r.prepend(1)([2]), [1, 2]);
  assert.equal(r.prepend("a")("b"), "ab");
  assert.equal(r.append("b")("a"), "ab");
  same(r.prepend("a")(["b"]), ["a", "b"]);
  // Any value but an array is joined as text, like a template literal
  for (const value of [undefined, null, 0, 1.5, true, {}]) {
    assert.equal(r.prepend("x::")(value), `x::${value}`);
    assert.equal(r.append("::y")(value), `${value}::y`);
  }
  same(r.uniq([1, 2, 1]), [1, 2]);
});
test("deep equality uses SameValueZero", () => {
  for (const x of [
    { a: [null, NaN] },
    new Set([3]),
    new Map([[1, 2]]),
    new Date(0),
  ])
    assert.ok(r.isDeepEqual(x)(structuredClone(x)));
  for (const [a, b] of [
    [0, 1],
    [1, 0],
    [1, 2],
    [{}, 2],
    [{}, []],
    [{ a: 1 }, { b: 1 }],
    [{}, { a: 1 }],
  ])
    assert.ok(!r.isDeepEqual(a)(b));
});

test("symbol paths, empty paths and sparse arrays", () => {
  const key = Symbol();
  assert.equal(r.get(key)({ [key]: 4 }), 4);
  assert.throws(() => r.set([], 1)({}));
  assert.ok(!r.isDeepEqual([])(new Array(2)));
});

test("pick reuses parsed paths without sharing output objects", () => {
  const select = r.pick(["id", "a.x", "a.y", "missing"]);
  const input = { id: 0, a: { x: false, y: null, z: 1 } };
  same(select(input), { id: 0, a: { x: false, y: null } });
  same(select({ id: 2 }), { id: 2 });
  same(r.pick("a.x", "id")({ id: 2, a: { x: 1 } }), { a: { x: 1 }, id: 2 });
  same(r.pick("id")(new Map([["id", 1]])), { id: 1 });
  assert.throws(() => r.pick("__proto__")({}), /Unsafe/);
});

test("set and omit reuse paths without sharing per-call state", async () => {
  const setId = r.set("profile.id", async (x) => x.id);
  const drop = r.omit("profile.id", "secret");
  const x = { id: 1, profile: { name: "a" }, secret: 2 };
  same(drop(await setId(x)), { id: 1, profile: { name: "a" } });
  same(await setId({ id: 2 }), { id: 2, profile: { id: 2 } });
  same(x.profile, { name: "a" });
  assert.throws(() => r.omit("constructor")({}));
});

test("omit keeps a value which does not have the key", () => {
  const date = new Date(0);
  const map = new Map([["b", 1]]);
  for (const a of [undefined, null, "text", 5, true, date, map, [], [null]]) {
    const x = { a };
    same(r.omit("a.b")(x), x);
    same(r.omit("a[0].b")(x), x);
    same(r.omit("a.b.c")(x), x);
  }
  for (const a of [undefined, null, "text", 5, true, date, map]) {
    assert.equal(r.omit("a.b")({ a }).a, a);
    assert.equal(r.omit("b")(a), a);
    assert.equal(r.omit("b", "c.d")(a), a);
  }
  same(r.omit("a.b.c")({ a: { b: null, d: 1 } }), { a: { b: null, d: 1 } });
  same(r.omit("a.b")({ a: { b: undefined } }), { a: {} });
  same(r.omit("a.b.c")({ a: { b: { c: 1 } } }), { a: { b: {} } });
  assert.throws(() => r.omit("a.constructor")({ a: {} }));
});

test("omit copies a class instance without changing it", () => {
  class Point {
    constructor() {
      this.x = 1;
      this.y = 2;
    }
  }
  const point = new Point();
  const result = r.omit("point.y")({ point }).point;
  assert.ok(result instanceof Point);
  same({ ...result }, { x: 1 });
  same({ ...point }, { x: 1, y: 2 });
});
