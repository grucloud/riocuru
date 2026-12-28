# identity

[API index](../API.md) · Compose and inspect · [Source](../lib/identity.js)

Keep the original input in a branch or a derived object. It replaces `value => value` where a callback is required.

```js
import { all, identity, pipe } from "riocuru";

const double = (n) => n * 2;

pipe(3, all({ original: identity, doubled: double }));
// → { original: 3, doubled: 6 }
```

**Related ESLint rules** · [`riocuru/prefer-all`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-all.md)
