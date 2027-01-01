# zip

[API index](../API.md) · Combine · [Source](../lib/zip.js)

Use `zip(left)` to pair two arrays by position. It replaces a loop that reads both arrays at the same index. The configured array supplies the first item of each pair, and the piped array supplies the second.

```js
import { pipe, zip } from "riocuru";

const columns = ["name", "role"];
const row = ["Ada", "admin"];
pipe(row, zip(columns));
// → [["name", "Ada"], ["role", "admin"]]

pipe(row, zip(columns), Object.fromEntries);
// → { name: "Ada", role: "admin" }
```

The result stops at the shorter array. An empty input on either side gives `[]`.

```js
import { pipe, zip } from "riocuru";

pipe([10, 20, 30], zip(["first", "second"]));
// → [["first", 10], ["second", 20]]
```

Both inputs must be arrays. Each pair is a new array holding the original values. Sparse slots contribute `undefined`. Neither input is modified.

For adjacent items in one array, use [pairwise](pairwise.md).

**Related ESLint rule** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
