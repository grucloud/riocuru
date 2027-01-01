import { tailSlice } from "./tailSlice.js";

export const takeLast = /* @__PURE__ */ tailSlice((source, start) =>
  source.slice(start)
);
