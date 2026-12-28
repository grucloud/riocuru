# map.call

[API index](../API.md) · Iterate · [Source](../lib/mapCall.js)

Map with a fixed receiver in place of repeatedly binding an instance method. Use a method that reads `this`. An arrow function keeps its lexical receiver.

```js
import { map, pipe } from "riocuru";

const scale = {
  factor: 3,
  times(n) {
    return n * this.factor;
  },
};
pipe([1, 2], map.call(scale.times, scale));
// → [3, 6]
```

**Related ESLint rules** · [`riocuru/prefer-curried-method`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-curried-method.md)
