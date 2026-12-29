# callProp

[API index](../API.md) · Construct data · [Source](../lib/callProp.js)

Call a method on the incoming receiver. Replace `tags => tags.join(", ")` while retaining the method’s `this` binding. Extra arguments are passed as supplied.

```js
import { callProp, pipe } from "riocuru";

const tags = ["news", "travel", "food"];
pipe(tags, callProp("join", ", "));
// → "news, travel, food"
```

**Related ESLint rules** · [`riocuru/no-method-wrapper`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-wrapper.md) · [`riocuru/no-computed-callprop-argument`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-computed-callprop-argument.md)
