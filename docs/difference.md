# difference

[API index](../API.md) · Combine · [Source](../lib/difference.js)

Remove values present in another collection. This replaces `pipe(tags, filterOut(isIn(hidden)))`.

```js
import { difference, pipe } from "riocuru";

const tags = ["new", "sale", "new"];
const hidden = ["sale"];
pipe(tags, difference(hidden));
// → ["new", "new"]
```

Configure `difference(excluded)` with the values to remove. The source keeps its original order and duplicate occurrences. The lookup uses [isIn](isIn.md), so arrays match `NaN` and compare objects by reference. A map supplies values, not keys.

Lazy sources stay lazy. Supply a materialized lookup collection. Use [differenceWith](differenceWith.md) for a custom comparator.

**Related ESLint rule** · [`riocuru/prefer-difference`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-difference.md)
