# maxBy

[API index](../API.md) · Search and group · [Source](../lib/maxBy.js)

Select the record with the largest key in place of tracking a maximum and its record separately. The first maximum wins. Empty input yields `undefined`.

```js
import { maxBy, pipe } from "riocuru";

pipe([{ score: 7 }, { score: 4 }], maxBy("score"));
// → { score: 7 }
```

**Related ESLint rules** · [`riocuru/no-mutable-binding`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-mutable-binding.md)
