# intersection

[API index](../API.md) · Combine · [Source](../lib/intersection.js)

Keep values present in another collection. This replaces `pipe(tags, filter(isIn(allowed)))`.

```js
import { intersection, pipe } from "riocuru";

const tags = ["new", "sale", "new"];
const allowed = ["new"];
pipe(tags, intersection(allowed));
// → ["new", "new"]
```

Configure `intersection(allowed)` with the values to keep. The source determines order and duplicates. Membership follows [isIn](isIn.md). Arrays match `NaN` and compare objects by reference.

Lazy sources stay lazy. Supply a materialized lookup collection. Use [intersectionWith](intersectionWith.md) for a custom comparator.

**Related ESLint rule** · [`riocuru/prefer-intersection`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-intersection.md)
