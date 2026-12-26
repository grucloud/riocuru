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
  assert.equal(r.when(() => false, r.pipe(inc, undefined))(1), 1);
  assert.equal(
    r.switchCase(() => false, r.pipe(inc, undefined), r.identity)(1),
    1
  );
  assert.throws(() => r.pipe(inc, undefined)(1), /Expected variadic stages/);
  assert.throws(() => r.pipe(double, undefined)(1), /Expected variadic stages/);
  assert.equal(r.noop(), undefined);
  await assert.rejects(r.reject(new Error("boom")), /boom/);
  await assert.rejects(
    r.pipe("boom", (msg) => new Error(msg), r.reject),
    /boom/
  );
  assert.equal(
    await r.tryCatch(r.reject, (err) => err.message)(new Error("caught")),
    "caught"
  );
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
  assert.equal(await r.and(true, async () => false, assert.fail)(1), false);
  assert.equal(r.and(true)(1), true);
  assert.equal(r.or(false, true, assert.fail)(1), true);
  assert.equal(r.or()(1), false);
  assert.equal(r.not(r.identity)(0), true);
  assert.equal(await r.not(async () => true)(), false);
  assert.equal(r.not(true)(), false);
  assert.equal(r.not(0)(), true);
  assert.equal(r.pipe(1, r.not(false)), true);
});
test("comparisons, trace and constructors", async (t) => {
  assert.equal(
    r.eq(r.callProp("get", "x"), "1")(new URLSearchParams("x=1")),
    true
  );
  assert.equal(await r.gte(double, inc)(2, 9), true);
  assert.equal(r.lte(2, inc)(1), true);
  assert.equal(r.objOf("name")("John").name, "John");
  assert.equal(await r.applyTo(2)(double), 4);
  assert.equal(
    r.applyTo()((x = 5) => x),
    5
  );
  assert.equal(
    r.when(r.isFunction, r.applyTo())(() => 3),
    3
  );
  assert.equal(r.when(r.isFunction, r.applyTo())(7), 7);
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
  assert.equal(r.lt(r.get("v"), r.get("w"))({ v: 1, w: 2 }, { w: 0 }), true);
  assert.equal(r.switchCase(true, 1, 0)("ignored"), 1);
  assert.equal(r.switchCase(false, 1, 0)(null), 0);
  assert.equal(
    await r.switchCase(async (x) => x > 0, "positive", "other")(1),
    "positive"
  );
  assert.equal(await r.eq(Promise.resolve(2))(2), true);
});
test("tap preserves the first argument for sync and async effects", async () => {
  const observed = [];
  assert.equal(r.tap((...args) => observed.push(args))(1, 2), 1);
  assert.equal(await r.tap(async (...args) => observed.push(args))(3, 4), 3);
  assert.deepEqual(observed, [
    [1, 2],
    [3, 4],
  ]);
});
test("when and unless preserve multiple arguments and async passthrough", async () => {
  assert.equal(await r.unless(async () => true, assert.fail)(1), 1);
  assert.equal(
    await r.unless(
      async () => false,
      (a, b) => a + b
    )(1, 2),
    3
  );
  assert.equal(r.when(Boolean, (a, b) => a + b)(1, 2), 3);
});
test("conditional stages bypass multiple arguments", () =>
  assert.equal(r.when(() => false, assert.fail)(1, 2), 1));

test("when and unless return non-function branches as values", async () => {
  assert.equal(r.when(Boolean, "yes")(1), "yes");
  assert.equal(r.when(Boolean, "yes")(0), 0);
  assert.equal(r.unless(Boolean, "")(undefined), "");
  assert.equal(r.unless(Boolean, "")("hi"), "hi");
  assert.equal(r.when(Boolean, undefined)("hi"), undefined);
  assert.equal(await r.when(async () => true, "async-yes")(1), "async-yes");
  assert.equal(await r.unless(async () => false, "async-no")(1), "async-no");
});

test("logical stages resume after promises and tolerate long lists", async () => {
  assert.equal(
    await r.or(
      async () => false,
      () => true
    )(0),
    true
  );
  assert.equal(r.and(...Array(20000).fill(true))(0), true);
  assert.equal(r.switchCase(...Array(10000).fill([false, 0]).flat(), 1)(0), 1);
});
test("async comparison also resolves the right side", async () =>
  assert.equal(await r.eq(2, async (x) => x)(2), true));

test("optimized stage calls preserve zero and multiple arguments", async () => {
  const count = (...args) => args.length;
  assert.equal(r.tryCatch(count, assert.fail)(), 0);
  assert.equal(r.tryCatch(count, assert.fail)(1, 2), 2);
  assert.equal(r.eq(count, 0)(), true);
  assert.equal(r.switchCase(count, count, -1)(1, 2), 2);
  assert.equal(await r.and(async () => true, count)(2, 3), true);
  assert.equal(await r.when(async () => false, assert.fail)(1, 2), 1);
  assert.equal(r.unless(Boolean, assert.fail)(1, 2), 1);
  const recover = (err, a, b) => err.message + a + b;
  assert.equal(
    await r.tryCatch(async () => {
      throw Error("bad");
    }, recover)(1, 2),
    "bad12"
  );
});

test("finally receives original arguments exactly once and preserves the result", () => {
  const calls = [];
  const sum = r.tryCatch(
    (a, b) => a + b,
    assert.fail,
    (...args) => calls.push(args)
  );
  assert.equal(sum(2, 3), 5);
  assert.deepEqual(calls, [[2, 3]]);
  const fail = () => {
    throw Error("attempt");
  };
  assert.equal(
    r.tryCatch(
      fail,
      () => 42,
      () => 99
    )(),
    42
  );
  assert.throws(
    r.tryCatch(fail, undefined, () => calls.push("cleanup")),
    /attempt/
  );
  assert.equal(calls.length, 2);
});

test("finally waits for async recovery and cleanup before the next stage", async () => {
  const steps = [];
  const run = r.tryCatch(
    async () => {
      throw Error("attempt");
    },
    async (error, x) => {
      await 0;
      steps.push(error.message);
      return x + 1;
    },
    async (x) => {
      await 0;
      steps.push(x);
    }
  );
  assert.equal(
    await r.pipe(
      2,
      run,
      r.tap((n) => steps.push(n))
    ),
    3
  );
  assert.deepEqual(steps, ["attempt", 2, 3]);
  assert.equal(await r.tryCatch(inc, assert.fail, async () => 99)(2), 3);
  assert.equal(await r.tryCatch(double, undefined, () => 99)(2), 4);
});

test("finally preserves failure after recovery throws or rejects", async () => {
  const calls = [];
  const cleanup = async (x) => {
    await 0;
    calls.push(x);
  };
  const fail = () => {
    throw Error("failed");
  };
  await assert.rejects(r.tryCatch(fail, fail, cleanup)(1), /failed/);
  await assert.rejects(
    r.tryCatch(
      fail,
      async () => {
        throw Error("recovery");
      },
      cleanup
    )(2),
    /recovery/
  );
  await assert.rejects(
    r.tryCatch(async () => fail(), undefined, cleanup)(3),
    /failed/
  );
  assert.deepEqual(calls, [1, 2, 3]);
});

test("cleanup errors take precedence without re-entering recovery", async () => {
  const fail = () => {
    throw Error("cleanup");
  };
  assert.throws(() => r.tryCatch(inc, assert.fail, fail)(1), /cleanup/);
  await assert.rejects(
    r.tryCatch(double, assert.fail, async () => fail())(2),
    /cleanup/
  );
  await assert.rejects(
    r.tryCatch(
      () => {
        throw Error("original");
      },
      undefined,
      async () => fail()
    )(),
    /cleanup/
  );
});

test("and and or take their tests as arguments, not in an array", () => {
  const yes = () => true;
  const no = () => false;
  assert.throws(() => r.and([yes, no]), /Expected variadic tests/);
  assert.throws(() => r.or([no, yes]), /Expected variadic tests/);
  assert.equal(r.and(yes, no)(1), false);
  assert.equal(r.or(no, yes)(1), true);
});
