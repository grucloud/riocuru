import { not } from "./not.js";
import { operator } from "./operator.js";
import { search } from "./search.js";

export const every = /* @__PURE__ */ operator((test) => (xs) => {
  if (!Array.isArray(xs)) return search(not(test), () => false, true)(xs);
  for (let i = 0; i < xs.length; i++) {
    const yes = test(xs[i], i, xs);
    if (!yes) return false;
    if (typeof yes.then === "function") return resumeEvery(xs, test, i, yes);
  }
  return true;
});

async function resumeEvery(xs, test, i, yes) {
  if (!(await yes)) return false;
  while (++i < xs.length) if (!(await test(xs[i], i, xs))) return false;
  return true;
}
