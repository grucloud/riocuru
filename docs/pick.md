# pick

[API index](../API.md) · Read and update · [Source](../lib/pick.js)

Build a smaller record from selected paths. Replace destructuring followed by reconstruction, for example when preparing a public response. Missing fields are skipped.

```js
import { pick, pipe } from "riocuru";

const user = { id: 42, name: "Ana", email: "ana@example.com" };
pipe(user, pick("id", "name"));
// → { id: 42, name: "Ana" }
```

## Select fields from every array element

Use `[]` before a child field to select it from every array element. This replaces a `map` that builds a smaller object for each item. Paths into the same array merge by position.

```js
const team = {
  users: [
    { id: 1, name: "Ada", password: "secret" },
    { id: 2, name: "Ben", password: "secret" },
  ],
};
pipe(team, pick("users[].id", "users[].name"));
// → { users: [{ id: 1, name: "Ada" }, { id: 2, name: "Ben" }] }
```

Array order, holes and empty arrays are preserved. An element with no selected fields produces `{}`. A missing or non-array field contributes nothing to a wildcard selection. Use `pick("users")` to keep the entire array. A trailing `users[]` also selects the whole field.

## Nested arrays and literal keys

Repeat `[]` at each array level. Start with `[]` when the input itself is an array. Paths can also be supplied as a list.

```js
const groups = [{ users: [{ id: 1, name: "Ada" }] }];
pipe(groups, pick(["[].users[].name"]));
// → [{ users: [{ name: "Ada" }] }]
```

To select a key containing a literal dot, put an array of path segments inside the list.

```js
const records = [{ "app.id": 1, name: "Mail" }];
pipe({ records }, pick([["records[]", "app.id"]]));
// → { records: [{ "app.id": 1 }] }
```

With no paths or an undefined input, `pick` returns `{}`. To remove selected fields and keep the rest, use [`omit`](omit.md).

**Related ESLint rules** · [`riocuru/no-manual-pick`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-manual-pick.md)
