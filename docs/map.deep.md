# map.deep

[API index](../API.md) · Iterate · [Source](../lib/mapDeep.js)

Use `map.deep(fn)` to transform leaf values throughout a nested record while keeping the field names. It replaces a recursive walk through objects and arrays.

```js
import { isString, map, pipe, trim, when } from "riocuru";

const user = { name: " Ada ", address: { city: " Paris " }, active: true };
pipe(user, map.deep(when(isString, trim)));
// → { name: "Ada", address: { city: "Paris" }, active: true }
```

## Transform a field by name

The callback receives `(value, key, parent)` for each own enumerable string-keyed leaf property of a plain object. The parent is the original object. Return the replacement value. Returning `undefined` keeps the key. Use [`filterOut.deep`](filterOut.deep.md) to remove fields.

```js
const team = { users: [{ name: "Ada", password: "secret" }] };
pipe(
  team,
  map.deep((value, key) => (key === "password" ? "***" : value))
);
// → { users: [{ name: "Ada", password: "***" }] }
```

The stage copies plain objects and arrays, preserving cycles and shared references. It visits a shared object once. It treats Dates and class instances as leaves and uses returned objects as-is.

Array positions, holes and scalar elements stay intact. Use [`map`](map.md) to transform array elements directly. A scalar input passes through unchanged.

## Async callbacks

Callbacks start concurrently. If any callback returns a promise, the stage returns a promise and preserves key order. Otherwise the result is synchronous, including when there are no leaves.

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md) · [`riocuru/no-multi-arg-callback`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-multi-arg-callback.md)
