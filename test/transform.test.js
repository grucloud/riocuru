import test from "node:test";
import assert from "node:assert/strict";
import * as r from "riocuru";
const same = assert.deepEqual;
const { Transducer, transform } = r;
async function* source() {
  yield 1;
  yield 2;
  yield 3;
}
const square = (n) => n ** 2;
const isOdd = (n) => n % 2 === 1;
const squaredOdds = r.compose(Transducer.filter(isOdd), Transducer.map(square));
const numbers = [1, 2, 3, 4, 5];

test("transform into the type of its initial value", () => {
  same(transform(squaredOdds, [])(numbers), [1, 9, 25]);
  same(transform(squaredOdds, "")(numbers), "1925");
  same(transform(squaredOdds, new Set())(numbers), new Set([1, 9, 25]));
  same(
    transform(squaredOdds, new Uint8Array())(numbers),
    new Uint8Array([1, 9, 25])
  );
  same(
    transform(
      Transducer.map((n) => ({ [n]: square(n) })),
      { a: 0 }
    )([1, 2]),
    { a: 0, 1: 1, 2: 4 }
  );
  same(transform(Transducer.passthrough, [0])(new Set([1, 2])), [0, 1, 2]);
  same(transform(Transducer.passthrough, "a")("bc"), "abc");
});

test("transform keeps its initial value and resolves a function", async () => {
  const initial = [0];
  const twice = transform(Transducer.passthrough, initial);
  same(twice([1]), [0, 1]);
  same(twice([2]), [0, 2]);
  same(initial, [0]);
  same(transform(Transducer.passthrough, (xs) => [xs.length])([7]), [1, 7]);
  same(
    await transform(Transducer.passthrough, async () => new Set([0]))([1]),
    new Set([0, 1])
  );
});

test("transform writes to a sink with write or concat", () => {
  const lines = [];
  const stream = { write: (line) => lines.push(line) };
  assert.equal(transform(Transducer.map(String), stream)([1, 2]), stream);
  same(lines, ["1", "2"]);
  const log = {
    items: [],
    concat(item) {
      return { ...this, items: [...this.items, item] };
    },
  };
  same(transform(Transducer.passthrough, log)([1, 2]).items, [1, 2]);
});

test("transform folds iterables, async iterables, objects and nothing", async () => {
  same(await transform(Transducer.map(square), [])(source()), [1, 4, 9]);
  same(transform(Transducer.map(square), [])({ a: 2, b: 3 }), [4, 9]);
  same(transform(Transducer.passthrough, [])(null), []);
  same(transform(Transducer.passthrough, "")(undefined), "");
});

test("transform with a null initial value runs the effects only", () => {
  const seen = [];
  assert.equal(
    transform(
      Transducer.forEach((n) => seen.push(n)),
      null
    )(numbers),
    null
  );
  same(seen, numbers);
  assert.equal(transform(Transducer.passthrough, undefined)([1]), undefined);
});

test("transducers pass the key and the collection, and wait for promises", async () => {
  same(
    transform(
      Transducer.map((v, k) => `${k}${v}`),
      []
    )({ a: 1, b: 2 }),
    ["a1", "b2"]
  );
  same(
    transform(
      Transducer.filter((v, i) => i > 0),
      []
    )(["x", "y"]),
    ["y"]
  );
  same(
    await transform(
      r.compose(
        Transducer.map(async (n) => n * 10),
        Transducer.filter(async (n) => n > 10)
      ),
      []
    )(numbers),
    [20, 30, 40, 50]
  );
  const order = [];
  same(
    await transform(
      Transducer.forEach(async (n) => {
        await null;
        order.push(n);
      }),
      []
    )([1, 2]),
    [1, 2]
  );
  same(order, [1, 2]);
});

test("Transducer.flatMap folds an array result, keeps any other result", async () => {
  same(
    transform(
      Transducer.flatMap((n) => [n, n * 10]),
      []
    )([1, 2]),
    [1, 10, 2, 20]
  );
  same(
    transform(
      Transducer.flatMap((name) => name),
      []
    )(["ab", "c"]),
    ["ab", "c"]
  );
  same(
    await transform(
      Transducer.flatMap(async (n) => [n, n]),
      []
    )([1, 2]),
    [1, 1, 2, 2]
  );
  const slowPush = (acc, item) => Promise.resolve().then(() => [...acc, item]);
  same(await Transducer.flatMap((n) => [n, n + 1])(slowPush)([], 1), [1, 2]);
});

test("Transducer.tryCatch drops an item whose transducer fails", async () => {
  const caught = [];
  const catcher = (error, item) => caught.push([error.message, item]);
  const lookup = (id) => {
    if (id === "b") throw new Error("missing b");
    return id.toUpperCase();
  };
  same(
    transform(
      Transducer.tryCatch(Transducer.map(lookup), catcher),
      []
    )(["a", "b", "c"]),
    ["A", "C"]
  );
  same(
    await transform(
      Transducer.tryCatch(
        Transducer.map(async (id) => lookup(id)),
        async (error, item) => catcher(error, item)
      ),
      []
    )(["b", "c"]),
    ["C"]
  );
  same(caught, [
    ["missing b", "b"],
    ["missing b", "b"],
  ]);
});

test("transform and the transducers check their arguments when built", () => {
  assert.throws(() => transform([]), TypeError);
  assert.throws(() => Transducer.map(), TypeError);
  assert.throws(() => Transducer.filter(1), TypeError);
  assert.throws(() => Transducer.flatMap(), TypeError);
  assert.throws(() => Transducer.forEach(), TypeError);
  assert.throws(() => Transducer.tryCatch(Transducer.passthrough), TypeError);
  assert.throws(
    () => transform(Transducer.passthrough, 0)([1]),
    /Expected an array, a string/
  );
});

test("an array item adds its items, one level, like concat", () => {
  const deps = { instance: { name: "server" }, record: { name: "record-A" } };
  same(
    transform(
      Transducer.map(({ name }) => [name]),
      []
    )(deps),
    ["server", "record-A"]
  );
  same(transform(Transducer.map(r.identity), [])({ a: 1, b: [2, [3]] }), [
    1,
    2,
    [3],
  ]);
  same(
    transform(Transducer.passthrough, new Set([0]))([[1, 2], 2]),
    new Set([0, 1, 2])
  );
  same(
    transform(Transducer.passthrough, new Uint8Array([0]))([[1, 2], 3]),
    new Uint8Array([0, 1, 2, 3])
  );
});
