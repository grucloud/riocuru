# omit

[API index](../API.md) · Read and update · [Source](../lib/omit.js)

Remove named paths from a copy. Replace destructuring with a rest binding or deleting fields on a copied object.

```js
import { omit, pipe } from "riocuru";

const order = { id: 42, status: "paid", internalNotes: "Call before delivery" };
pipe(order, omit("internalNotes"));
// → { id: 42, status: "paid" }
```

## Remove a field from every array element

Use `[]` before a child field to apply the rest of the path to each element. This replaces a `map` that omits the same field from every record.

```js
import { omit, pipe } from "riocuru";

const team = {
  users: [
    { name: "Alice", password: "secret" },
    { name: "Bob", password: "secret" },
  ],
};
pipe(team, omit("users[].password"));
// → { users: [{ name: "Alice" }, { name: "Bob" }] }
```

Use `users[0].password` for just the first user. Use `users` to drop the whole field. A trailing `users[]` also drops the field. A wildcard followed by a child path skips missing or non-array values. Array order, holes and null elements are preserved.

## Nested arrays and multiple paths

Repeat `[]` at each array level. For a root array, start the path with `[]`.

```js
const groups = [{ users: [{ id: 1, token: "private" }] }];
pipe({ groups, debug: true }, omit("groups[].users[].token", "debug"));
// → { groups: [{ users: [{ id: 1 }] }] }
```

An array of paths also works. To address a literal key containing dots, pass its path as an array of segments inside the list.

```js
const records = [{ "app.id": 1, name: "Mail" }];
pipe({ records }, omit([["records[]", "app.id"]]));
// → { records: [{ name: "Mail" }] }
```

**Related ESLint rules** · [`riocuru/no-manual-omit`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-manual-omit.md)
