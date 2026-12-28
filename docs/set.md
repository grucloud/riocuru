# set

[API index](../API.md) · Read and update · [Source](../lib/set.js)

Update one path without manually spreading each parent. A function value computes the replacement from the original input.

```js
import { pipe, set } from "riocuru";

pipe({ prefs: { lang: "en" } }, set("prefs.dark", true));
// → { prefs: { lang: "en", dark: true } }
```

**Related ESLint rules** · [`riocuru/prefer-set`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-set.md)
