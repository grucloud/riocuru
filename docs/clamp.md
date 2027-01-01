# clamp

[API index](../API.md) · Compare · [Source](../lib/clamp.js)

`clamp(lower, upper)` keeps a number within an inclusive interval. It replaces `Math.min(upper, Math.max(lower, value))`.

## Keep a percentage between 0 and 100

```js
import { clamp, pipe } from "riocuru";

pipe(112, clamp(0, 100));  // → 100
pipe(42.5, clamp(0, 100)); // → 42.5
pipe(-3, clamp(0, 100));   // → 0
```

Values inside the interval pass through unchanged, including fractions. `clamp` does not round.

## Limit a page size

Use [get](get.md) to supply a default for a missing field, then apply the bounds to the numeric value.

```js
import { clamp, get, pipe } from "riocuru";

const pageSize = pipe(get("limit", 25), clamp(1, 100));

pipe({ limit: 250 }, pageSize); // → 100
pipe({ limit: 0 }, pageSize);   // → 1
pipe({}, pageSize);             // → 25
```

## Cap retry delays

Pass a configured stage to [map](map.md) to apply the same bounds to every value.

```js
import { clamp, map, pipe } from "riocuru";

const delayMs = clamp(100, 5000);

pipe([0, 250, 1000, 8000], map(delayMs));
// → [100, 250, 1000, 5000]
```

## Bound one field in an object

Use [evolve](evolve.md) to apply `clamp` to a field while keeping the other fields.

```js
import { clamp, evolve, pipe } from "riocuru";

const image = { name: "avatar", opacity: 1.4 };
pipe(image, evolve({ opacity: clamp(0, 1) }));
// → { "name": "avatar", "opacity": 1 }
```

Supply the lower bound first. If the bounds are reversed, the upper argument wins. A `NaN` value or bound produces `NaN`.

**Related ESLint rule** · [`riocuru/prefer-clamp`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-clamp.md)
