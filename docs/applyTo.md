# applyTo

[API index](../API.md) · Construct data · [Source](../lib/applyTo.js)

Invoke a function selected by an earlier stage with a fixed argument. Replace `fn => fn("report.pdf")` with `applyTo("report.pdf")`. Calling `applyTo()` supplies `undefined` as the argument.

```js
import { applyTo, get, pipe } from "riocuru";

const actions = { download: (name) => "/files/" + name };
pipe(actions, get("download"), applyTo("report.pdf"));
// → "/files/report.pdf"
```

**Related ESLint rules** · [`riocuru/prefer-apply-to`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-apply-to.md)
