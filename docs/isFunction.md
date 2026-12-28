# isFunction

[API index](../API.md) · Inspect collections · [Source](../lib/isFunction.js)

Test whether a value is a function in place of a repeated `typeof` check. Useful before treating an optional callback as a stage.

```js
import { get, isFunction, pipe } from "riocuru";

const actions = { double: (n) => n * 2 };

pipe(actions, get("double"), isFunction);
// → true
```

**Related ESLint rules** · [`riocuru/no-typeof`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-typeof.md)
