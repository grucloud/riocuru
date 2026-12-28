# callProp

[API index](../API.md) · Construct data · [Source](../lib/callProp.js)

Call a method on the incoming receiver. Replace `text => text.slice(1)` while retaining the method’s `this` binding. Extra arguments are passed as supplied.

```js
import { callProp, pipe } from "riocuru";

pipe("abc", callProp("slice", 1));
// → "bc"
```

**Related ESLint rules** · [`riocuru/no-method-wrapper`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-wrapper.md) · [`riocuru/no-computed-callprop-argument`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-computed-callprop-argument.md)
