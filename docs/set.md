# set

[API index](../API.md) · Read and update · [Source](../lib/set.js)

Update one path without manually spreading each parent. A function value computes the replacement from the original input.

```js
import { pipe, set } from "riocuru";

const settings = { alerts: { sms: false, email: true } };
pipe(settings, set("alerts.sms", true));
// → { alerts: { sms: true, email: true } }
```

**Related ESLint rules** · [`riocuru/prefer-set`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-set.md)
