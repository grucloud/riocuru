# size

[API index](../API.md) · Inspect collections · [Source](../lib/size.js)

Count entries in place of choosing between `length`, `size` and `Object.keys(value).length`. A plain object’s own enumerable string keys count even when one is named `size`.

```js
import { get, pipe, size } from "riocuru";

const cart = { items: ["keyboard", "mouse"] };
pipe(cart, get("items"), size);
// → 2
```

**Related ESLint rules** · [`riocuru/prefer-size`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-size.md)
