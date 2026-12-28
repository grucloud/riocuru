# trace

[API index](../API.md) · Compose and inspect · [Source](../lib/trace.js)

Inspect a value in place of a bare `console.log` stage, which returns `undefined`. With a selector, `trace(selector)` returns the selected value. Use `tap` to keep the full record instead.

```js
import { get, pipe, trace } from "riocuru";

pipe({ id: 7 }, trace(get("id")));
// → 7
```

**Related ESLint rules** · [`riocuru/no-bare-console-stage`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-bare-console-stage.md)
