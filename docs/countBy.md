# countBy

[API index](../API.md) · Search and group · [Source](../lib/countBy.js)

Count occurrences per key without building arrays for each group or updating counters in a loop. The result is a `Map` so numeric and string keys stay distinct.

```js
import { countBy, identity, pipe } from "riocuru";

pipe(["a", "b", "a"], countBy(identity));
// → new Map([["a", 2], ["b", 1]])
```

**Related ESLint rules** · [`riocuru/no-mutable-binding`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-mutable-binding.md)
