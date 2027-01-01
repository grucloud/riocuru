import { tailSlice } from "./tailSlice.js";

export const dropLast = /* @__PURE__ */ tailSlice((source, end) =>
  source.slice(0, end)
);
