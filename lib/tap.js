import { tapEffect } from "./tapEffect.js";
import { tapIf } from "./tapIf.js";

// Pure annotations and Object.assign, not top-level assignments, let bundlers drop what is not imported.
export const tap = /* @__PURE__ */ Object.assign(tapEffect, { if: tapIf });
