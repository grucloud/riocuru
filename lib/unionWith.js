import { findMatch } from "./findMatch.js";

const union = (compare, rows) => {
  const out = [];
  for (let i = 0; i < rows.length; i++) {
    const index = findMatch(compare, out, rows[i]);
    if (typeof index !== "number") return resume(compare, rows, out, i, index);
    if (index < 0) out.push(rows[i]);
  }
  return out;
};

async function resume(compare, rows, out, i, index) {
  if ((await index) < 0) out.push(rows[i]);
  while (++i < rows.length) {
    index = findMatch(compare, out, rows[i]);
    if (typeof index !== "number") index = await index;
    if (index < 0) out.push(rows[i]);
  }
  return out;
}

export const unionWith = (compare) => (arrays) => union(compare, arrays.flat());
