# pick

[API index](../API.md) · Read and update · [Source](../lib/pick.js)

Build a smaller record from selected paths. Replace destructuring followed by reconstruction, for example when preparing a public response. Missing fields are skipped.

```js
import { pick, pipe } from "riocuru";

const user = { id: 42, name: "Ana", email: "ana@example.com" };
pipe(user, pick("id", "name"));
// → { id: 42, name: "Ana" }
```

**Related ESLint rules** · [`riocuru/no-manual-pick`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-manual-pick.md)
