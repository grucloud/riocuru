# first

[API index](../API.md) · Search and group · [Source](../lib/first.js)

Select the first item in place of `items[0]`. Empty or nullish input yields `undefined`.

```js
import { first, pipe } from "riocuru";

pipe(["a", "b"], first);
// → "a"
```

**Related ESLint rules** · [`riocuru/prefer-first-last`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-first-last.md)
