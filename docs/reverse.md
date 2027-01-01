# reverse

[API index](../API.md) · Search and group · [Source](../lib/arrayMethods.js)

Reverse a copy of an array or typed array in place of `items.toReversed()`. The input keeps its order, unlike with `callProp("reverse")`, which changes it.

```js
import { pipe, reverse } from "riocuru";

const versions = ["1.0", "1.1", "2.0"];
pipe(versions, reverse);
// → ["2.0", "1.1", "1.0"]
```

To reduce from the end, use [`reduceRight`](reduceRight.md): it needs no copy.

**Related ESLint rules** · [`riocuru/no-callprop-method`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-method.md) · [`riocuru/no-method-wrapper`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-wrapper.md)
