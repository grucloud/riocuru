# isPlainObject

[API index](../API.md) · Inspect collections · [Source](../lib/isPlainObject.js)

Restrict a transformation to ordinary records or objects with a null prototype. Replace a manual prototype check when arrays, dates and class instances should be excluded.

```js
import { isPlainObject, pipe } from "riocuru";

const payload = '{"theme":"dark"}';
pipe(payload, JSON.parse, isPlainObject);
// → true
```

**Related ESLint rules** · [`riocuru/no-typeof`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-typeof.md)
