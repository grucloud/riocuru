import { next } from "./next.js";
import { operator } from "./operator.js";
import { reduce } from "./reduce.js";

export const partition = /* @__PURE__ */ operator((test) => {
  const fallback = reduce(
    (parts, item, key, source) =>
      next(test(item, key, source), (matches) => {
        parts[matches ? 0 : 1].push(item);
        return parts;
      }),
    () => [[], []]
  );

  async function resume(source, i, item, matches, yes, no) {
    ((await matches) ? yes : no).push(item);
    while (++i < source.length) {
      item = source[i];
      ((await test(item, i, source)) ? yes : no).push(item);
    }
    return [yes, no];
  }

  return (source) => {
    if (!Array.isArray(source)) return fallback(source);
    const yes = [],
      no = [];
    for (let i = 0; i < source.length; i++) {
      const item = source[i];
      const matches = test(item, i, source);
      if (matches) {
        if (typeof matches.then === "function")
          return resume(source, i, item, matches, yes, no);
        yes.push(item);
      } else no.push(item);
    }
    return [yes, no];
  };
});
