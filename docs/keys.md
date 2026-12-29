# keys

[API index](../API.md) · Read and update · [Source](../lib/keys.js)

Collect field names or map keys into an array. Replace `Object.keys(record)` or spreading a key iterator. Nullish input yields an empty array.

```js
import { keys, pipe } from "riocuru";

const stock = { keyboards: 4, mice: 12 };
pipe(stock, keys);
// → ["keyboards", "mice"]
```

**Related ESLint rules** · [`riocuru/prefer-keys-values`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-keys-values.md)
