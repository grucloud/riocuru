# map.pool

[API index](../API.md) · Iterate · [Source](../lib/mapPool.js)

Limit concurrent work without writing a queue or splitting a list into batches. A positive integer caps outstanding work. Results keep input order.

```js
import { map, pipe } from "riocuru";

const users = new Map([
  [1, "Ana"],
  [2, "Bo"],
  [3, "Lee"],
]);
const loadUser = async (id) => users.get(id);
await pipe([3, 1, 2], map.pool(2, loadUser));
// → ["Lee", "Ana", "Bo"]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
