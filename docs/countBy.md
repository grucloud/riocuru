# countBy

[API index](../API.md) · Search and group · [Source](../lib/countBy.js)

Count occurrences per key without building arrays for each group or updating counters in a loop. The result is a `Map` so numeric and string keys stay distinct.

```js
import { countBy, pipe } from "riocuru";

const tickets = [{ status: "open" }, { status: "closed" }, { status: "open" }];
pipe(tickets, countBy("status"));
// → new Map([["open", 2], ["closed", 1]])
```

**Related ESLint rules** · [`riocuru/no-mutable-binding`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-mutable-binding.md)
