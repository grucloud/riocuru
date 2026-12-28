# reject

[API index](../API.md) · Branch and recover · [Source](../lib/reject.js)

Return a rejected promise from a failure branch in place of `reason => Promise.reject(reason)`. Use it when the caller expects an asynchronous failure. A synchronous throw has different timing.

```js
import { get, pipe, reject, tryCatch } from "riocuru";

await pipe(new Error("offline"), tryCatch(reject, get("message")));
// → "offline"
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
