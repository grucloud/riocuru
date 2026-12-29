# isString

[API index](../API.md) · Inspect collections · [Source](../lib/isString.js)

Recognize string primitives and boxed strings in place of a primitive-only `typeof` check. This distinction matters for `new String(...)`.

```js
import { get, isString, pipe } from "riocuru";

const form = { postalCode: "02108" };
pipe(form, get("postalCode"), isString);
// → true
```

**Related ESLint rules** · [`riocuru/no-typeof`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-typeof.md)
