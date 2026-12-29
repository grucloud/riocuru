# forEach

[API index](../API.md) · Iterate · [Source](../lib/forEach.js)

Run a side effect for every item and keep the original collection. Replace `map(tap(effect))` when the callback’s output is unused. Pending effects finish before the next stage.

```js
import { forEach, pipe } from "riocuru";

const subscribers = new Set();
const subscribe = (email) => subscribers.add(email);
pipe(["ana@example.com", "bo@example.com"], forEach(subscribe));
// → ["ana@example.com", "bo@example.com"]
```

**Related ESLint rules** · [`riocuru/no-map-tap`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-map-tap.md)
