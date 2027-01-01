# isPlainObject

[API index](../API.md) · Inspect collections · [Source](../lib/isPlainObject.js)

Restrict a transformation to ordinary records or objects with a null prototype. Replace a manual prototype check when arrays, dates and class instances should be excluded.

```js
import { isPlainObject, pipe } from "riocuru";

const payload = '{"theme":"dark"}';
pipe(payload, JSON.parse, isPlainObject);
// → true
```

In TypeScript, the predicate narrows an unknown value to `Record<string, unknown>`. Check each field before using it as a specific type.

**Related ESLint rules** · [`riocuru/no-typeof`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-typeof.md)
