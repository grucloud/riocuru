# reject

[API index](../API.md) · Branch and recover · [Source](../lib/reject.js)

Return a rejected promise from a failure branch in place of `reason => Promise.reject(reason)`. Use it when the caller expects an asynchronous failure. A synchronous throw has different timing.

```js
import {
  get,
  identity,
  isEmpty,
  pipe,
  reject,
  switchCase,
  tryCatch,
} from "riocuru";

const requireOrder = switchCase(
  isEmpty,
  () => reject(new Error("Order not found")),
  identity
);
await pipe([], tryCatch(requireOrder, get("message")));
// → "Order not found"
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
