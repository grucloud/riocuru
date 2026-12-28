# values

[API index](../API.md) · Read and update · [Source](../lib/values.js)

Collect values without manually indexing each key. Replace `Object.values(record)` or spreading a map’s value iterator.

```js
import { pipe, values } from "riocuru";

pipe(
  new Map([
    ["a", 4],
    ["b", 9],
  ]),
  values
);
// → [4, 9]
```

**Related ESLint rules** · [`riocuru/prefer-keys-values`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-keys-values.md)
