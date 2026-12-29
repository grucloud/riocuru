# filterOut.deep

[API index](../API.md) · Iterate · [Source](../lib/filterOutDeep.js)

Use `filterOut.deep(test)` to remove matching leaf properties throughout a nested object. It replaces a recursive walk that deletes fields by hand.

```js
import { filterOut, isEmpty, pipe } from "riocuru";

const user = { name: "Alice", address: { city: null, country: "FR" } };
pipe(user, filterOut.deep(isEmpty));
// → { name: "Alice", address: { country: "FR" } }
```

The predicate receives `(value, key, parent)` for each own enumerable string-keyed leaf in a plain object. A truthy result removes the property. The parent is the original object. Dates and class instances count as leaves.

```js
const response = { items: [{ id: 1, __version: 3 }, { __version: 1 }] };
pipe(
  response,
  filterOut.deep((value, key) => key.startsWith("__"))
);
// → { items: [{ id: 1 }, {}] }
```

The stage copies plain objects and arrays, preserving shared references, cycles and empty containers. Array positions, holes and scalar elements stay intact. Use [`filterOut`](filterOut.md) to remove array elements.

Tests run concurrently. If any test returns a promise, the stage returns a promise and preserves key order. With no promises, including when there are no leaves, the result is synchronous.

See [`filter.deep`](filter.deep.md) to keep matches.

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
