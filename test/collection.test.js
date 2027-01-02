import test from "node:test";
import assert from "node:assert/strict";
import * as r from "riocuru";
const same = assert.deepEqual;
const inc = (x) => x + 1;
async function* source() {
  yield 1;
  yield 2;
  yield 3;
}
test("collection shape, order, keys and context", async () => {
  same(r.map(inc)([1, 2]), [2, 3]);
  same(await r.map(async (v, k) => k + v)({ a: 1 }), { a: "a1" });
  same(r.map(inc)(new Set([2])), new Set([3]));
  same(r.map(inc)(new Map([["a", 1]])), new Map([["a", 2]]));
  same(r.map(inc)(new Uint8Array([1])), new Uint8Array([2]));
  same(await r.map(inc)(source()), [2, 3, 4]);
  same(
    r.map.call(
      function (x) {
        return this.a + x;
      },
      { a: 2 }
    )([1]),
    [3]
  );
  same(await r.map.entries(async ([k, v]) => [v, k])({ a: "b" }), { b: "a" });
  same(await r.filter(async (x) => x !== "b")("abc"), "ac");
  same(r.filterOut((x) => x === 2)([1, 2]), [1]);
  same(r.pluck("a")([{ a: 1 }]), [1]);
  const list = [1, 2],
    seen = [];
  assert.equal(await r.forEach(async (x) => seen.push(x))(list), list);
  same(seen, list);
  same(r.forEach.series(inc)(list), list);
  const input = { a: 1 };
  assert.equal(r.forEach(inc)(input), input);
  const iter = source();
  assert.equal(await r.forEach(inc)(iter), iter);
});
test("pool bounds active operations and preserves order", async () => {
  assert.throws(() => r.map.pool(0, inc));
  assert.throws(() => r.map.pool(1.2, inc));
  let active = 0,
    peak = 0;
  const work = async (n) => {
    peak = Math.max(peak, ++active);
    await new Promise((resolve) => setTimeout(resolve, n));
    active--;
    return n + 1;
  };
  same(await r.map.pool(2, work)([10, 1, 2]), [11, 2, 3]);
  assert.equal(peak, 2);
  peak = 0;
  same(await r.map.series(work)([1, 1]), [2, 2]);
  assert.equal(peak, 1);
  same(r.map.pool(3, inc)([]), []);
  await assert.rejects(
    r.map.pool(2, async () => {
      throw Error("stop");
    })([1]),
    /stop/
  );
});
test("constructor shape, literals, promises, series and assign", async () => {
  same(r.all([inc, 2])(1), [2, 2]);
  same(await r.all({ a: async (x) => x, b: Promise.resolve(2) })(3), {
    a: 3,
    b: 2,
  });
  same(await r.all.series([inc, async (x) => x])(1), [2, 1]);
  same(await r.all.series([async (x) => x, inc, 3])(1), [1, 2, 3]);
  same(r.all.series({ a: inc })(2), { a: 3 });
  same(await r.assign({ a: async (x) => x.b + 1 })({ b: 2 }), { a: 3, b: 2 });
});
test("flatMap and one-level flatten", async () => {
  const set = new Set([4]);
  const object = { a: 5 };
  same(r.flatten([[1, 2], [[3]], set, object, 6, null, "ab"]), [
    1,
    2,
    [3],
    set,
    object,
    6,
    null,
    "ab",
  ]);
  same(r.flatMap((name) => name)(["ab", "cd"]), ["ab", "cd"]);
  same(r.flatMap((name) => [name, name])(["ab"]), ["ab", "ab"]);
  same(await r.flatten(source()), [1, 2, 3]);
  same(await r.flatMap(async (n) => [n, n])(source()), [1, 1, 2, 2, 3, 3]);
  same(r.flatMap((n) => ({ x: n }))({ a: 2 }), { x: 2 });
  same(r.flatMap((x) => x + x)("ab"), "aabb");
});
test("fold, async initialization and early termination", async () => {
  const add = (a, b) => a + b;
  assert.equal(r.reduce(add)([]), undefined);
  assert.equal(r.reduce(add)([1, 2, 3]), 6);
  assert.equal(
    await r.reduce(
      async (a, b) => a + b,
      async () => 1
    )(new Set([2, 3])),
    6
  );
  assert.equal(await r.reduce(add, 0)(source()), 6);
  assert.equal(
    r.reduce((out, v, k) => out + k + v, "")(new Map([["a", 1]])),
    "a1"
  );
  assert.equal(r.reduce(add, 0)({ x: 3 }), 3);
  assert.equal(await r.find(async (n) => n > 1)(source()), 2);
  assert.equal(r.find(r.gt(r.identity, 2))([0, 3]), 3);
  assert.equal(r.findIndex(Boolean)([0]), -1);
  assert.equal(await r.findIndex(async (n) => n > 1)([1, 3]), 1);
  assert.equal(r.some(Boolean)([]), false);
  assert.equal(r.every(Boolean)([true, false]), false);
  assert.equal(r.every(Boolean)([]), true);
  assert.equal(await r.some(async (n) => n > 0)(new Set([1])), true);
  assert.equal(await r.reduce(async (a, b) => a + b, 0)([1, 2]), 3);
  assert.equal(r.reduce(add, 0)(Array(100000).fill(1)), 100000);
  assert.equal(
    r.reduce((acc, n) => (acc === null ? n : acc + n), null)([1, 2, 3]),
    6
  );
  assert.equal(r.reduce(assert.fail, null)([]), null);
  assert.equal(r.reduce(assert.fail, null)(null), null);
  assert.equal(
    r.reduce(
      (acc, v, k) => (acc === null ? `${k}:${v}` : `${acc},${k}:${v}`),
      null
    )({
      a: 1,
      b: 2,
    }),
    "a:1,b:2"
  );
  assert.deepEqual(r.reduce((acc, n) => [acc, n], undefined)([1, 2]), [
    [undefined, 1],
    2,
  ]);
  assert.deepEqual(
    r.reduce((acc, v, k) => `${acc},${k}:${v}`, undefined)({ a: 1 }),
    "undefined,a:1"
  );
  let closed = false;
  function* stream() {
    try {
      yield 1;
      assert.fail();
    } finally {
      closed = true;
    }
  }
  assert.equal(r.find(Boolean)(stream()), 1);
  assert.ok(closed);
});
test("grouping, maximum, difference and union", async () => {
  const input = [{ n: 1 }, { n: 2 }, { n: 1 }];
  const group = r.groupBy("n");
  same(group(input).get(1), [input[0], input[2]]);
  same(group([]), new Map());
  same(
    await r.groupBy(async (x) => x % 2)(source()),
    new Map([
      [1, [1, 3]],
      [0, [2]],
    ])
  );
  same(await r.maxBy(async (x) => x.n)(input), input[1]);
  assert.equal(r.maxBy("n")([]), undefined);
  const matches = async (a, b) => a.n === b.n;
  same(await r.differenceWith(matches, input)([{ n: 2 }]), [
    input[0],
    input[2],
  ]);
  // The exclusions are read again for each item, in any order
  for (const excluded of [[5, 1], new Set([5, 1])])
    same(r.differenceWith(Object.is, [1, 5, 99])(excluded), [99]);
  same(await r.unionWith(matches)([input, input]), input.slice(0, 2));
});

test("an async search stops at the first match", async () => {
  for (const [wanted, visited] of [
    [1, [1]],
    [2, [1, 2]],
    [9, [1, 2, 3]],
  ]) {
    const seen = [];
    const search = r.some(async (n) => {
      seen.push(n);
      return n === wanted;
    });
    assert.equal(await search([1, 2, 3]), wanted !== 9);
    same(seen, visited);
  }
});

test("append and prepend add an item or the items of an array", () => {
  const rows = [1, , 3];
  same(r.append(4)(rows), [1, , 3, 4]);
  same(r.prepend(0)(rows), [0, 1, , 3]);
  same(r.append([4, [5]])(rows), [1, , 3, 4, [5]]);
  same(r.prepend([[0], 0])(rows), [[0], 0, 1, , 3]);
  same(r.append(undefined)([]), [undefined]);
  same(r.prepend(3)([]), [3]);
  same(r.append(new Set([1]))([0.5]), [0.5, new Set([1])]);
  const spreadable = { length: 1, 0: "a", [Symbol.isConcatSpreadable]: true };
  same(r.append(spreadable)([1]), [1, "a"]);
  same(r.prepend(spreadable)([1]), ["a", 1]);
  same(rows, [1, , 3]);
});

test("differenceWith stops comparing an item at its first match", async () => {
  const calls = [];
  const matches = (a, b) => {
    calls.push([a, b]);
    return a === b;
  };
  same(r.differenceWith(matches, [1, 2, 3])([1, 2]), [3]);
  const expected = [
    [1, 1],
    [2, 1],
    [2, 2],
    [3, 1],
    [3, 2],
  ];
  same(calls, expected);
  const later = r.differenceWith(async (a, b) => a === b, [1, 2, 3]);
  same(await later([2, 1]), [3]);
});

test("forEach starts every call, waits for all and returns its input", async (t) => {
  const unhandled = t.mock.fn();
  process.on("unhandledRejection", unhandled);
  t.after(() => process.off("unhandledRejection", unhandled));
  const calls = [];
  const input = [1, 2, , 4];
  const visit = r.forEach((...args) => {
    calls.push(args);
    return args[0] === 2 ? Promise.resolve() : undefined;
  });
  const result = visit(input);
  same(calls, [
    [1, 0, input],
    [2, 1, input],
    [undefined, 2, input],
    [4, 3, input],
  ]);
  assert.equal(await result, input);
  const numbers = [1, 2];
  assert.equal(r.forEach((n) => n * 2)(numbers), numbers);
  // The first call rejects, and a later one throws
  const error = new Error("second");
  const failing = r.forEach((n) => {
    if (n === 2) throw error;
    return Promise.reject(new Error("first"));
  });
  assert.throws(() => failing([1, 2]), error);
  await assert.rejects(failing([1]), /first/);
  await new Promise(setImmediate);
  assert.equal(unhandled.mock.callCount(), 0);
});

test("forEach.series waits for each call before the next one", async () => {
  const calls = [];
  const input = [1, 2, 3, 4];
  const visit = r.forEach.series((...args) => {
    calls.push(args);
    if (args[0] % 2) return;
    return Promise.resolve().then(() => calls.push(`${args[0]} done`));
  });
  assert.equal(await visit(input), input);
  same(calls, [
    [1, 0, input],
    [2, 1, input],
    "2 done",
    [3, 2, input],
    [4, 3, input],
    "4 done",
  ]);
  assert.equal(r.forEach.series((n) => n)(input), input);
  const set = new Set([5, 6]);
  const seen = [];
  assert.equal(r.forEach.series((n) => void seen.push(n))(set), set);
  same(seen, [5, 6]);
  const failing = r.forEach.series(async () => {
    calls.push("failing");
    throw new Error("stop");
  });
  await assert.rejects(failing([1, 2]), /stop/);
  assert.equal(calls.filter((call) => call === "failing").length, 1);
});

test("map.entries builds an object from pairs only", async () => {
  const symbol = Symbol("key");
  const names = {
    a: "__proto__",
    b: "toString",
    c: 1,
    d: symbol,
    e: "toString",
  };
  const out = r.map.entries(([key, name]) => [name, key])(names);
  assert.equal(Object.getPrototypeOf(out), Object.prototype);
  same(Reflect.ownKeys(out), ["1", "__proto__", "toString", symbol]);
  assert.equal(out.toString, "e");
  for (const row of ["ab", null, 1])
    assert.throws(() => r.map.entries(() => row)({ a: 1 }), TypeError);
});

test("maxBy keeps the first maximum, from any source", async () => {
  const rows = [{ n: 1 }, { n: 3 }, { n: 3 }, { n: 2 }];
  const largest = r.maxBy("n");
  assert.equal(largest(rows), rows[1]);
  assert.equal(largest(new Set(rows)), rows[1]);
  assert.equal(largest(rows.values()), rows[1]);
  assert.equal(largest(null), undefined);
  // Some keys are promises
  const mixed = r.maxBy(({ n }) => (n === 3 ? Promise.resolve(n) : n));
  assert.equal(await mixed(rows), rows[1]);
  assert.equal(await mixed(rows.slice(1)), rows[1]);
});

test("unionWith compares each item with the kept ones, in order", async () => {
  const calls = [];
  const union = r.unionWith((a, b) => {
    calls.push([a, b]);
    return b === 2 ? Promise.resolve(a === b) : a === b;
  });
  same(await union([[1, 2], [2, 3], [1]]), [1, 2, 3]);
  same(calls, [
    [2, 1],
    [2, 1],
    [2, 2],
    [3, 1],
    [3, 2],
    [1, 1],
  ]);
  same(r.unionWith(Object.is)([[1, 1], [], [2, 1]]), [1, 2]);
});

test("a synchronous error after starting async work leaves no unhandled rejection", () => {
  const work = r.map((n) => {
    if (n === 2) throw Error("second");
    return Promise.reject(Error("first"));
  });
  assert.throws(() => work([1, 2]), /second/);
});

test("filter switches to concurrent decisions once and retains input order", async () => {
  const xs = [1, 2, 3, 4, 5];
  const calls = [];
  const gate = Promise.withResolvers();
  const output = r.filter((value, index, source) => {
    assert.equal(source, xs);
    calls.push(index);
    if (index === 1) return gate.promise;
    if (index === 3) return Promise.resolve(false);
    return value % 2 === 1;
  })(xs);
  same(calls, [0, 1, 2, 3, 4]);
  gate.resolve(true);
  same(await output, [1, 2, 3, 5]);
  same(r.filter(Boolean)([]), []);
  await assert.rejects(
    r.filter(async () => {
      throw Error("async");
    })([1]),
    /async/
  );
  assert.throws(
    () =>
      r.filter((n) => {
        if (n === 2) throw Error("sync");
        return Promise.reject(Error("first"));
      })([1, 2]),
    /sync/
  );
});

test("reduce resumes at the next index after async seeds and mixed results", async () => {
  const xs = [1, 2, 3, 4];
  const calls = [];
  const sum = r.reduce(
    (acc, n, i, source) => {
      assert.equal(source, xs);
      calls.push(i);
      return i === 1 ? Promise.resolve(acc + n) : acc + n;
    },
    async () => 10
  );
  assert.equal(await sum(xs), 20);
  same(calls, [0, 1, 2, 3]);
  assert.equal(r.reduce(assert.fail)([9]), 9);
  assert.equal(r.reduce((a, b) => a + b)(new Set([1, 2])), 3);
  assert.equal(r.reduce(assert.fail)(new Set()), undefined);
  await assert.rejects(
    r.reduce(async () => {
      throw Error("bad");
    }, 0)(xs),
    /bad/
  );
  assert.equal(await r.find(async (x) => x === 2)(xs), 2);
  assert.equal(await r.find(async () => false)(xs), undefined);
  // A promise, then synchronous results
  const mixed = (x, i) => (i === 0 ? Promise.resolve(false) : x === 3);
  assert.equal(await r.find(mixed)([0, 1, 3]), 3);
  assert.equal(await r.find(mixed)([0, 1]), undefined);
  assert.equal(await r.find(async () => true)([5, 6]), 5);
});

test("filter excludes holes while retaining explicit undefined values", async () => {
  const items = [, undefined, 2, , 3];
  same(r.filter(() => true)(items), [undefined, 2, 3]);
  same(await r.filter(async () => true)(items), [undefined, 2, 3]);
});

test("array loops distinguish thenables from ordinary truthy and nullish results", async () => {
  const thenable = (value) => ({ then: (resolve) => resolve(value) });
  const plain = { then: true };
  same(r.filter(r.identity)([0, null, false, undefined, "", plain]), [plain]);
  same(await r.filter((n) => thenable(n % 2))([1, 2, 3]), [1, 3]);
  const step = (acc, n) => (n === 1 ? null : thenable((acc ?? 0) + n));
  assert.equal(r.reduce(step, 0)([1]), null);
  assert.equal(await r.reduce(step, 0)([1, 2, 3]), 5);
});

test("map notices late promises and keeps plain results synchronous", async () => {
  const stage = r.map((n) => (n === 2 ? Promise.resolve(n) : n));
  same(stage([null, 1, 3]), [null, 1, 3]);
  same(await stage([1, 2, 3]), [1, 2, 3]);
  await assert.rejects(
    r.map((n) => (n === 2 ? Promise.reject(Error("late")) : n))([1, 2]),
    /late/
  );
});

test("paired reduction preserves indices on odd lengths and either async boundary", async () => {
  for (const boundary of [0, 1, 2, 3, 4, 5]) {
    const indices = [];
    const result = r.reduce((acc, n, i) => {
      indices.push(i);
      return i === boundary ? Promise.resolve(acc + n) : acc + n;
    }, 0)([1, 2, 3, 4, 5]);
    assert.equal(await result, 15);
    same(indices, [0, 1, 2, 3, 4]);
  }
  const input = [1, 2, 3];
  assert.equal(
    r.reduce((a, b) => {
      input.length = 0;
      return a + b;
    }, 0)(input),
    1
  );
});

test("filter handles a shrinking input at the first promise", async () => {
  const items = [1, 2, 3];
  same(
    await r.filter((n) => {
      if (n === 2) {
        items.length = 0;
        return Promise.resolve(true);
      }
      return true;
    })(items),
    [1]
  );
});

test("findIndex stops on the first match across sync and async boundaries", async () => {
  const xs = [1, 2, 3];
  assert.equal(r.findIndex(Boolean)(xs), 0);
  assert.equal(await r.findIndex(async () => true)(xs), 0);
  assert.equal(await r.findIndex(async () => false)(xs), -1);
  assert.equal(r.findIndex(Boolean)({ a: 0, b: 1 }), "b");
  const seen = [];
  assert.equal(
    await r.findIndex((v, i, source) => {
      assert.equal(source, xs);
      seen.push(i);
      return i === 0 ? Promise.resolve(false) : v === 2;
    })(xs),
    1
  );
  same(seen, [0, 1]);
  await assert.rejects(
    r.findIndex(async () => {
      throw Error("fail");
    })(xs),
    /fail/
  );
});

test("find returns the tested value and does not visit later items", async () => {
  const xs = [0, 1, 2];
  assert.equal(
    await r.find(async (value, i) => {
      if (i > 1) assert.fail();
      xs[i] = 9;
      return value === 1;
    })(xs),
    1
  );
  assert.equal(r.find(() => true)([false]), false);
  assert.equal(r.find(Boolean)([]), undefined);
  assert.equal(r.find(Boolean)(new Set([0])), undefined);
  assert.equal(r.find(Boolean)(new Map([["a", 1]])), 1);
});

test("flatMap preserves order, empty parts and one level of nesting", async () => {
  same(r.flatMap((n) => (n ? [n, [n]] : []))([1, 0, 2]), [1, [1], 2, [2]]);
  same(
    r.flatten(
      new Set([
        [1, 2],
        [2, 3],
      ])
    ),
    new Set([1, 2, 3])
  );
  const set = new Set([5]);
  same(r.flatMap(r.identity)([[0], [4], set]), [0, 4, set]);
  same(await r.flatMap(async (n) => [n, n + 1])([2, 4]), [2, 3, 4, 5]);
});

test("flatten consumes finite iterators and keeps sparse elements", () => {
  same(r.flatten([[1], [, 2]].values()), [1, undefined, 2]);
  same(r.flatten([1, , [2]]), [1, undefined, 2]);
});

test("every and some stop at the first decisive result", async () => {
  const fail = () => assert.fail("read past decisive result");
  const xs = [1, 2, 3];
  assert.equal(r.some((n) => n === 2)(xs), true);
  assert.equal(r.every(Boolean)(new Set([1, 2])), true);
  assert.equal(r.every(Boolean)(new Set([1, 0])), false);
  assert.equal(
    await r.every(async (n) => (n === 1 ? false : fail()))(xs),
    false
  );
  assert.equal(await r.some(async (n) => (n === 1 ? true : fail()))(xs), true);
  assert.equal(
    await r.every((n, i, source) => {
      assert.equal(source, xs);
      return i === 0 ? Promise.resolve(1) : n === 2 ? 0 : fail();
    })(xs),
    false
  );
  assert.equal(await r.every(async (n) => n)(xs), true);
  assert.equal(await r.some(async () => false)(xs), false);
});

test("assign resolves every field against the original input", async () => {
  const input = { a: 2 };
  const stage = r.assign({ a: 3, b: (x) => x.a });
  same(r.assign({ ["__proto__"]: 5 })(input), { a: 2, ["__proto__"]: 5 });
  same(stage(input), { a: 3, b: 2 });
  same(input, { a: 2 });
  const out = await r.assign({
    a: async () => 4,
    b: Promise.resolve(1),
    ["__proto__"]: 5,
  })(input);
  same(out, { a: 4, b: 1, ["__proto__"]: 5 });
  assert.equal(Object.getPrototypeOf(out), Object.prototype);
  await assert.rejects(
    r.assign({
      a: async () => {
        throw Error("field");
      },
    })(input),
    /field/
  );
});

test("array flatMap preserves the input snapshot exposed to the callback", () => {
  const input = [1, 2];
  const result = r.flatMap((v, i, copy) => {
    if (!i) copy[1] = 3;
    return [v];
  })(input);
  same(result, [1, 3]);
  same(input, [1, 2]);
});
test("pool switches to async after a sync prefix and preserves callback indices", async () => {
  const list = [0, 1, 2, 3, 4];
  for (const stage of [r.map.series, (fn) => r.map.pool(2, fn)]) {
    same(
      await stage((n, i, source) => {
        assert.equal(source, list);
        return i % 2 ? Promise.resolve(n) : n;
      })(list),
      list
    );
  }
  same(r.map.series((x) => x + 1)([1]), [2]);
});
test("pool observes failures while starting concurrent workers", async () => {
  await assert.rejects(
    r.map.pool(2, (n) => {
      if (n) throw Error("second");
      return Promise.resolve(1);
    })([0, 1]),
    /second/
  );
});
test("all handles own prototype keys and resolves fields in order", async () => {
  const calls = [];
  const stage = r.all.series({
    ["__proto__"]: async (n) => {
      await 0;
      calls.push(1);
      return n;
    },
    a: (n) => {
      calls.push(2);
      return n + 1;
    },
  });
  same(await stage(3), { ["__proto__"]: 3, a: 4 });
  same(calls, [1, 2]);
  same(r.all({ x: (a, b) => a + b })(1, 2), { x: 3 });
});
test("groupBy handles mixed keys and retains group order", async () => {
  same(
    await r.groupBy((n) => (n === 1 ? Promise.resolve("a") : "a"))([1, 2]),
    new Map([["a", [1, 2]]])
  );
  same(await r.map.series(async (n) => n + 1)({ a: 1 }), { a: 2 });
});
test("filterOut inverts each predicate exactly once including mixed async results", async () => {
  const seen = [];
  same(
    await r.filterOut((v, k) => {
      seen.push(k);
      return k === 1 ? Promise.resolve(1) : v % 2;
    })([0, 1, 2, 3]),
    [0, 2]
  );
  same(seen, [0, 1, 2, 3]);
  same(r.filterOut(Boolean)({ a: 0, b: 2 }), { a: 0 });
});
test("all resolves literal values, special keys and preserves other collection shapes", async () => {
  same(r.all(new Set([(x) => x + 1]))(2), new Set([3]));
  same(r.all({ ["__proto__"]: (x) => x })(1), { ["__proto__"]: 1 });
  assert.throws(
    () =>
      r.all({
        a: () => Promise.reject(Error("first")),
        b: () => {
          throw Error("second");
        },
      })(0),
    /second/
  );
});

test("pool retains the first pending result when the source shrinks", async () => {
  const items = [1, 2];
  same(
    await r.map.pool(2, async (value) => {
      items.length = 0;
      return value;
    })(items),
    [1]
  );
});

test("optimized collection paths retain keys, argument order and rejection behavior", async () => {
  const input = new Map([
    ["x", 1],
    ["y", 2],
  ]);
  same(
    await r.map.pool(2, async (v, k) => k + v)(input),
    new Map([
      ["x", "x1"],
      ["y", "y2"],
    ])
  );
  same(r.all(input)(0), input);
  same(await r.all({ a: async (a, b) => a + b, b: 2 })(1, 2), { a: 3, b: 2 });
  same(await r.all(source())(1), [1, 2, 3]);
  await assert.rejects(
    r.filterOut(async () => {
      throw Error("filter");
    })([0]),
    /filter/
  );
  await assert.rejects(
    r.groupBy(async () => {
      throw Error("group");
    })([1]),
    /group/
  );
  const stage = r.groupBy("key");
  same(stage([{ key: "one" }]), new Map([["one", [{ key: "one" }]]]));
  same(stage([]), new Map());
});

test("operators throw when built without a callback, not later when they run", () => {
  const builds = [
    () => r.map([1, 2], inc),
    () => r.map.series([1]),
    () => r.map.pool(2, [1]),
    () => r.map.call([1], {}),
    () => r.map.entries({}),
    () => r.filter([1]),
    () => r.filterOut("a"),
    () => r.forEach(1),
    () => r.forEach.series(null),
    () => r.flatMap([]),
    () => r.reduce([1], 0),
    () => r.scan([1], 0),
    () => r.find(true),
    () => r.findIndex(undefined),
    () => r.some([]),
    () => r.every({}),
  ];
  for (const build of builds) assert.throws(build, /Expected a function/);
  same(r.reduce((sum, n) => sum + n)([1, 2]), 3);
});

test("null and undefined pass through transforms and are empty for searches", async () => {
  for (const missing of [null, undefined]) {
    for (const stage of [
      r.map(inc),
      r.map.series(inc),
      r.map.pool(2, inc),
      r.filter(inc),
      r.filterOut(inc),
      r.forEach(inc),
      r.flatMap(inc),
      r.flatten,
      r.pluck("a"),
      r.scan(inc, 0),
    ])
      assert.equal(stage(missing), missing);
    assert.equal(r.some(inc)(missing), false);
    assert.equal(r.every(inc)(missing), true);
    assert.equal(r.find(inc)(missing), undefined);
    assert.equal(r.findIndex(inc)(missing), -1);
    assert.equal(r.reduce(inc, 0)(missing), 0);
    assert.equal(r.reduce(inc)(missing), undefined);
    assert.equal(r.reduceRight(inc, 0)(missing), 0);
    assert.equal(r.reduceRight(inc)(missing), undefined);
  }
});

test("scan returns the accumulator of each item", async () => {
  const add = (a, b) => a + b;
  same(r.scan(add, 0)([1, 2, 3]), [1, 3, 6]);
  same(r.scan(add, 10)([1, 2, 3]), [11, 13, 16]);
  same(r.scan(add)([1, 2, 3]), [1, 3, 6]);
  same(r.scan(assert.fail)([9]), [9]);
  same(r.scan(assert.fail, 0)([]), []);
  same(r.scan(assert.fail)([]), []);
  // An explicit seed, undefined and null included
  same(r.scan((acc, n) => acc ?? n, undefined)([1, 2]), [1, 1]);
  same(r.scan((acc, n) => acc ?? n, null)([1, 2]), [1, 1]);
  same(r.scan(add, (xs) => xs.length)([1, 2]), [3, 5]);
  // The arguments of reduce
  const xs = ["a", "b"];
  same(
    r.scan(
      (acc, value, key, source) => [acc, value, key, source === xs],
      0
    )(xs),
    [
      [0, "a", 0, true],
      [[0, "a", 0, true], "b", 1, true],
    ]
  );
  // An array for every collection
  same(r.scan(add, 0)(new Set([1, 2])), [1, 3]);
  same(r.scan((acc, v, k) => acc + k + v, "")({ a: 1, b: 2 }), ["a1", "a1b2"]);
  same(r.scan(add, 0)(new Map([["a", 1]])), [1]);
  same(await r.scan(add, 0)(source()), [1, 3, 6]);
  same(await r.scan(add)(source()), [1, 3, 6]);
  // One step after the other, from any promise on
  same(await r.scan(async (a, b) => a + b, 0)([1, 2, 3]), [1, 3, 6]);
  same(
    await r.scan(
      (a, b) => (b === 2 ? Promise.resolve(a + b) : a + b),
      0
    )([1, 2, 3]),
    [1, 3, 6]
  );
  same(await r.scan(add, async () => 10)([1, 2]), [11, 13]);
  same(await r.scan(add)([Promise.resolve(1), 2]), [1, 3]);
  await assert.rejects(
    r.scan(async () => {
      throw new Error("boom");
    }, 0)([1]),
    /boom/
  );
  // Each call has its own results
  const totals = r.scan(add, 0);
  totals([1]);
  same(totals([2]), [2]);
  assert.equal(r.scan(add, 0)(Array(100000).fill(1)).at(-1), 100000);
});

test("reduceRight folds right-to-left across arrays, collections, null seeds and async boundaries", async () => {
  const concat = (acc, v) => `${acc}${v}`;
  assert.equal(r.reduceRight(concat)([]), undefined);
  assert.equal(r.reduceRight(concat)([9]), 9);
  assert.equal(r.reduceRight(concat)(["a", "b", "c"]), "cba");
  assert.equal(r.reduceRight(concat, ">")(["a", "b", "c"]), ">cba");
  assert.equal(
    r.reduceRight(
      (acc, n) => (acc === null ? n : `${acc}-${n}`),
      null
    )([1, 2, 3]),
    "3-2-1"
  );
  assert.equal(r.reduceRight(assert.fail, null)([]), null);
  assert.equal(r.reduceRight(assert.fail, null)(null), null);
  assert.deepEqual(r.reduceRight((acc, n) => [acc, n], undefined)([1, 2]), [
    [undefined, 2],
    1,
  ]);
  assert.equal(
    r.reduceRight((acc, v, k) => `${acc},${k}:${v}`, undefined)({ a: 1 }),
    "undefined,a:1"
  );

  for (const boundary of [0, 1, 2, 3, 4]) {
    const indices = [];
    const result = r.reduceRight((acc, n, i, src) => {
      assert.equal(src.length, 5);
      indices.push(i);
      return i === boundary ? Promise.resolve(`${acc}${n}`) : `${acc}${n}`;
    }, "")(["a", "b", "c", "d", "e"]);
    assert.equal(await result, "edcba");
    same(indices, [4, 3, 2, 1, 0]);
  }

  assert.equal(
    await r.reduceRight(
      (acc, n, i) => (i === 1 ? Promise.resolve(acc + n) : acc + n),
      async () => 10
    )([1, 2, 3]),
    16
  );

  assert.equal(
    r.reduceRight(
      (out, v, k) => `${out}${k}:${v};`,
      ""
    )(
      new Map([
        ["a", 1],
        ["b", 2],
      ])
    ),
    "b:2;a:1;"
  );
  assert.equal(r.reduceRight(concat)(new Set(["x", "y", "z"])), "zyx");
  assert.equal(r.reduceRight(concat)("abc"), "cba");
  assert.equal(r.reduceRight(assert.fail)(new Set()), undefined);
  assert.equal(r.reduceRight(assert.fail, 0)(new Set()), 0);
  assert.equal(
    r.reduceRight((out, v, k) => `${out}${k}${v}`, "")({ a: 1, b: 2 }),
    "b2a1"
  );
  const stream = source();
  assert.equal(
    await r.reduceRight((acc, v, i, src) => {
      assert.equal(src, stream);
      return `${acc}${i}:${v};`;
    }, "")(stream),
    "2:3;1:2;0:1;"
  );
  assert.equal(await r.reduceRight((a, b) => a - b)(source()), 0);
  assert.equal(
    await r.reduceRight(
      (a, b) => a + b,
      async () => 10
    )(source()),
    16
  );
  assert.equal(
    await r.reduceRight(assert.fail)((async function* () {})()),
    undefined
  );
  assert.equal(
    await r.reduceRight(assert.fail, null)((async function* () {})()),
    null
  );
  let consumed = false;
  await assert.rejects(
    r.reduceRight(concat, async () => {
      throw new Error("seed failed");
    })(
      (async function* () {
        consumed = true;
        yield 1;
      })()
    ),
    /seed failed/
  );
  assert.equal(consumed, false);
  assert.throws(() => r.reduceRight(123), /Expected a function/);
});

test("empty synchronous inputs skip async callbacks and return immediately", () => {
  const unused = async () => assert.fail("unexpected call");
  assert.equal(r.count(unused)([]), 0);
  assert.equal(r.none(unused)([]), true);
  assert.equal(r.sumBy(unused)([]), 0);
  assert.equal(r.findLastIndex(unused)([]), -1);
  same(r.mapKeys(unused)({}), {});
  same(r.filterMap(unused)([]), []);
});

test("empty searches stay synchronous and pending keys suspend extrema", async () => {
  for (const select of [r.findLast, r.minBy, r.maxBy]) {
    assert.equal(select(async (value) => value)([]), undefined);
  }
  const rows = [{ price: Promise.resolve(2) }, { price: Promise.resolve(4) }];
  assert.equal(await r.maxBy("price")(rows), rows[1]);
  assert.equal(await r.minBy("price")(rows), rows[0]);
});
