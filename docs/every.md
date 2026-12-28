# every

[API index](../API.md) · Search and group · [Source](../lib/every.js)

Check a condition for all items. Replace a loop that returns false on the first violation. An empty input passes.

```js
import { every, pipe } from "riocuru";

const positive = (n) => n > 0;

pipe([3, 0, 2], every(positive));
// → false
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
