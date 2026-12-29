import assert from "node:assert/strict";
import test from "node:test";
import { pick, pipe } from "riocuru";

test("pick merges fields by array position and skips undefined fields", () => {
  const users = Object.freeze([
    Object.freeze({ id: 0, name: "Ada", secret: true }),
    { id: 2, name: undefined },
    { name: "Max" },
    {},
  ]);
  const select = pick("users[].id", "users[].name", "active");
  assert.deepEqual(pipe({ users, active: false }, select), {
    users: [{ id: 0, name: "Ada" }, { id: 2 }, { name: "Max" }, {}],
    active: false,
  });
  assert.deepEqual(select({ users: [] }), { users: [] });
  assert.deepEqual(select({ users: null }), {});
  assert.deepEqual(select(undefined), {});
  assert.deepEqual(pick()({ id: 1 }), {});
});

test("nested wildcards merge sibling branches and preserve sparse arrays", () => {
  const input = {
    groups: [
      { users: [{ profile: { id: 1, name: "Ada", token: 2 } }, , null] },
      {},
    ],
  };
  const select = pick([
    "groups[].users[].profile.id",
    "groups[].users[].profile.name",
  ]);
  assert.deepEqual(select(input), {
    groups: [{ users: [{ profile: { id: 1, name: "Ada" } }, , {}] }, {}],
  });
  assert.deepEqual(pick("[][].id")([[{ id: 1, token: 2 }]]), [[{ id: 1 }]]);
});

test("segment paths keep literal dots and accept array traversal", () => {
  const input = { records: [{ "app.id": 1, app: { id: 2 } }] };
  assert.deepEqual(pick([["records[]", "app.id"]])(input), {
    records: [{ "app.id": 1 }],
  });
  assert.deepEqual(pick("records[]")(input), input);
});

test("overlapping paths never write into a previously selected source array", () => {
  const users = Object.freeze([Object.freeze({ id: 1, name: "Ada" })]);
  assert.deepEqual(pick("users", "users[].id")({ users }), { users });
  assert.deepEqual(pick("users[].id", "users[0].name")({ users }), { users });
});

test("pick checks unsafe keys throughout wildcard paths", () => {
  assert.throws(() => pick("users[].constructor")({ users: [{}] }), /Unsafe/);
  assert.throws(() => pick("constructor[].id")({ constructor: [] }), /Unsafe/);
});
