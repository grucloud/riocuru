# mergeWith

[API index](../API.md) · Read and update · [Source](../lib/mergeWith.js)

Merge a target and ordered sources when a shallow spread loses nested fields. The customizer receives the current and incoming values first. Returning `undefined` selects the default recursive merge.

```js
import { mergeWith, pipe } from "riocuru";

const merge = mergeWith({
  customizer: (old, incoming) =>
    Array.isArray(incoming) ? incoming : undefined,
});
pipe([{ tags: ["a", "b"] }, { tags: ["c"] }], merge);
// → { tags: ["c"] }
```

**Related ESLint rules** · [`riocuru/no-object-assign-mutation`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-object-assign-mutation.md)
