import assert from "node:assert/strict";
import test from "node:test";
import { omit, pipe } from "riocuru";

test("omit applies multiple paths to each array item without mutating the source", () => {
  const user = Object.freeze({ name: "Ada", password: "secret", token: 1 });
  const input = Object.freeze({
    users: Object.freeze([user, { password: "x" }]),
    id: 1,
  });
  const clean = omit(["users[].password", "users[].token", "id"]);
  assert.deepEqual(pipe(input, clean), { users: [{ name: "Ada" }, {}] });
  assert.deepEqual(clean({ users: [] }), { users: [] });
  assert.deepEqual(clean({}), {});
});

test("omit combines nested wildcards with indexed paths", () => {
  const groups = [
    {
      users: [
        { id: 1, token: 2 },
        { id: 3, token: 4 },
      ],
    },
    { users: [{ token: 5 }] },
  ];
  assert.deepEqual(
    omit("groups[].users[].token", "groups[0].users[1].id")({ groups }),
    {
      groups: [{ users: [{ id: 1 }, {}] }, { users: [{}] }],
    }
  );
  assert.deepEqual(omit("[][].token")([[{ token: 1 }]]), [[{}]]);
});

test("omit keeps holes, nulls, scalars and non-array branches intact", () => {
  const clean = omit("users[].id");
  assert.deepEqual(clean({ users: [null, , 5, { id: 0 }] }), {
    users: [null, , 5, {}],
  });
  const users = { id: 1 };
  assert.equal(clean({ users }).users, users);
  assert.deepEqual(omit("users[]")({ users: [] }), {});
});

test("segment paths support array traversal and literal dotted fields", () => {
  const symbol = Symbol("record");
  const input = { [symbol]: { users: [{ "app.id": 1, app: { id: 2 } }] } };
  assert.deepEqual(omit([[symbol, "users[]", "app.id"]])(input), {
    [symbol]: { users: [{ app: { id: 2 } }] },
  });
  assert.deepEqual(omit([["users", 0, "id"]])({ users: [{ id: 1 }] }), {
    users: [{}],
  });
  assert.deepEqual(omit(symbol)(input), {});
});

test("wildcard traversal keeps the existing unsafe path checks", () => {
  assert.throws(
    () => omit("users[].__proto__.x")({ users: [{}] }),
    /Unsafe path/
  );
});
