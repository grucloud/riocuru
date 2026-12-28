# objOf

[API index](../API.md) · Construct data · [Source](../lib/objOf.js)

Wrap a result under one key when a caller expects an object. Replace `id => ({ id })` and avoid copying unrelated fields.

```js
import { objOf, pipe } from "riocuru";

pipe(7, objOf("id"));
// → { id: 7 }
```

**Related ESLint rules** · [`riocuru/prefer-obj-of`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-obj-of.md)
