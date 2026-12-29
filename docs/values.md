# values

[API index](../API.md) · Read and update · [Source](../lib/values.js)

Collect values without manually indexing each key. Replace `Object.values(record)` or spreading a map’s value iterator.

```js
import { pipe, values } from "riocuru";

const scores = new Map([
  ["Ana", 87],
  ["Bo", 92],
]);
pipe(scores, values);
// → [87, 92]
```

Use [`values.deep`](values.deep.md) to collect leaves from nested records.

**Related ESLint rules** · [`riocuru/prefer-keys-values`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-keys-values.md)
