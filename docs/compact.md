# compact

[API index](../API.md) · Iterate · [Source](../lib/compact.js)

Remove falsy values. This replaces `pipe(labels, filter(Boolean))`.

```js
import { compact, pipe } from "riocuru";

const labels = ["urgent", null, "", "paid"];
pipe(labels, compact);
// → ["urgent", "paid"]
```

Pass `compact` directly to `pipe`. It removes `false`, `0`, `-0`, `0n`, `NaN`, empty strings, `null` and `undefined`. Empty arrays and objects are truthy, so they stay.

Like [filter](filter.md), it preserves the collection kind and supports lazy inputs. Use `filterOut(isNil)` when zero or false is meaningful.

**Related ESLint rule** · [`riocuru/prefer-compact`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-compact.md)
