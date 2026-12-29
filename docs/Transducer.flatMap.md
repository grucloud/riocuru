# Transducer.flatMap

[API index](../API.md) · [Transform](../API.md#transform) · [Source](../lib/transducerFlatMap.js)

Send each element of a returned array individually to the next reducer. Replace building and flattening intermediate arrays. A scalar result contributes one item.

```js
import { Transducer, get, pipe, transform } from "riocuru";

const posts = [{ tags: ["food", "travel"] }, { tags: ["travel", "art"] }];
pipe(posts, transform(Transducer.flatMap(get("tags")), new Set()));
// → new Set(["food","travel","art"])
```

**Related ESLint rules** · [`riocuru/no-simple-transform`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-simple-transform.md) · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md)
