# Transducer.filter

[API index](../API.md) · [Transform](../API.md#transform) · [Source](../lib/transducerFilter.js)

Skip nonmatching items before they reach the reducer. Replace a separate filtered array when writing directly into another destination.

```js
import { Transducer, callProp, pipe, transform } from "riocuru";

const filenames = ["logo.png", "notes.txt", "cover.png"];
const isImage = callProp("endsWith", ".png");
pipe(filenames, transform(Transducer.filter(isImage), new Set()));
// → new Set(["logo.png", "cover.png"])
```

**Related ESLint rules** · [`riocuru/no-simple-transform`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-simple-transform.md) · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md)
