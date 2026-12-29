# map.call

[API index](../API.md) · Iterate · [Source](../lib/mapCall.js)

Map with a fixed receiver in place of repeatedly binding an instance method. Use a method that reads `this`. An arrow function keeps its lexical receiver.

```js
import { map, pipe } from "riocuru";

const prices = {
  currency: "EUR",
  format(amount) {
    return amount + " " + this.currency;
  },
};
pipe([12, 25], map.call(prices.format, prices));
// → ["12 EUR", "25 EUR"]
```

**Related ESLint rules** · [`riocuru/prefer-curried-method`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-curried-method.md)
