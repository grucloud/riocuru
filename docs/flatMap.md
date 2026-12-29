# flatMap

[API index](../API.md) · Iterate · [Source](../lib/flatMap.js)

Produce zero, one or many results per item. Replace mapping each item to an array and then flattening a level.

```js
import { flatMap, get, pipe } from "riocuru";

const orders = [{ items: ["pen", "paper"] }, { items: ["tape"] }];
pipe(orders, flatMap(get("items")));
// → ["pen", "paper", "tape"]
```

**Related ESLint rules** · [`riocuru/no-callprop-collection`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-collection.md) · [`riocuru/no-simple-transform`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-simple-transform.md)
