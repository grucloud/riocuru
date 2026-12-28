import { pending } from "./pending.js";
import { resolve } from "./resolve.js";

export function switchCase(...cases) {
  if (cases.length % 2 === 0 || (cases.length === 1 && Array.isArray(cases[0])))
    throw new TypeError("Expected predicate/handler pairs and a fallback");
  function visit(args, i) {
    for (; i < cases.length - 1; i += 2) {
      const yes = resolve(cases[i], args);
      if (pending(yes))
        return Promise.resolve(yes).then((ok) =>
          ok ? resolve(cases[i + 1], args) : visit(args, i + 2)
        );
      if (yes) return resolve(cases[i + 1], args);
    }
    return resolve(cases[i], args);
  }
  return (...args) => visit(args, 0);
}
