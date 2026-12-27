import test from "node:test";
import assert from "node:assert/strict";
import { get, memoize, pipe } from "riocuru";

test("uses the first argument as the key and keeps a cache per function", () => {
  const wrap = memoize();
  const build = wrap((key, label) => ({ key, label }));
  const other = wrap((key) => ({ key }));
  const key = {};
  const first = build(key, "first");
  assert.equal(build(key, "second"), first);
  assert.equal(first.label, "first");
  assert.notEqual(build({}, "first"), first);
  assert.equal(other.cache.size, 0);
  assert.equal(build.cache.get(key), first);
  assert.equal(build.cache.delete(key), true);
  assert.notEqual(build(key, "third"), first);
  build.cache.clear();
  assert.equal(build.cache.size, 0);
});

test("caches zero-argument calls and falsy results including undefined", () => {
  for (const value of [false, 0, "", null, undefined, NaN]) {
    let calls = 0;
    const read = memoize({})(() => {
      calls++;
      return value;
    });
    assert.equal(read(), value);
    assert.equal(read(), value);
    assert.equal(calls, 1);
    assert(read.cache.has(undefined));
  }
});

test("passes the receiver and all arguments to the resolver and function", () => {
  const calls = [];
  const options = {
    resolver(id, lang) {
      return [this.tenant, id, lang].join("/");
    },
  };
  const read = memoize(options)(function (id, lang) {
    calls.push([this.tenant, id, lang]);
    return this.tenant;
  });
  const a = { tenant: "a", read };
  const b = { tenant: "b", read };
  assert.equal(a.read(2, "fr"), "a");
  assert.equal(a.read(2, "fr"), "a");
  assert.equal(b.read(2, "fr"), "b");
  assert.equal(a.read(2, "en"), "a");
  assert.deepEqual(calls, [
    ["a", 2, "fr"],
    ["b", 2, "fr"],
    ["a", 2, "en"],
  ]);
  assert.equal(read.cache.get("b/2/fr"), "b");
});

test("a pipeline shares pending and fulfilled promises by resolved key", async () => {
  let calls = 0;
  const read = memoize({ resolver: get("id") })(async ({ id }) => {
    calls++;
    return id * 2;
  });
  const first = pipe({ id: 3 }, read);
  assert.equal(read({ id: 3 }), first);
  assert.equal(read.cache.get(3), first);
  assert.equal(await first, 6);
  assert.equal(read({ id: 3 }), first);
  assert.equal(calls, 1);
});

test("a rejection evicts the failed call and allows a retry", async () => {
  let calls = 0;
  const load = memoize()(async () => {
    if (++calls === 1) throw new Error("offline");
    return "online";
  });
  const failed = load();
  assert.equal(load(), failed);
  await assert.rejects(failed, /offline/);
  assert.equal(load.cache.size, 0);
  assert.equal(await load(), "online");
});

test("a stale rejection cannot delete a replacement", async () => {
  const load = memoize()((id, value) => value);
  const failed = load(1, Promise.reject(new Error("old")));
  load.cache.delete(1);
  const current = load(1, Promise.resolve("new"));
  await assert.rejects(failed, /old/);
  assert.equal(load(1), current);
  assert.equal(await current, "new");
});

test("validates callbacks and leaves synchronous failures uncached", () => {
  assert.throws(() => memoize({ resolver: null }), TypeError);
  assert.throws(() => memoize()(null), TypeError);
  const fail = () => {
    throw new Error("invalid");
  };
  const read = memoize()(fail);
  assert.throws(read, /invalid/);
  assert.equal(read.cache.size, 0);
  const badKey = memoize({ resolver: fail })(assert.fail);
  assert.throws(badKey, /invalid/);
  assert.equal(badKey.cache.size, 0);
});
