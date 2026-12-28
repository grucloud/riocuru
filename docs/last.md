# last

[API index](../API.md) · Search and group · [Source](../lib/last.js)

Select the final item in place of `items[items.length - 1]`. Empty or nullish input yields `undefined`.

```js
import { last, pipe } from "riocuru";

pipe(["a", "b"], last);
// → "b"
```

**Related ESLint rules** · [`riocuru/prefer-first-last`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-first-last.md)
