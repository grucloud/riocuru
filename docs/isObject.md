# isObject

[API index](../API.md) · Inspect collections · [Source](../lib/isObject.js)

Check for a non-null object or function in place of combining type and null checks. Arrays and functions pass. Use `isPlainObject` for records.

```js
import { isObject, pipe } from "riocuru";

pipe(null, isObject);
// → false
```

**Related ESLint rules** · [`riocuru/no-typeof`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-typeof.md)
