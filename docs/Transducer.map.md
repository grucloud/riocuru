# Transducer.map

[API index](../API.md) · [Transform](../API.md#transform) · [Source](../lib/transducerMap.js)

Change each item before the next reducer sees it. Replace a separate mapped array when accumulating into a string, set or other destination.

```js
import { Transducer, get, pipe, transform } from "riocuru";

const orders = [{ city: "Lyon" }, { city: "Paris" }, { city: "Lyon" }];
pipe(orders, transform(Transducer.map(get("city")), new Set()));
// → new Set(["Lyon","Paris"])
```

**Related ESLint rules** · [`riocuru/no-simple-transform`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-simple-transform.md) · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md)
