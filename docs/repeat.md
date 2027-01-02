# repeat

[API index](../API.md) · Strings and sequences · [Source](../lib/stringMethods.js)

Repeat a string a fixed number of times. Use `repeat(count)` in place of `callProp("repeat", count)`.

```js
import { pipe, repeat } from "riocuru";

pipe("─", repeat(6));
// → "──────"
```

The count controls copies of the entire string. Zero produces an empty string. The native string method truncates fractional counts toward zero and throws `RangeError` for a negative integer or infinity.

Use [times](times.md) to generate a separate value for each index.

**Related ESLint rules** · [`riocuru/no-callprop-method`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-method.md) · [`riocuru/no-method-wrapper`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-wrapper.md) · [`riocuru/no-method-chain`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-chain.md)
