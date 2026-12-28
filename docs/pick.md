# pick

[API index](../API.md) · Read and update · [Source](../lib/pick.js)

Build a smaller record from selected paths. Replace destructuring followed by reconstruction, for example when preparing a public response. Missing fields are skipped.

```js
import { pick, pipe } from "riocuru";

pipe({ id: 1, user: { name: "Ana", age: 4 } }, pick("id", "user.name"));
// → { id: 1, user: { name: "Ana" } }
```

**Related ESLint rules** · [`riocuru/no-manual-pick`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-manual-pick.md)
