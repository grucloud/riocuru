# indexOf

[API index](../API.md) · Strings and sequences · [Source](../lib/arrayMethods.js)

Use `indexOf(item, fromIndex?)` to find the first position of an item or substring in a pipeline. It replaces `items => items.indexOf(item)` and `callProp("indexOf", item)`. Positions start at zero. A missing match returns `-1`.

```js
import { indexOf, pipe } from "riocuru";

const steps = ["build", "test", "deploy", "test"];
pipe(steps, indexOf("test"));
// → 1

pipe(steps, indexOf("test", 2));
// → 3

pipe("src/lib/index.js", indexOf("/", 4));
// → 7
```

The search includes `fromIndex` and defaults to the start. Arrays and typed arrays count negative offsets from the end and compare with strict equality. Strings treat negative offsets as zero and return a UTF-16 code unit position.

Use [findIndex](findIndex.md) for a predicate or [includes](includes.md) for a membership check.

**Related ESLint rules** · [`riocuru/no-callprop-method`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-method.md) · [`riocuru/no-method-wrapper`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-wrapper.md)
