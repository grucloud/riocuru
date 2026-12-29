# forEach.series

[API index](../API.md) · Iterate · [Source](../lib/forEachSeries.js)

Run side effects sequentially in place of an awaited loop. Useful for writes whose order matters. The stage returns the input after the last effect finishes.

```js
import { forEach, pipe } from "riocuru";

const log = [];
const write = async (message) => log.push(message);
await pipe(["Started", "Finished"], forEach.series(write));
log;
// → ["Started", "Finished"]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md) · [`riocuru/no-map-tap`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-map-tap.md)
