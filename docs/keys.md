# keys

[API index](../API.md) · Read and update · [Source](../lib/keys.js)

Collect field names or map keys into an array. Replace `Object.keys(record)` or spreading a key iterator. Nullish input yields an empty array.

```js
import { keys, pipe } from "riocuru";

pipe({ red: 1, blue: 2 }, keys);
// → ["red", "blue"]
```

**Related ESLint rules** · [`riocuru/prefer-keys-values`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-keys-values.md)
