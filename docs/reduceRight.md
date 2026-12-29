# reduceRight

[API index](../API.md) · Iterate · [Source](../lib/reduceRight.js)

Fold from the last item toward the first. Replace a reverse-index loop or a copy followed by `reverse().reduce(...)`. This matters when order affects the result.

```js
import { pipe, reduceRight } from "riocuru";

const breadcrumbs = ["Home", "Books", "Fiction"];
pipe(
  breadcrumbs,
  reduceRight((title, section) => title + " – " + section)
);
// → "Fiction – Books – Home"
```

**Related ESLint rules** · [`riocuru/prefer-reduce-right`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/rules/preferReduceRight.js)
