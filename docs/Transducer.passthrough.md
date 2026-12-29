# Transducer.passthrough

[API index](../API.md) · [Transform](../API.md#transform) · [Source](../lib/transducerPassthrough.js)

Keep the reducer unchanged in place of `reducer => reducer`. Use it as the neutral branch when a transformation is optional or only the destination should change.

```js
import { Transducer, pipe, transform } from "riocuru";

const recipients = ["ana@example.com", "bo@example.com", "ana@example.com"];
pipe(recipients, transform(Transducer.passthrough, new Set()));
// → new Set(["ana@example.com", "bo@example.com"])
```

**Related ESLint rules** · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md)
