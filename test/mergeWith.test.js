import assert from "node:assert/strict";
import test from "node:test";
import { mergeWith, pipe } from "riocuru";

const merge = mergeWith({ customizer: () => undefined });

test("merges sources left to right without modifying any input", () => {
  const target = Object.freeze({
    a: Object.freeze({ x: 1 }),
    tags: Object.freeze(["a", "b"]),
    keep: 42,
  });
  const source = {
    a: { y: 2 },
    tags: ["c"],
    keep: undefined,
    extra: undefined,
  };
  const result = pipe(
    [target, source, null, { a: { x: 4 }, flag: null }],
    merge
  );
  assert.deepEqual(result, {
    a: { x: 4, y: 2 },
    tags: ["c", "b"],
    keep: 42,
    extra: undefined,
    flag: null,
  });
  assert.deepEqual(source.a, { y: 2 });
  assert.notEqual(merge([target]), target);
  assert.deepEqual(merge([]), {});
  assert.deepEqual(merge([{ a: [1, 2] }, { a: [3] }]), { a: [3, 2] });
  assert.deepEqual(merge([null, { a: 1 }]), { a: 1 });
  assert.deepEqual(merge([[1, 2], [3]]), [3, 2]);
});

test("customizer can replace arrays, combine values and return falsy overrides", () => {
  const stage = mergeWith({
    customizer(left, right, key, out, source, stack) {
      assert.equal(stack.get(source), out);
      assert.equal(source[key], right);
      if (Array.isArray(left)) return right;
      if (key === "score") return left + right;
      if (key === "disabled") return false;
      if (key === "clear") return null;
    },
  });
  assert.deepEqual(
    stage([
      { tags: [1, 2], score: 1 },
      { tags: [3], score: 2, disabled: true, clear: 7 },
      { score: 4 },
    ]),
    { tags: [3], score: 7, disabled: false, clear: null }
  );
});

test("fallback creates new branches and preserves non-record values", () => {
  const date = new Date();
  const obj = Object.assign(Object.create(null), { a: 1 });
  const result = merge([
    { x: 4, y: [1] },
    { x: { nested: [{ v: 2 }] }, y: { b: 2 }, obj, date },
  ]);
  assert.deepEqual(result.x, { nested: [{ v: 2 }] });
  assert.deepEqual(result.y, Object.assign([1], { b: 2 }));
  assert.deepEqual(result.obj, { a: 1 });
  assert.equal(result.date, date);
  assert.deepEqual(merge([{ x: {} }, { x: [1] }]), { x: [1] });
});

test("reuses ancestors for cycles but merges shared objects independently", () => {
  const shared = { n: 1 };
  const source = { a: shared, b: shared };
  source.self = source;
  const result = merge([{ a: { x: 1 }, b: { y: 2 } }, source]);
  assert.equal(result.self, result);
  assert.deepEqual(result.a, { x: 1, n: 1 });
  assert.deepEqual(result.b, { y: 2, n: 1 });
});

test("async customizers resolve in order before recursively merging", async () => {
  const keys = [];
  const stage = mergeWith({
    customizer: async (a, b, key) => {
      await Promise.resolve();
      keys.push(key);
      if (key === "n") return a + b;
    },
  });
  assert.deepEqual(
    await stage([{ obj: { n: 1 } }, { obj: { n: 3 } }, { obj: { n: 5 } }]),
    { obj: { n: 9 } }
  );
  assert.deepEqual(keys, ["obj", "n", "obj", "n"]);
  await assert.rejects(
    pipe(
      [{}, { x: 1 }],
      mergeWith({
        customizer: async () => {
          throw Error("stop");
        },
      })
    ),
    /stop/
  );
});

test("rejects invalid customizers and unsafe paths", () => {
  assert.throws(() => mergeWith({}), TypeError);
  for (const key of ["__proto__", "prototype", "constructor"])
    assert.throws(
      () => merge([{}, { nested: { [key]: true } }]),
      /Unsafe path/
    );
});
