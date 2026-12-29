# defaultsDeep

[API index](../API.md) · Read and update · [Source](../lib/defaultsDeep.js)

Fill missing or null configuration values recursively in place of nested fallback expressions. Existing `false`, `0` and empty strings survive. Arrays merge by position.

```js
import { defaultsDeep, pipe } from "riocuru";

const settings = { alerts: { email: false } };
pipe(settings, defaultsDeep({ alerts: { email: true, sms: false } }));
// → { alerts: { email: false, sms: false } }
```

**Related ESLint rules** · [`riocuru/no-empty-defaults-deep`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-empty-defaults-deep.md)
