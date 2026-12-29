# values.deep

[API index](../API.md) · Read and update · [Source](../lib/valuesDeep.js)

Use `values.deep()` to collect all leaf values in one array. It replaces a recursive loop that gathers values from nested records and arrays.

```js
import { pipe, values } from "riocuru";

const scores = { morning: { quiz: 8, homework: 9 }, afternoon: [10, 8] };
pipe(scores, values.deep());
// → [8, 9, 10, 8]
```

The stage visits own enumerable string keys in depth-first order. It keeps duplicates, `null` and `undefined`. Array holes and empty containers contribute nothing. A shared record contributes once per path. Cycles are skipped.

Only plain objects and arrays are traversed. Dates, Maps and other class instances are returned as individual values. A single leaf input produces a one-element array.

Use [`values`](values.md) for one level or [`pluck.deep`](pluck.deep.md) to select leaves by field name.

**Related ESLint rules** · [`riocuru/prefer-keys-values`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-keys-values.md)
