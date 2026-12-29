# identity

[API index](../API.md) · Compose and inspect · [Source](../lib/identity.js)

Keep the original input in a branch or a derived object. It replaces `value => value` where a callback is required.

```js
import { all, identity, pipe, prepend } from "riocuru";

const filename = "report.pdf";
pipe(filename, all({ name: identity, url: prepend("/downloads/") }));
// → { name: "report.pdf", url: "/downloads/report.pdf" }
```

**Related ESLint rules** · [`riocuru/prefer-all`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-all.md)
