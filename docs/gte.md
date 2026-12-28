# gte

[API index](../API.md) · [Compare](../API.md#compare) · [Source](../lib/gte.js)

Include the lower boundary in a threshold test such as `row => row.age >= 18`. With one operand, `gte(18)` tests `18 >= input`.

```js
import { get, gte, pipe } from "riocuru";

pipe({ age: 18 }, gte(get("age"), 18));
// → true
```

**Related ESLint rules** · [`riocuru/no-strict-equality`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-strict-equality.md)
