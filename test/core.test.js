import test from "node:test";
import assert from "node:assert/strict";
import * as r from "riocuru";

const inc = (x) => x + 1,
  double = async (x) => x * 2;
test("variadic order, multiple inputs and async boundaries", async () => {
  assert.equal(r.pipe(2, inc, inc), 4);
  assert.equal(r.pipe((a, b) => a + b, inc)(2, 3), 6);
  assert.equal(await r.pipe(Promise.resolve(2), inc, double, inc), 7);
  assert.equal(await r.compose(inc, double)(4), 9);
  assert.throws(() => r.compose([inc]));
  assert.throws(() => r.pipe(1, [inc]));
  assert.throws(() => r.pipe([inc]));
  assert.equal(r.noop(), undefined);
});
test("effects, conditions and short circuit", async () => {
  const log = [];
  const record = async (x) => {
    log.push(x);
  };
  assert.equal(
    await r.pipe(
      1,
      r.tap(record),
      r.tap.if(r.gt(r.identity, 0), record),
      r.unless(r.eq(1), inc)
    ),
    1
  );
  assert.deepEqual(log, [1, 1]);
  assert.equal(await r.when(async () => true, double)(2), 4);
  assert.equal(r.unless(Boolean, inc)(0), 1);
  const branch = r.switchCase(
    r.lt(r.identity, 0),
    String,
    async (x) => x === 0,
    inc,
    double
  );
  assert.equal(branch(-1), "-1");
  assert.equal(await branch(0), 1);
  assert.equal(await branch(2), 4);
  assert.throws(() => r.switchCase(inc, inc));
  assert.throws(() => r.switchCase([inc]));
  assert.equal(await r.and([true, async () => false, assert.fail])(1), false);
  assert.equal(r.and([true])(1), true);
  assert.equal(r.or([false, true, assert.fail])(1), true);
  assert.equal(r.or([])(1), false);
});
test("comparisons, trace and constructors", async (t) => {
  assert.equal(
    r.eq(r.callProp("get", "x"), "1")(new URLSearchParams("x=1")),
    true
  );
  assert.equal(await r.gte(double, inc)(2, 3), true);
  assert.equal(r.lte(2, inc)(1), true);
  assert.equal(r.objOf("name")("John").name, "John");
  assert.equal(await r.applyTo(2)(double), 4);
  const log = t.mock.method(console, "log", () => {});
  assert.equal(r.trace(2), 2);
  assert.equal(await r.trace(double)(2), 4);
  assert.deepEqual(
    log.mock.calls.map((c) => c.arguments),
    [[2], [4]]
  );
});
test("recover only errors from the protected stage", async () => {
  const fail = () => {
    throw Error("oops");
  };
  const recover = (err, x) => err.message + x;
  assert.equal(r.tryCatch(fail, recover)(3), "oops3");
  assert.equal(await r.tryCatch(async () => fail(), recover)(4), "oops4");
  assert.equal(r.tryCatch(inc, fail)(1), 2);
  assert.throws(() => r.tryCatch(fail, fail)(1), /oops/);
});

test("binary comparators, literal cases and configured left operand", async () => {
  assert.equal(r.gt(4)(2), true);
  assert.equal(r.lt(r.get("v"), r.get("v"))({ v: 1 }, { v: 2 }), true);
  assert.equal(r.switchCase(true, 1, 0)("ignored"), 1);
  assert.equal(r.switchCase(false, 1, 0)(null), 0);
  assert.equal(
    await r.switchCase(async (x) => x > 0, "positive", "other")(1),
    "positive"
  );
  assert.equal(await r.eq(Promise.resolve(2))(2), true);
});
