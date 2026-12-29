# sortKeys

[API index](../API.md) · Read and update · [Source](../lib/sortKeys.js)

Use `sortKeys` to put a plain object's fields in alphabetical order before displaying or serializing it. It replaces sorting `Object.entries` and rebuilding the object with `Object.fromEntries`.

```js
import { pipe, sortKeys } from "riocuru";

const user = { name: "Ada", email: "ada@example.com", active: true };
pipe(user, sortKeys);
// → { active: true, email: "ada@example.com", name: "Ada" }
```

The result is a shallow copy. Nested values keep their original references and key order. Arrays and other non-plain inputs pass through unchanged. For nested records, use [`sortKeys.deep()`](sortKeys.deep.md).

## Custom order

`sortKeys.with(compare)` accepts a synchronous comparator that receives two key names. Return a negative number to put the first key earlier, a positive number to put it later, or zero to preserve their relative order.

```js
pipe(
  user,
  sortKeys.with((left, right) => right.localeCompare(left))
);
// → { name: "Ada", email: "ada@example.com", active: true }
```

The default comparator uses `localeCompare` with the runtime's locale. Only own enumerable properties are copied. JavaScript always lists array-index keys in ascending numeric order. Enumerable symbols follow the string keys in their original order.

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
