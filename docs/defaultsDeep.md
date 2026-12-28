# defaultsDeep

[API index](../API.md) · Read and update · [Source](../lib/defaultsDeep.js)

Fill missing or null configuration values recursively in place of nested fallback expressions. Existing `false`, `0` and empty strings survive. Arrays merge by position.

```js
import { defaultsDeep, pipe } from "riocuru";

pipe({ ui: { dark: false } }, defaultsDeep({ ui: { dark: true, scale: 1 } }));
// → { ui: { dark: false, scale: 1 } }
```

**Related ESLint rules** · [`riocuru/no-empty-defaults-deep`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-empty-defaults-deep.md)
