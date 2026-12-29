# unless

[API index](../API.md) · Branch and recover · [Source](../lib/unless.js)

Apply an update only when a test fails. Replace a missing-field check followed by a conditional assignment. An existing field is left alone, even when its value is falsy.

```js
import { has, pipe, set, unless } from "riocuru";

const user = { name: "Ana" };
pipe(user, unless(has("role"), set("role", "guest")));
// → { name: "Ana", role: "guest" }
```

**Related ESLint rules** · [`riocuru/prefer-when-unless`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-when-unless.md)
