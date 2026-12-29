# compose

[API index](../API.md) · Compose and inspect · [Source](../lib/compose.js)

Combine functions from right to left. Replace a nested call such as `email => email.trim().toLowerCase()` with reusable stages. When composing transducers, the outer wrapper sees each item first.

```js
import { callProp, compose, pipe } from "riocuru";

const normalizeEmail = compose(callProp("toLowerCase"), callProp("trim"));
pipe("  Ana@Example.com ", normalizeEmail);
// → "ana@example.com"
```

**Related ESLint rules** · [`riocuru/no-compose-data`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-compose-data.md) · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md)
