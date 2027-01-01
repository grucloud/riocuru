# lines

[API index](../API.md) · Strings and sequences · [Source](../lib/lines.js)

Split text into lines. Use it in place of `pipe(log, split(/\r?\n/))`.

```js
import { lines, pipe } from "riocuru";

const log = "ready\r\nstarted\n";
pipe(log, lines);
// → ["ready", "started", ""]
```

`lines` splits on LF and CRLF. It preserves blank lines and the empty field after a trailing newline. An empty string yields `[""]`. A lone carriage return stays in the text.

Use [split](split.md) when you need a different separator.

**Related ESLint** · [`riocuru/prefer-lines`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-lines.md)
