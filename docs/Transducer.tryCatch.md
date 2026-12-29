# Transducer.tryCatch

[API index](../API.md) · [Transform](../API.md#transform) · [Source](../lib/transducerTryCatch.js)

Handle failures per item in place of a surrounding catch that stops the whole traversal. The catcher receives the error and item. After successful recovery the failed item is skipped.

```js
import { Transducer, noop, pipe, transform } from "riocuru";

const lines = ['{"id":1}', "invalid JSON", '{"id":2}'];
const parse = Transducer.tryCatch(Transducer.map(JSON.parse), noop);
pipe(lines, transform(parse, []));
// → [{ id: 1 }, { id: 2 }]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md) · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md)
