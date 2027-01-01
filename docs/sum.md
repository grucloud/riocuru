# sum

[API index](../API.md) · Iterate · [Source](../lib/sum.js)

Pass `sum` directly to a pipeline to add numeric values. It replaces `reduce((total, value) => total + value, 0)`.

```js
import { pipe, pluck, sum } from "riocuru";

const invoice = [{ cents: 1200 }, { cents: 350 }];
pipe(invoice, pluck("cents"), sum);
// → 1550
```

An empty collection gives `0`. For objects and maps, `sum` adds the values. An async iterable produces a promise for the total. Convert numeric strings to numbers before summing them.

**Related ESLint rule** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
