import { mapCall } from "./mapCall.js";
import { mapDeep } from "./mapDeep.js";
import { mapEach } from "./mapEach.js";
import { mapEntries } from "./mapEntries.js";
import { mapPool } from "./mapPool.js";
import { mapSeries } from "./mapSeries.js";

// Object.assign marked pure, not top-level assignments, lets bundlers drop map when not imported.
export const map = /* @__PURE__ */ Object.assign(mapEach, {
  series: mapSeries,
  pool: mapPool,
  call: mapCall,
  entries: mapEntries,
  deep: mapDeep,
});
