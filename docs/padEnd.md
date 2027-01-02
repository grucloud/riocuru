# padEnd

[API index](../API.md) · Strings and sequences · [Source](../lib/stringMethods.js)

Pad the end of a string to a minimum width. Use `padEnd(width, fill)` in place of `callProp("padEnd", width, fill)`.

```js
import { map, padEnd, pipe } from "riocuru";

pipe(["ID", "Name", "Status"], map(padEnd(4)));
// → ["ID  ", "Name", "Status"]
```

The fill defaults to a space. A longer string keeps all its characters. Width counts UTF-16 code units, so it can differ from the number of columns a terminal displays.

```js
import { padEnd, pipe } from "riocuru";

pipe("5", padEnd(3, "0"));
// → "500"
```

Use [padStart](padStart.md) to add padding before the text.

**Related ESLint rules** · [`riocuru/no-callprop-method`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-method.md) · [`riocuru/no-method-wrapper`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-wrapper.md) · [`riocuru/no-method-chain`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-chain.md)
