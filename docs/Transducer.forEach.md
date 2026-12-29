# Transducer.forEach

[API index](../API.md) · [Transform](../API.md#transform) · [Source](../lib/transducerForEach.js)

Run an effect inside a reduction while forwarding the original item. Replace a second traversal just for logging. Async effects finish before forwarding.

```js
import { Transducer, pipe, transform } from "riocuru";

const visits = ["home", "cart", "home"];
const log = [];
const record = (page) => log.push(page);
pipe(visits, transform(Transducer.forEach(record), new Set()));
// → new Set(["home", "cart"])
```

**Related ESLint rules** · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md)
