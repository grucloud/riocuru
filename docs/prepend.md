# prepend

[API index](../API.md) · Combine · [Source](../lib/prepend.js)

Place a fixed prefix before incoming text in place of a template wrapper. On arrays, prepend an item or concatenate a leading array without mutating the input.

```js
import { pipe, prepend } from "riocuru";

pipe([1, 2], prepend(0));
// → [0, 1, 2]
```

**Related ESLint rules** · [`riocuru/no-template-prepend-append`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-template-prepend-append.md)
