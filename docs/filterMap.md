# filterMap

[API index](../API.md) · Iterate · [Source](../lib/filterMap.js)

Use `filterMap(fn)` to transform each item and keep truthy results in input order. It replaces `map(fn), filter(Boolean)` and avoids an intermediate array for synchronous array inputs.

```js
import { filterMap, pipe, split, trim } from "riocuru";

pipe("admin, , editor, ", split(","), filterMap(trim));
// → ["admin", "editor"]
```

The mapper receives the value, key or index, and source. Promise results are resolved before filtering. With [lazy](lazy.md) or [lazyAsync](lazyAsync.md), mapping and filtering happen on demand.

Falsy results include `0`, `false`, `""`, `NaN`, `null` and `undefined`. If zero or false is useful, use [map](map.md) followed by `filterOut(isNil)` instead.

**Related ESLint rule** · [`riocuru/no-method-chain`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-chain.md)
