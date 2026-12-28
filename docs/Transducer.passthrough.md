# Transducer.passthrough

[API index](../API.md) · [Transform](../API.md#transform) · [Source](../lib/transducerPassthrough.js)

Keep the reducer unchanged in place of `reducer => reducer`. Use it as the neutral branch when a transformation is optional or only the destination should change.

```js
import { Transducer, pipe, transform } from "riocuru";

pipe([1, 1, 2], transform(Transducer.passthrough, new Set()));
// → new Set([1, 2])
```

**Related ESLint rules** · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md)
