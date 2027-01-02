# padStart

[API index](../API.md) · Strings and sequences · [Source](../lib/stringMethods.js)

Pad the beginning of a string to a minimum width. Use `padStart(width, fill)` in place of `callProp("padStart", width, fill)`.

```js
import { padStart, pipe } from "riocuru";

pipe(7, String, padStart(3, "0"));
// → "007"
```

The width includes the original text. The fill defaults to a space. JavaScript repeats the fill and cuts it to fit. A string already at least that wide stays unchanged.

Use [padEnd](padEnd.md) to add padding after the text.

**Related ESLint rules** · [`riocuru/no-callprop-method`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-method.md) · [`riocuru/no-method-wrapper`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-wrapper.md) · [`riocuru/no-method-chain`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-chain.md)
