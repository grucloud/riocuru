# pluck

[API index](../API.md) · Read and update · [Source](../lib/pluck.js)

Extract the same field from every record in place of `map(get("id"))`. Use `get` alone for a single record.

```js
import { pipe, pluck } from "riocuru";

const customers = [{ name: "Ana" }, { name: "Bo" }];
pipe(customers, pluck("name"));
// → ["Ana", "Bo"]
```

Use [`pluck.deep`](pluck.deep.md) to collect leaves from nested records.

**Related ESLint rules** · [`riocuru/no-map-get`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-map-get.md)
