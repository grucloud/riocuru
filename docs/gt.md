# gt

[API index](../API.md) · [Compare](../API.md#compare) · [Source](../lib/gt.js)

Express a strict lower bound in place of `row => row.score > 7`. With a single operand, `gt(7)` instead tests `7 > input`.

```js
import { get, gt, pipe } from "riocuru";

pipe({ score: 8 }, gt(get("score"), 7));
// → true
```

**Related ESLint rules** · [`riocuru/no-strict-equality`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-strict-equality.md)
